// server/routes/upload.js
import express from "express";
import multer from "multer";
import { spawn } from "child_process";
import jwt from "jsonwebtoken";
import Joi from "joi";
import Prediction from "../models/Prediction.js";
import { verifyToken } from "./auth.js";

import fs from "fs";
import path from "path";

// Validation schemas
const uploadValidationSchema = Joi.object({
  sessionName: Joi.string().trim().min(1).max(255).required(),
  sessionEmail: Joi.string().email().required(),
  inputList: Joi.string().custom((value, helpers) => {
    try {
      const parsed = JSON.parse(value);
      if (!Array.isArray(parsed)) {
        return helpers.error('any.invalid');
      }
      return parsed;
    } catch (e) {
      return helpers.error('any.invalid');
    }
  }).required(),
  authToken: Joi.string().optional(),
  antismashVersion: Joi.string().valid("4", "5", "6", "7").default("6"),
  rgiVersion: Joi.string().valid("none", "5", "6").default("none"),
  isPrivate: Joi.string().valid("true", "false").default("false"),
});

const outputDir = path.resolve("server/output");
if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir, { recursive: true });
}

const router = express.Router();
const uploadDir = "uploads";
if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir, { recursive: true });

const upload = multer({ dest: uploadDir });

router.post("/", upload.any(), async (req, res) => {
  console.log("Received form data:");
  console.log("Body:", req.body);
  console.log("Files:", req.files);

  // Validate input
  const { error, value } = uploadValidationSchema.validate(req.body);
  if (error) {
    return res.status(400).json({ error: error.details[0].message });
  }

  const inputList = value.inputList;
  const sessionName = value.sessionName;
  const antismashVersion = value.antismashVersion;
  const rgiVersion = value.rgiVersion;
  const isPrivate = value.isPrivate === "true";
  
  // Check if user is trying to make results private without logging in
  if (isPrivate && !value.authToken) {
    return res.status(401).json({ error: "Must be logged in to create private results" });
  }

  // If authToken is provided, verify it
  let userEmail = null;
  if (value.authToken) {
    try {
      const JWT_SECRET = process.env.JWT_SECRET || "your-secret-key-change-in-production";
      const decoded = jwt.verify(value.authToken, JWT_SECRET);
      userEmail = decoded.email;
    } catch (error) {
      return res.status(401).json({ error: "Invalid authentication token" });
    }
  }

  // Process each file pair
  const fileResults = [];

  for (let i = 0; i < inputList.length; i++) {
    const gbkFile = req.files.find((f) => f.fieldname === `gbkFile_${i}`);
    const rgiFile = req.files.find((f) => f.fieldname === `rgiFile_${i}`);

    if (!gbkFile) {
      console.warn(`No GBK file found for index ${i}`);
      continue;
    }

    const originalFileName = gbkFile.originalname || `file_${i}`;

    const args = [
      ...(rgiFile ? ["--rgi_results", rgiFile.path] : []),
      "--output",
      ".",
      "--seed",
      "1",
      "--no_SSN",
      "--webserver_output",
      "--antismash_version",
      antismashVersion,
      ...(rgiVersion !== "none" ? ["--rgi_version", rgiVersion] : []),
      gbkFile.path,
    ];

    const pythonPath = process.env.PYTHON_PATH || "python3";
    
    console.log(
      `Processing file ${i + 1}/${inputList.length}: ${originalFileName}`
    );
    console.log("Using Python path:", pythonPath);
    console.log("Command args:", ["-u", "model/cluster_function_prediction.py", ...args]);

    try {
      const result = await runPythonScript(pythonPath, args);
      fileResults.push({
        fileName: originalFileName,
        results: result,
      });
    } catch (error) {
      console.error(`Error processing file ${originalFileName}:`, error);
      return res.status(500).json({
        error: `Failed to process file: ${originalFileName}`,
        details: error.message,
      });
    }
  }

  // Save all results to database
  try {
    const newPrediction = new Prediction({
      sessionName,
      email: value.sessionEmail,
      userEmail: userEmail,
      isPrivate: isPrivate,
      files: fileResults,
    });

    await newPrediction.save();
    console.log("Saved prediction with", fileResults.length, "files");

    res.status(201).json({
      message: "Predictions saved",
      data: newPrediction,
    });
  } catch (error) {
    console.error("Error saving prediction:", error);
    res.status(500).json({ error: "Failed to save prediction" });
  }
});

// Helper function to run Python script and return parsed results
function runPythonScript(pythonPath, args) {
  return new Promise((resolve, reject) => {
    const python = spawn(
      pythonPath,
      ["-u", "model/cluster_function_prediction.py", ...args],
      {
        shell: true,
        stdio: "pipe",
      }
    );

    let output = "";
    let errorOutput = "";

    python.on("error", (err) => {
      console.error("Failed to spawn Python process:", err);
      reject(new Error(`Failed to spawn Python: ${err.message}`));
    });

    python.stdout.on("data", (data) => {
      output += data.toString();
    });

    python.stderr.on("data", (data) => {
      errorOutput += data.toString();
    });

    python.on("close", (code) => {
      if (code !== 0) {
        console.error("Python script error output:", errorOutput);
        reject(new Error(errorOutput || "Python script failed"));
        return;
      }

      try {
        console.log("Python script stdout:", output);
        const lines = output.trim().split("\n");
        const csvLines = lines.slice(2); // Skip "loading pretrained model" and "Success:"

        if (csvLines.length < 6) {
          console.error("Insufficient lines. Total lines:", lines.length, "CSV lines:", csvLines.length);
          console.error("All output:", lines);
          reject(new Error(`Insufficient output lines from Python script (got ${csvLines.length}, expected 6)`));
          return;
        }

        // Parse 6 CSV lines: antitumor, antibacterial, antigrampos, antigramneg, antieuk, antifungal
        const results = {
          antitumor: csvLines[0]
            .split(",")
            .map((num) => parseFloat(num.trim())),
          antibacterial: csvLines[1]
            .split(",")
            .map((num) => parseFloat(num.trim())),
          antigrampos: csvLines[2]
            .split(",")
            .map((num) => parseFloat(num.trim())),
          antigramneg: csvLines[3]
            .split(",")
            .map((num) => parseFloat(num.trim())),
          antieuk: csvLines[4].split(",").map((num) => parseFloat(num.trim())),
          antifungal: csvLines[5]
            .split(",")
            .map((num) => parseFloat(num.trim())),
        };

        resolve(results);
      } catch (error) {
        reject(new Error(`Failed to parse Python output: ${error.message}`));
      }
    });
  });
}

// Get all session names
router.get("/sessions", async (req, res) => {
  try {
    const authToken = req.headers.authorization?.split(" ")[1];
    let userEmail = null;

    // If token is provided, verify it
    if (authToken) {
      try {
        const JWT_SECRET = process.env.JWT_SECRET || "your-secret-key-change-in-production";
        const decoded = jwt.verify(authToken, JWT_SECRET);
        userEmail = decoded.email;
      } catch (error) {
        // Token invalid, continue as unauthenticated
      }
    }

    // Build query: public sessions OR user's own sessions
    const query = {
      $or: [
        { isPrivate: false },
        userEmail ? { userEmail: userEmail } : { isPrivate: false },
      ],
    };

    // If not authenticated, only get public sessions
    if (!userEmail) {
      query.$or = [{ isPrivate: false }];
    }

    const predictions = await Prediction.find(query, "sessionName email userEmail isPrivate createdAt _id");
    res.status(200).json({
      message: "Sessions retrieved successfully",
      data: predictions,
    });
  } catch (error) {
    console.error("Error retrieving sessions:", error);
    res.status(500).json({ error: "Failed to retrieve sessions" });
  }
});

// Get specific session data by ID
router.get("/sessions/:id", async (req, res) => {
  try {
    const authToken = req.headers.authorization?.split(" ")[1];
    let userEmail = null;

    // If token is provided, verify it
    if (authToken) {
      try {
        const JWT_SECRET = process.env.JWT_SECRET || "your-secret-key-change-in-production";
        const decoded = jwt.verify(authToken, JWT_SECRET);
        userEmail = decoded.email;
      } catch (error) {
        // Token invalid, continue as unauthenticated
      }
    }

    const prediction = await Prediction.findById(req.params.id);
    if (!prediction) {
      return res.status(404).json({ error: "Session not found" });
    }

    // Check if user has access
    if (prediction.isPrivate && prediction.userEmail !== userEmail) {
      return res.status(403).json({ error: "Access denied" });
    }

    res.status(200).json({
      message: "Session retrieved successfully",
      data: prediction,
    });
  } catch (error) {
    console.error("Error retrieving session:", error);
    res.status(500).json({ error: "Failed to retrieve session" });
  }
});

export default router;

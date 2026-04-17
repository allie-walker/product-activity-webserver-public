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
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const modelDir = path.join(__dirname, "../model");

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
  antismashVersion: Joi.string().valid("4", "5", "6", "8").required().default("6"),
  rgiVersion: Joi.string().valid("none", "3", "5").required().default("none"),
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
  
  console.log("Upload parameters:", { sessionName, antismashVersion, rgiVersion, isPrivate });
  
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

    // Convert relative paths to absolute paths
    const gbkFilePath = path.isAbsolute(gbkFile.path) ? gbkFile.path : path.resolve(gbkFile.path);
    const rgiFilePath = rgiFile ? (path.isAbsolute(rgiFile.path) ? rgiFile.path : path.resolve(rgiFile.path)) : null;

    const args = [
      ...(rgiFilePath ? ["--rgi_results", rgiFilePath] : []),
      "--output",
      ".",
      "--seed",
      "1",
      "--no_SSN",
      "--webserver_output",
      "--antismash_version",
      antismashVersion,
      ...(rgiVersion !== "none" ? ["--rgi_version", rgiVersion] : []),
      gbkFilePath,
    ];

    const pythonPath = process.env.PYTHON_PATH || "python3";
    
    console.log(
      `Processing file ${i + 1}/${inputList.length}: ${originalFileName}`
    );
    console.log("Using Python path:", pythonPath);
    console.log("GBK file path:", gbkFilePath);
    console.log("Command args:", ["-u", "model/cluster_function_prediction.py", ...args]);

    try {
      const result = await runPythonScript(pythonPath, args);
      fileResults.push({
        fileName: originalFileName,
        results: result,
      });
    } catch (error) {
      console.error(`Error processing file ${originalFileName}:`, error);
      cleanupUploadedFiles(req.files);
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
      antismashVersion: antismashVersion,
      rgiVersion: rgiVersion === "none" ? null : rgiVersion,
      files: fileResults,
    });

    console.log("Saving prediction with versions:", { antismashVersion, rgiVersion });
    
    await newPrediction.save();
    console.log("Saved prediction with", fileResults.length, "files");
    console.log("Prediction data:", { 
      sessionName: newPrediction.sessionName,
      antismashVersion: newPrediction.antismashVersion,
      rgiVersion: newPrediction.rgiVersion 
    });

    // Clean up uploaded files after successful save
    cleanupUploadedFiles(req.files);

    res.status(201).json({
      message: "Predictions saved",
      data: newPrediction,
    });
  } catch (error) {
    // Clean up uploaded files on error
    cleanupUploadedFiles(req.files);
    
    console.error("Error saving prediction:", error);
    res.status(500).json({ error: "Failed to save prediction" });
  }
});

// Helper function to clean up uploaded files
function cleanupUploadedFiles(files) {
  if (!files || !Array.isArray(files)) return;
  
  files.forEach((file) => {
    try {
      if (fs.existsSync(file.path)) {
        fs.unlinkSync(file.path);
        console.log(`Cleaned up file: ${file.path}`);
      }
    } catch (error) {
      console.error(`Failed to delete file ${file.path}:`, error.message);
    }
  });
}

// Helper function to run Python script and return parsed results
function runPythonScript(pythonPath, args) {
  return new Promise((resolve, reject) => {
    const scriptPath = path.join(modelDir, "cluster_function_prediction.py");
    
    const python = spawn(
      pythonPath,
      ["-u", scriptPath, ...args],
      {
        stdio: "pipe",
      }
    );

    let output = "";
    let errorOutput = "";

    python.on("error", (err) => {
      console.error("Failed to spawn Python process:", err);
      python.kill();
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
        python.kill();
        reject(new Error(errorOutput || "Python script failed"));
        return;
      }

      try {
        console.log("Python script stdout:", output);
        const lines = output.trim().split("\n");
        
        // Find the "Success:" line
        const successIndex = lines.findIndex(line => line.includes("Success:"));
        if (successIndex === -1) {
          console.error("No 'Success:' marker found in output");
          console.error("All output:", lines);
          python.kill();
          reject(new Error("Python script did not return expected success marker"));
          return;
        }

        const csvLines = lines.slice(successIndex + 1); // Get all lines after "Success:"
        
        if (csvLines.length === 0) {
          console.error("No CSV output found after Success marker. Total lines:", lines.length);
          console.error("All output:", lines);
          python.kill();
          reject(new Error("No prediction results returned from Python script"));
          return;
        }

        // Parse CSV lines - format is "activity_name:value1,value2,value3"
        const results = {};
        for (const csvLine of csvLines) {
          const trimmed = csvLine.trim();
          if (!trimmed) continue;
          
          const colonIndex = trimmed.indexOf(":");
          if (colonIndex === -1) {
            console.warn("Skipping malformed line:", trimmed);
            continue;
          }
          
          const activityName = trimmed.substring(0, colonIndex);
          const valuesStr = trimmed.substring(colonIndex + 1);
          const values = valuesStr.split(",").map((num) => parseFloat(num.trim()));
          
          results[activityName] = values;
        }

        if (Object.keys(results).length === 0) {
          console.error("No results parsed from CSV lines");
          console.error("CSV lines:", csvLines);
          python.kill();
          reject(new Error("Failed to parse prediction results"));
          return;
        }

        resolve(results);
      } catch (error) {
        python.kill();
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

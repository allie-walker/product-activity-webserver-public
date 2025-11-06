// server/routes/upload.js
import express from "express";
import multer from "multer";
import { spawn } from "child_process";

import fs from "fs";
import path from "path";

const outputDir = path.resolve("server/output");
if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir, { recursive: true });
}

const router = express.Router();
const uploadDir = path.resolve("uploads");

if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir, { recursive: true });

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, uploadDir),
  filename: (req, file, cb) => {
    // keep original name, ensure safe filename
    const ext = path.extname(file.originalname) || ".gbk";
    const base = path.basename(file.originalname, ext).replace(/\s+/g, "_");
    cb(null, `${base}_${Date.now()}${ext}`);
  },
});

const upload = multer({ storage });
router.post("/", upload.any(), async (req, res) => {
  console.log("Received form data:");
  console.log("Body:", req.body);
  console.log("Files:", req.files);

  const gbkFile = req.files.find((f) => f.fieldname.includes("gbkFile_"))?.path;
  const rgiFile = req.files.find((f) => f.fieldname.includes("rgiFile_"))?.path;

  if (!gbkFile) {
    return res.status(400).json({ error: "GBK file is required" });
  }
  const args = [
    "--rgi_results",
    rgiFile,
    "--output",
    ".",
    "--seed",
    "1",
    "--no_SSN",
    "--antismash_version",
    req.body.antismashVersion || "6",
    "--rgi_version",
    req.body.rgiVersion || "none",
    gbkFile,
  ];

  const pythonPath = "venv/bin/python";

  console.log(
    "Running:",
    pythonPath,
    "model/cluster_function_prediction.py",
    args.join(" ")
  );

  const python = spawn(
    pythonPath,
    ["-u", "model/cluster_function_prediction.py", ...args],
    { shell: true, stdio: "pipe" }
  );
  process.on("exit", () => python.kill());
  process.on("SIGINT", () => python.kill());
  process.on("SIGTERM", () => python.kill());

  let output = "";
  let errorOutput = "";

  python.stdout.on("data", (data) => {
    const text = data.toString();
    output += data.toString();
    console.log("[PYTHON STDOUT]", text); // <-- live console log
  });

  python.stderr.on("data", (data) => {
    const text = data.toString();
    console.error("[PYTHON STDERR]", text); // <-- live console log
    errorOutput += data.toString();
  });

  python.on("close", (code) => {
    if (code !== 0) {
      console.error("Python error:", errorOutput);
      return res
        .status(500)
        .json({ error: "Python script failed", details: errorOutput });
    }
    res.json({ message: "Prediction complete", result: output.trim() });
  });
});

export default router;

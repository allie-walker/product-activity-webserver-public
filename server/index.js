import express from "express";
import cors from "cors";
import uploadRoute from "./routes/upload.js";
import authRoute from "./routes/auth.js";
import connectDB from "./config/db.js";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

// Load .env file explicitly from server directory
const envPath = path.join(__dirname, ".env");
console.log("Loading .env from:", envPath);
const envResult = dotenv.config({ path: envPath });
if (envResult.error) {
  console.error("Error loading .env file:", envResult.error);
} else {
  console.log(".env file loaded successfully");
}
connectDB();

app.use(cors({
  origin: "*", // Allow all origins (temporary - replace with your domain)
  credentials: false
}));
app.use(express.json());
app.use("/upload", uploadRoute);
app.use("/auth", authRoute);

app.listen(3000, '0.0.0.0', () => console.log("Backend running on http://0.0.0.0:3000"));

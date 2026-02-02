import express from "express";
import cors from "cors";
import uploadRoute from "./routes/upload.js";
import authRoute from "./routes/auth.js";
import connectDB from "./config/db.js";
import dotenv from "dotenv";

const app = express();

dotenv.config();
connectDB();

app.use(cors());
app.use(express.json());
app.use("/upload", uploadRoute);
app.use("/auth", authRoute);

app.listen(3000, () => console.log("Backend running on port 3000"));

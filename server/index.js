import express from "express";
import cors from "cors";
import uploadRoute from "./routes/upload.js";
import connectDB from "./config/db.js";
import dotenv from "dotenv";

const app = express();

dotenv.config();
connectDB();

app.use(cors());
app.use("/upload", uploadRoute);

app.listen(3000, () => console.log("Backend running on port 3000"));

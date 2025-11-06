import express from "express";
import cors from "cors";
import uploadRoute from "./routes/upload.js";

const app = express();
app.use(cors());
app.use("/upload", uploadRoute);

app.listen(3001, () => console.log("Backend running on port 3001"));

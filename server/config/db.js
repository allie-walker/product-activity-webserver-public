import mongoose from "mongoose";

const connectDB = async () => {
  try {
    const mongoUri = process.env.MONGO_URI;
    console.log("MONGO_URI from env:", mongoUri ? "***loaded***" : "UNDEFINED");
    console.log("All env vars:", Object.keys(process.env).filter(k => k.includes("MONGO") || k.includes("PYTHON")));
    
    const conn = await mongoose.connect(mongoUri, {
      // useNewUrlParser: true,
      // useUnifiedTopology: true,
      // useCreateIndex: true, // old option, only if needed
    });
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (err) {
    console.error("MongoDB connection error:", err.message);
    setTimeout(() => {
      connectDB();
    }, 5000); // Retry after 5 seconds instead of exiting
  }
};

export default connectDB;

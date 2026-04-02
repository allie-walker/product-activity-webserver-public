import mongoose from "mongoose";

const predictionSchema = new mongoose.Schema({
  sessionName: { type: String, required: true },
  email: { type: String, required: false },
  userEmail: { type: String, required: false },
  isPrivate: { type: Boolean, default: false },
  antismashVersion: { type: String, required: false },
  rgiVersion: { type: String, required: false },
  files: [
    {
      fileName: { type: String, required: true },
      results: {
        antibacterial: [Number], // [tree, logistic, svm]
        antigrampos: [Number],
        antigramneg: [Number],
        antieuk: [Number],
        antifungal: [Number],
        antitumor: [Number],
      },
    },
  ],
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.model("Prediction", predictionSchema);

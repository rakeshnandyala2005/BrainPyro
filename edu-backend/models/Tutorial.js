import mongoose from "mongoose";

const TutorialSchema = new mongoose.Schema({
  language: { type: String, required: true },
  topic: { type: String, required: true },
  content: { type: String, required: true },
  createdAt: { type: Date, default: Date.now },
});

TutorialSchema.index({ language: 1, topic: 1 }, { unique: true });

const Tutorial = mongoose.model("Tutorial", TutorialSchema);

export default Tutorial;

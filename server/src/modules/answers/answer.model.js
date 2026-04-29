import mongoose from "mongoose";

const answerSchema = new mongoose.Schema(
  {
    firstName: { type: String, required: true, trim: true },
    email: { type: String, required: true, trim: true },
    level: { type: String, required: true, trim: true },
    language: { type: String, enum: ["fr", "en", "ar"], default: "fr" },
    answers: { type: mongoose.Schema.Types.Mixed, required: true },
  },
  { timestamps: true }
);

export const Answer = mongoose.model("Answer", answerSchema);

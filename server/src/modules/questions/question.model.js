import mongoose from "mongoose";

const translationSchema = new mongoose.Schema(
  {
    fr: { type: String, required: true },
    en: { type: String, required: true },
    ar: { type: String, required: true },
  },
  { _id: false }
);

const questionSchema = new mongoose.Schema(
  {
    key: { type: String, required: true, unique: true, trim: true },
    type: {
      type: String,
      enum: ["select", "range"],
      required: true,
      default: "select",
    },
    label: { type: translationSchema, required: true },
    options: {
      fr: [{ type: String }],
      en: [{ type: String }],
      ar: [{ type: String }],
    },
    min: { type: Number, default: 1 },
    max: { type: Number, default: 10 },
    defaultValue: { type: Number, default: 5 },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export const Question = mongoose.model("Question", questionSchema);

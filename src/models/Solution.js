import { Schema, model } from "mongoose";

const solutionSchema = new Schema(
  {
    slug: { type: String, required: true, unique: true },
    title: { type: String, required: true },
    line: { type: String, default: "" },
    description: { type: String, default: "" },
    features: { type: [String], default: [] },
  },
  { timestamps: true }
);

export const Solution = model("Solution", solutionSchema);

import { Schema, model } from "mongoose";

const serviceSchema = new Schema(
  {
    slug: { type: String, required: true, unique: true },
    title: { type: String, required: true },
    line: { type: String, default: "" },
    description: { type: String, default: "" },
    capabilities: { type: [String], default: [] },
  },
  { timestamps: true }
);

export const Service = model("Service", serviceSchema);

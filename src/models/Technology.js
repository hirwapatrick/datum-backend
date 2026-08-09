import { Schema, model } from "mongoose";

const techGroupSchema = new Schema(
  {
    category: { type: String, required: true },
    items: { type: [String], default: [] },
  },
  { timestamps: true }
);

export const TechGroup = model("TechGroup", techGroupSchema);

const reasonSchema = new Schema(
  {
    title: { type: String, required: true },
    description: { type: String, default: "" },
  },
  { timestamps: true }
);

export const Reason = model("Reason", reasonSchema);

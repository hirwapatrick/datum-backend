import { Schema, model } from "mongoose";

const quoteSchema = new Schema(
  {
    name: { type: String, required: true },
    company: { type: String, default: "" },
    email: { type: String, required: true },
    phone: { type: String, default: "" },
    projectType: { type: String, default: "" },
    budget: { type: String, default: "" },
    description: { type: String, default: "" },
  },
  { timestamps: true }
);

export const Quote = model("Quote", quoteSchema);

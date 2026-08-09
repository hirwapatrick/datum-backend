import { Schema, model } from "mongoose";

const insightSchema = new Schema(
  {
    title: { type: String, required: true },
    slug: { type: String, required: true, unique: true },
    cover: { type: String, default: "" },
    excerpt: { type: String, default: "" },
    content: { type: String, default: "" },
    date: { type: String, default: "" },
    published: { type: Boolean, default: false },
  },
  { timestamps: true }
);

export const Insight = model("Insight", insightSchema);

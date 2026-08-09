import { Schema, model } from "mongoose";

const projectSchema = new Schema(
  {
    title: { type: String, required: true },
    tag: { type: String, default: "" },
    oneLiner: { type: String, default: "" },
    image: { type: String, default: "" },
    description: { type: String, default: "" },
    stack: { type: [String], default: [] },
    status: {
      type: String,
      enum: ["shipped", "in-progress", "upcoming"],
      default: "upcoming",
    },
  },
  { timestamps: true }
);

export const Project = model("Project", projectSchema);

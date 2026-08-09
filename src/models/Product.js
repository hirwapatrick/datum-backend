import { Schema, model } from "mongoose";

const productSchema = new Schema(
  {
    name: { type: String, required: true },
    tagline: { type: String, default: "" },
    description: { type: String, default: "" },
    status: {
      type: String,
      enum: ["coming-soon", "beta"],
      default: "coming-soon",
    },
  },
  { timestamps: true }
);

export const Product = model("Product", productSchema);

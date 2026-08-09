import { Schema, model } from "mongoose";

const linkSchema = new Schema(
  { label: { type: String, default: "" }, href: { type: String, default: "" } },
  { _id: false }
);

const footerColumnSchema = new Schema(
  {
    title: { type: String, default: "" },
    links: { type: [linkSchema], default: [] },
  },
  { _id: false }
);

const siteSchema = new Schema(
  {
    name: { type: String, default: "Datum" },
    tagline: { type: String, default: "" },
    description: { type: String, default: "" },
    url: { type: String, default: "" },
    email: { type: String, default: "" },
    phone: { type: String, default: "" },
    location: { type: String, default: "" },
    responseTime: { type: String, default: "" },
    nav: { type: [linkSchema], default: [] },
    footer: {
      company: { type: footerColumnSchema, default: () => ({ title: "", links: [] }) },
      services: { type: footerColumnSchema, default: () => ({ title: "", links: [] }) },
      solutions: { type: footerColumnSchema, default: () => ({ title: "", links: [] }) },
    },
  },
  { timestamps: true }
);

export const Site = model("Site", siteSchema);

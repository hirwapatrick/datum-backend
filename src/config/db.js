import dotenv from "dotenv";
import mongoose from "mongoose";

dotenv.config();

const MONGO_URI =
  process.env.MONGODB_URI ?? "mongodb://127.0.0.1:27017/datum_cms";

if (!process.env.MONGODB_URI && process.env.NODE_ENV === "production") {
  throw new Error("MONGODB_URI must be set in production");
}

let connected = false;

export async function connectDB() {
  if (connected) return;
  await mongoose.connect(MONGO_URI);
  connected = true;
  console.log(`[cms] connected to MongoDB (${MONGO_URI})`);
}

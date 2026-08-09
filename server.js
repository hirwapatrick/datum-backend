import "dotenv/config";
import express from "express";
import cors from "cors";
import session from "express-session";
import { connectDB } from "./src/config/db.js";
import contentRoutes from "./src/routes/content.js";
import authRoutes from "./src/routes/auth.js";
import adminRoutes from "./src/routes/admin.js";
import uploadRoutes from "./src/routes/upload.js";

const PORT = process.env.PORT ?? 4000;

const app = express();

app.use(
  cors({
    origin: process.env.CORS_ORIGIN ?? "http://localhost:3000",
    credentials: true,
  })
);
app.use(express.json());
app.use(
  session({
    secret: process.env.SESSION_SECRET ?? "dev-secret",
    resave: false,
    saveUninitialized: false,
    cookie: { httpOnly: true, sameSite: "lax", maxAge: 1000 * 60 * 60 * 12 },
  })
);

app.get("/api/health", (_req, res) => res.json({ ok: true }));

app.use("/api/content", contentRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api", uploadRoutes);

app.use((err, _req, res, _next) => {
  console.error("[cms] error:", err);
  res.status(500).json({ error: err.message ?? "Internal server error" });
});

await connectDB();
app.listen(PORT, () => {
  console.log(`[cms] API running on http://localhost:${PORT}`);
});

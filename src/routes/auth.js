import { Router } from "express";
import bcrypt from "bcryptjs";
import { requireAuth } from "../middleware/auth.js";
import { User } from "../models/User.js";

const router = Router();

function envAdmin() {
  return {
    email: (process.env.ADMIN_EMAIL ?? "admin@datum.dev").toLowerCase().trim(),
    password: process.env.ADMIN_PASSWORD ?? "admin123",
  };
}

router.post("/login", async (req, res, next) => {
  try {
    const { email, password } = req.body ?? {};
    const candidateEmail = String(email ?? "").toLowerCase().trim();
    const candidatePassword = String(password ?? "");

    if (!candidateEmail || !candidatePassword) {
      return res.status(401).json({ error: "Invalid credentials" });
    }

    let user = await User.findOne({ email: candidateEmail });

    if (!user) {
      const admin = envAdmin();
      if (
        candidateEmail === admin.email &&
        candidatePassword === admin.password
      ) {
        user = await User.create({
          email: admin.email,
          name: "Admin",
          passwordHash: bcrypt.hashSync(admin.password, 10),
        });
      }
    } else if (!bcrypt.compareSync(candidatePassword, user.passwordHash)) {
      user = null;
    }

    if (!user) {
      return res.status(401).json({ error: "Invalid credentials" });
    }

    req.session.authenticated = true;
    req.session.userId = user._id;
    res.json({ ok: true });
  } catch (err) {
    next(err);
  }
});

router.post("/logout", (req, res) => {
  req.session.destroy(() => res.json({ ok: true }));
});

router.get("/me", requireAuth, async (_req, res, next) => {
  try {
    const user = await User.findById(_req.session.userId);
    if (!user) return res.status(401).json({ error: "Unauthorized" });
    res.json({ authenticated: true, ...user.toSafeJSON() });
  } catch (err) {
    next(err);
  }
});

export default router;

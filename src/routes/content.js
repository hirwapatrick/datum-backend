import { Router } from "express";
import { Site } from "../models/Site.js";
import { Service } from "../models/Service.js";
import { Solution } from "../models/Solution.js";
import { Project } from "../models/Project.js";
import { Product } from "../models/Product.js";
import { TechGroup, Reason } from "../models/Technology.js";
import { Insight } from "../models/Insight.js";
import { Quote } from "../models/Quote.js";

const router = Router();

const pick = (fields) => (doc) => {
  const out = {};
  for (const f of fields) out[f] = doc[f];
  return out;
};

router.get("/site", async (_req, res, next) => {
  try {
    const site = (await Site.findOne()) ?? (await Site.create({}));
    const out = pick([
      "name",
      "tagline",
      "description",
      "url",
      "email",
      "phone",
      "location",
      "responseTime",
      "nav",
      "footer",
    ])(site);
    res.json(out);
  } catch (err) {
    next(err);
  }
});

router.get("/services", async (_req, res, next) => {
  try {
    res.json(await Service.find().sort({ createdAt: 1 }).lean());
  } catch (err) {
    next(err);
  }
});

router.get("/services/:slug", async (req, res, next) => {
  try {
    const doc = await Service.findOne({ slug: req.params.slug }).lean();
    if (!doc) return res.status(404).json({ error: "Not found" });
    res.json(doc);
  } catch (err) {
    next(err);
  }
});

router.get("/solutions", async (_req, res, next) => {
  try {
    res.json(await Solution.find().sort({ createdAt: 1 }).lean());
  } catch (err) {
    next(err);
  }
});

router.get("/solutions/:slug", async (req, res, next) => {
  try {
    const doc = await Solution.findOne({ slug: req.params.slug }).lean();
    if (!doc) return res.status(404).json({ error: "Not found" });
    res.json(doc);
  } catch (err) {
    next(err);
  }
});

router.get("/projects", async (_req, res, next) => {
  try {
    res.json(await Project.find().sort({ createdAt: 1 }).lean());
  } catch (err) {
    next(err);
  }
});

router.get("/products", async (_req, res, next) => {
  try {
    res.json(await Product.find().sort({ createdAt: 1 }).lean());
  } catch (err) {
    next(err);
  }
});

router.get("/technology", async (_req, res, next) => {
  try {
    res.json(await TechGroup.find().sort({ createdAt: 1 }).lean());
  } catch (err) {
    next(err);
  }
});

router.get("/why", async (_req, res, next) => {
  try {
    res.json(await Reason.find().sort({ createdAt: 1 }).lean());
  } catch (err) {
    next(err);
  }
});

router.get("/insights", async (_req, res, next) => {
  try {
    res.json(await Insight.find({ published: true }).sort({ date: -1 }).lean());
  } catch (err) {
    next(err);
  }
});

router.get("/insights/:slug", async (req, res, next) => {
  try {
    const doc = await Insight.findOne({
      slug: req.params.slug,
      published: true,
    }).lean();
    if (!doc) return res.status(404).json({ error: "Not found" });
    res.json(doc);
  } catch (err) {
    next(err);
  }
});

router.post("/quotes", async (req, res, next) => {
  try {
    const { name, email } = req.body ?? {};
    if (typeof name !== "string" || !name.trim()) {
      return res.status(400).json({ error: "Name is required." });
    }
    if (typeof email !== "string" || !email.trim() || !email.includes("@")) {
      return res.status(400).json({ error: "A valid email is required." });
    }
    const quote = await Quote.create({
      name: name.trim(),
      company: typeof req.body?.company === "string" ? req.body.company.trim() : "",
      email: email.trim(),
      phone: typeof req.body?.phone === "string" ? req.body.phone.trim() : "",
      projectType: typeof req.body?.projectType === "string" ? req.body.projectType.trim() : "",
      budget: typeof req.body?.budget === "string" ? req.body.budget.trim() : "",
      description: typeof req.body?.description === "string" ? req.body.description.trim() : "",
    });
    res.status(201).json({ ok: true, id: quote._id });
  } catch (err) {
    next(err);
  }
});

export default router;

import { Router } from "express";
import { requireAuth } from "../middleware/auth.js";
import { Site } from "../models/Site.js";
import { Service } from "../models/Service.js";
import { Solution } from "../models/Solution.js";
import { Project } from "../models/Project.js";
import { Product } from "../models/Product.js";
import { TechGroup, Reason } from "../models/Technology.js";
import { Insight } from "../models/Insight.js";
import { Quote } from "../models/Quote.js";

const router = Router();

router.use(requireAuth);

const models = {
  services: Service,
  solutions: Solution,
  projects: Project,
  products: Product,
  technology: TechGroup,
  whyDatum: Reason,
  insights: Insight,
  quotes: Quote,
};

const stringLists = {
  services: ["capabilities"],
  solutions: ["features"],
  projects: ["stack"],
  technology: ["items"],
};

const booleanFields = {
  insights: ["published"],
};

function normalize(collection, body) {
  const data = { ...body };
  for (const key of stringLists[collection] ?? []) {
    if (data[key] == null) continue;
    if (typeof data[key] === "string") {
      data[key] = data[key]
        .split("\n")
        .map((s) => s.trim())
        .filter(Boolean);
    }
  }
  for (const key of booleanFields[collection] ?? []) {
    if (data[key] === "true" || data[key] === true) data[key] = true;
    else if (data[key] === "false" || data[key] === false) data[key] = false;
    else delete data[key];
  }
  delete data._id;
  delete data.createdAt;
  delete data.updatedAt;
  return data;
}

// ---- Stats for the dashboard ----
router.get("/stats", async (_req, res, next) => {
  try {
    const stats = {};
    for (const [key, Model] of Object.entries(models)) {
      stats[key] = await Model.countDocuments();
    }
    res.json(stats);
  } catch (err) {
    next(err);
  }
});

// ---- Singleton site settings ----
router.get("/site", async (_req, res, next) => {
  try {
    const site = (await Site.findOne()) ?? (await Site.create({}));
    res.json(site);
  } catch (err) {
    next(err);
  }
});

router.put("/site", async (req, res, next) => {
  try {
    let site = await Site.findOne();
    if (!site) site = new Site({});
    Object.assign(site, req.body ?? {});
    await site.save();
    res.json(site);
  } catch (err) {
    next(err);
  }
});

// ---- Generic collection CRUD ----
router.get("/:collection", async (req, res, next) => {
  const Model = models[req.params.collection];
  if (!Model) return res.status(404).json({ error: "Unknown collection" });
  try {
    res.json(await Model.find().sort({ createdAt: 1 }).lean());
  } catch (err) {
    next(err);
  }
});

router.post("/:collection", async (req, res, next) => {
  const Model = models[req.params.collection];
  if (!Model) return res.status(404).json({ error: "Unknown collection" });
  try {
    const doc = await Model.create(normalize(req.params.collection, req.body ?? {}));
    res.status(201).json(doc);
  } catch (err) {
    if (err?.code === 11000) {
      return res.status(400).json({ error: "A record with this slug already exists." });
    }
    next(err);
  }
});

router.put("/:collection/:id", async (req, res, next) => {
  const Model = models[req.params.collection];
  if (!Model) return res.status(404).json({ error: "Unknown collection" });
  try {
    const doc = await Model.findByIdAndUpdate(
      req.params.id,
      { $set: normalize(req.params.collection, req.body ?? {}) },
      { new: true, runValidators: true }
    );
    if (!doc) return res.status(404).json({ error: "Not found" });
    res.json(doc);
  } catch (err) {
    if (err?.code === 11000) {
      return res.status(400).json({ error: "A record with this slug already exists." });
    }
    next(err);
  }
});

router.delete("/:collection/:id", async (req, res, next) => {
  const Model = models[req.params.collection];
  if (!Model) return res.status(404).json({ error: "Unknown collection" });
  try {
    const doc = await Model.findByIdAndDelete(req.params.id);
    if (!doc) return res.status(404).json({ error: "Not found" });
    res.json({ ok: true });
  } catch (err) {
    next(err);
  }
});

export default router;

import { connectDB } from "./config/db.js";
import bcrypt from "bcryptjs";
import { User } from "./models/User.js";
import { Site } from "./models/Site.js";
import { Service } from "./models/Service.js";
import { Solution } from "./models/Solution.js";
import { Project } from "./models/Project.js";
import { Product } from "./models/Product.js";
import { TechGroup, Reason } from "./models/Technology.js";
import { Insight } from "./models/Insight.js";
import {
  site,
  services,
  solutions,
  projects,
  products,
  technology,
  whyDatum,
  insights,
} from "./data/seed.js";

async function upsertMany(Model, items, keyField) {
  const results = [];
  for (const item of items) {
    const key = item[keyField];
    const result = await Model.findOneAndUpdate(
      { [keyField]: key },
      { $set: item },
      { new: true, upsert: true, setDefaultsOnInsert: true }
    );
    results.push(result);
  }
  return results;
}

async function seed() {
  await connectDB();

  await Site.deleteMany({});
  await Site.create(site);
  console.log("[seed] site settings: 1");

  const adminEmail = (process.env.ADMIN_EMAIL ?? "admin@datum.dev")
    .toLowerCase()
    .trim();
  const adminPassword = process.env.ADMIN_PASSWORD ?? "admin123";
  const admin = await User.findOneAndUpdate(
    { email: adminEmail },
    {
      $set: {
        email: adminEmail,
        name: "Admin",
        passwordHash: bcrypt.hashSync(adminPassword, 10),
        role: "admin",
      },
    },
    { new: true, upsert: true, setDefaultsOnInsert: true }
  );
  console.log(`[seed] admin user: ${admin.email}`);

  const svc = await upsertMany(Service, services, "slug");
  console.log(`[seed] services: ${svc.length}`);

  const sol = await upsertMany(Solution, solutions, "slug");
  console.log(`[seed] solutions: ${sol.length}`);

  const prj = await upsertMany(Project, projects, "title");
  console.log(`[seed] projects: ${prj.length}`);

  const prd = await upsertMany(Product, products, "name");
  console.log(`[seed] products: ${prd.length}`);

  const tech = await upsertMany(TechGroup, technology, "category");
  console.log(`[seed] technology: ${tech.length}`);

  const why = await upsertMany(Reason, whyDatum, "title");
  console.log(`[seed] whyDatum: ${why.length}`);

  const ins = await upsertMany(Insight, insights, "slug");
  console.log(`[seed] insights: ${ins.length}`);

  console.log("[seed] done");
  process.exit(0);
}

seed().catch((err) => {
  console.error("[seed] failed:", err);
  process.exit(1);
});

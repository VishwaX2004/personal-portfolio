import { db } from "../lib/db.js";
import { profile, projects } from "../lib/content.js";
async function seed() {
  const d = await db();
  await d.collection("profiles").createIndex({ key: 1 }, { unique: true });
  await d.collection("projects").createIndex({ slug: 1 }, { unique: true });
  await d.collection("projects").createIndex({ published: 1, order: 1 });
  await d
    .collection("limits")
    .createIndex({ expires: 1 }, { expireAfterSeconds: 0 });
  await d.collection("messages").createIndex({ createdAt: -1 });
  await d
    .collection("profiles")
    .updateOne({ key: "main" }, { $setOnInsert: profile }, { upsert: true });
  for (const item of projects)
    await d
      .collection("projects")
      .updateOne({ slug: item.slug }, { $setOnInsert: item }, { upsert: true });
}
seed()
  .then(() => {
    console.log("Seed complete");
    process.exit(0);
  })
  .catch(() => {
    console.error("Check MongoDB configuration");
    process.exit(1);
  });

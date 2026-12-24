import { MongoClient } from "mongodb";
import {
  originalBio,
  profile,
  projects,
  profileSchema,
  projectSchema,
} from "./content.js";
let connection;
export async function db() {
  const uri = process.env.MONGODB_URI || process.env.MONGO_URI;
  if (!uri || process.env.DEMO_MODE === "true") throw Error("Storage disabled");
  connection ??= new MongoClient(uri, {
    serverSelectionTimeoutMS: 2500,
    socketTimeoutMS: 4500,
  })
    .connect()
    .catch((e) => {
      connection = undefined;
      throw e;
    });
  return (await connection).db(process.env.MONGODB_DB || "vishwa_portfolio");
}
// Reuse only successful public reads. Never cache drafts or offline fallbacks.
let snapshot, pending;
let expires = 0;
export async function content() {
  if (
    process.env.NODE_ENV !== "production" ||
    process.env.DEMO_MODE === "true"
  ) {
    return readContent();
  }
  if (snapshot && Date.now() < expires) return snapshot;
  pending ??= readContent()
    .then((result) => {
      if (result.online) {
        snapshot = result;
        expires = Date.now() + 30000;
      }
      return result;
    })
    .finally(() => {
      pending = undefined;
    });
  return pending;
}
async function readContent() {
  const preview =
    process.env.NODE_ENV !== "production" &&
    (process.env.PREVIEW_DRAFTS === "true" ||
      process.env.NODE_ENV === "development" ||
      process.env.DEMO_MODE === "true");
  try {
    const d = await db();
    const [p, list] = await Promise.all([
      d.collection("profiles").findOne({ key: "main" }),
      d
        .collection("projects")
        .find(preview ? {} : { published: true })
        .sort({ order: 1 })
        .toArray(),
    ]);
    const current = profileSchema.parse(p || profile);
    if (current.bio === originalBio) current.bio = profile.bio;
    return {
      p: current,
      list: list.map((v) => projectSchema.parse(v)),
      online: true,
    };
  } catch {
    return {
      p: profile,
      list: preview ? projects : projects.filter((item) => item.published),
      online: false,
    };
  }
}
export async function closeDB() {
  await (await connection)?.close();
  connection = undefined;
}

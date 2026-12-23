import { MongoClient } from "mongodb";
import { profile, projects, profileSchema, projectSchema } from "./content";
let connection: Promise<MongoClient> | undefined;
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
export async function content() {
  const preview =
    process.env.PREVIEW_DRAFTS === "true" ||
    process.env.NODE_ENV === "development" ||
    process.env.DEMO_MODE === "true";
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
    return {
      p: profileSchema.parse(p || profile),
      list: list.map((v) => projectSchema.parse(v)),
      online: true,
    };
  } catch {
    return { p: profile, list: preview ? projects : [], online: false };
  }
}
export async function closeDB() {
  await (await connection)?.close();
  connection = undefined;
}

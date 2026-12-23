import { createClient } from "@supabase/supabase-js";
import { readFile, stat } from "node:fs/promises";
import sharp from "sharp";
import { db } from "../lib/db";
async function upload() {
  const [kind, slug, file, alt] = process.argv.slice(2);
  if (
    !["portrait", "cover", "gallery"].includes(kind) ||
    !alt?.trim() ||
    !/^[a-z0-9-]+$/.test(slug)
  )
    throw Error("Invalid arguments");
  const url = process.env.SUPABASE_URL,
    key = process.env.SUPABASE_SECRET_KEY;
  if (!url || !key) throw Error("Missing server credentials");
  if ((await stat(file)).size > 5 * 1024 * 1024) throw Error("Oversized file");
  const input = await readFile(file),
    image = sharp(input, { limitInputPixels: 24000000 });
  const { format, width, height, hasAlpha, pages } = await image.metadata();
  if (
    !["png", "jpeg", "webp"].includes(format) ||
    width < 200 ||
    height < 200 ||
    width > 6000 ||
    height > 6000 ||
    (pages || 1) > 1
  )
    throw Error("Unsupported image");
  if (kind === "portrait" && (!hasAlpha || (await image.stats()).isOpaque))
    throw Error("Transparent cutout required");
  const result = await image
    .rotate()
    .webp({ quality: 92 })
    .toBuffer({ resolveWithObject: true });
  if (result.data.length > 5242880) throw Error("Encoded image too large");
  const d = await db(),
    collection = d.collection<{
      gallery: { path: string; width: number; height: number; alt: string }[];
      key?: string;
      slug?: string;
    }>(kind === "portrait" ? "profiles" : "projects"),
    filter = kind === "portrait" ? { key: "main" } : { slug };
  if (!(await collection.findOne(filter))) throw Error("Seed first");
  const bucket = createClient(url, key, {
    auth: { persistSession: false, autoRefreshToken: false },
  }).storage.from(process.env.SUPABASE_BUCKET || "portfolio-images");
  const path = kind + "/" + slug + "/" + crypto.randomUUID() + ".webp";
  const { error } = await bucket.upload(path, result.data, {
    contentType: "image/webp",
    upsert: false,
  });
  if (error) throw error;
  const asset = {
    path,
    width: result.info.width,
    height: result.info.height,
    alt,
  };
  const update =
    kind === "gallery"
      ? { $push: { gallery: asset } }
      : { $set: { [kind]: asset } };
  const saved = await collection.updateOne(filter, update);
  if (!saved.matchedCount) throw Error("Record missing");
  console.log("Stored", path);
}
upload()
  .then(() => process.exit(0))
  .catch(() => {
    console.error(
      "Upload failed. Check server credentials, seeded target, size, dimensions and transparency.",
    );
    process.exit(1);
  });

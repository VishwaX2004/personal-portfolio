import { createClient } from "@supabase/supabase-js";
import { readFile, stat } from "node:fs/promises";
import sharp from "sharp";
import { profile, projects } from "../lib/content.js";
import { db } from "../lib/db.js";
async function upload() {
  const [kind, slug, file, alt] = process.argv.slice(2);
  if (
    !["portrait", "cover", "gallery"].includes(kind) ||
    !alt?.trim() ||
    !/^[a-z0-9-]+$/.test(slug)
  )
    throw Error("Invalid arguments");
  const url = process.env.SUPABASE_URL;
  const keyFile = process.env.SUPABASE_SECRET_KEY_FILE;
  if (
    (keyFile || process.env.SUPABASE_ANON_KEY_FILE) &&
    url !== "https://wepcbpxtsqjfxjqfmchl.supabase.co"
  )
    throw Error("Unexpected storage project");
  const key =
    process.env.SUPABASE_SECRET_KEY ||
    (keyFile && (await readFile(keyFile, "utf8")).trim());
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
    collection = d.collection(kind === "portrait" ? "profiles" : "projects"),
    filter = kind === "portrait" ? { key: "main" } : { slug };
  const defaults =
    kind === "portrait" ? profile : projects.find((p) => p.slug === slug);
  if (!defaults && !(await collection.findOne(filter)))
    throw Error("Seed first");
  const bucket = createClient(url, key, {
    auth: { persistSession: false, autoRefreshToken: false },
  }).storage.from(process.env.SUPABASE_BUCKET || "images");
  const path = kind + "/" + slug + "/" + crypto.randomUUID() + ".webp";
  const { error } = await bucket.upload(path, result.data, {
    contentType: "image/webp",
    upsert: false,
  });
  if (error) {
    console.error(
      "Storage rejected upload:",
      error.statusCode || error.status,
      error.message,
    );
    throw error;
  }
  const publicUrl = bucket.getPublicUrl(path).data.publicUrl;
  const check = await fetch(publicUrl, { method: "HEAD" });
  if (!check.ok) {
    console.error(
      "Stored",
      path,
      "but the public image URL is unavailable. Database unchanged.",
    );
    throw Error("Image not readable");
  }
  if (process.env.SUPABASE_ANON_KEY_FILE) {
    const anon = (
      await readFile(process.env.SUPABASE_ANON_KEY_FILE, "utf8")
    ).trim();
    const reader = createClient(url, anon, {
      auth: { persistSession: false, autoRefreshToken: false },
    });
    const read = await reader.storage
      .from(process.env.SUPABASE_BUCKET || "images")
      .download(path);
    if (read.error || read.data.size !== result.data.length) {
      console.error("Anonymous read verification failed for", path);
      throw Error("Read failed");
    }
  }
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
  if (defaults) {
    const initial = { ...defaults };
    delete initial[kind];
    update.$setOnInsert = initial;
  }
  const saved = await collection.updateOne(filter, update, {
    upsert: !!defaults,
  });
  if (!saved.matchedCount && !saved.upsertedCount)
    throw Error("Record missing");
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

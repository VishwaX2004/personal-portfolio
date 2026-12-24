import { forwardMessage } from "../../../lib/contact-mail.js";
import { db } from "../../../lib/db.js";
import { z } from "zod";
import { createHash } from "node:crypto";
const schema = z.strictObject({
  name: z
    .string()
    .trim()
    .min(2)
    .max(80)
    .regex(/^[^\r\n\0]+$/),
  email: z.email().max(254),
  message: z.string().trim().min(10).max(3000),
  website: z.literal("").optional(),
});
const maxBytes = 16000;
async function readBody(req) {
  const reader = req.body?.getReader();
  if (!reader) return "";
  const decoder = new TextDecoder("utf-8", { fatal: true });
  let total = 0,
    raw = "";
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) return raw + decoder.decode();
      total += value.byteLength;
      if (total > maxBytes) {
        reader.cancel().catch(() => {});
        return null;
      }
      raw += decoder.decode(value, { stream: true });
    }
  } finally {
    reader.releaseLock();
  }
}
export async function POST(req) {
  const fail = (status) =>
    Response.json(
      { ok: false },
      {
        status,
        headers: {
          "Cache-Control": "no-store",
          ...(status === 429 && { "Retry-After": "600" }),
        },
      },
    );
  if (req.headers.get("sec-fetch-site") === "cross-site") return fail(403);
  const type = req.headers
    .get("content-type")
    ?.split(";")[0]
    .trim()
    .toLowerCase();
  if (type !== "application/json") return fail(415);
  if (Number(req.headers.get("content-length")) > maxBytes) return fail(413);
  let input;
  try {
    const raw = await readBody(req);
    if (raw === null) return fail(413);
    input = schema.parse(JSON.parse(raw));
  } catch {
    return fail(400);
  }
  try {
    const d = await db();
    const ip =
      (process.env.VERCEL === "1" &&
        req.headers.get("x-vercel-forwarded-for")?.split(",")[0].trim()) ||
      "local";
    const key = createHash("sha256")
      .update(ip + Math.floor(Date.now() / 600000))
      .digest("hex");
    const limit = await d.collection("limits").findOneAndUpdate(
      { _id: key },
      {
        $inc: { count: 1 },
        $setOnInsert: { expires: new Date(Date.now() + 1200000) },
      },
      { upsert: true, returnDocument: "after" },
    );
    if (!limit || limit.count > 5) return fail(429);
    const { name, email, message } = input;
    const result = await d.collection("messages").insertOne({
      name,
      email,
      message,
      createdAt: new Date(),
      status: "new",
      notification: "pending",
    });
    if (!result.acknowledged) return fail(503);
    const notification = await forwardMessage(input, result.insertedId).catch(
      () => "unknown",
    );
    await d
      .collection("messages")
      .updateOne({ _id: result.insertedId }, { $set: { notification } })
      .catch(() =>
        console.error("Could not update contact notification status"),
      );
    return Response.json(
      { ok: true, forwarded: notification === "accepted" },
      { status: 201, headers: { "Cache-Control": "no-store" } },
    );
  } catch {
    return fail(503);
  }
}

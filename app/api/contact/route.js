import { forwardMessage } from "../../../lib/contact-mail.js";
import { db } from "../../../lib/db.js";
import { z } from "zod";
import { createHash } from "node:crypto";
const schema = z.object({
  name: z.string().trim().min(2).max(80),
  email: z.email().max(254),
  message: z.string().trim().min(10).max(3000),
  website: z.literal("").optional(),
});
export async function POST(req) {
  const fail = (status) => Response.json({ ok: false }, { status });
  if (!req.headers.get("content-type")?.includes("application/json"))
    return fail(415);
  if (Number(req.headers.get("content-length")) > 16000) return fail(413);
  const raw = await req.text();
  if (raw.length > 16000) return fail(413);
  let input;
  try {
    input = schema.parse(JSON.parse(raw));
  } catch {
    return fail(400);
  }
  try {
    const d = await db();
    const ip = req.headers.get("x-vercel-forwarded-for") || "local";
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
      { status: 201 },
    );
  } catch {
    return fail(503);
  }
}

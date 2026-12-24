import test from "node:test";
import assert from "node:assert/strict";
import { MongoClient } from "mongodb";
import {
  projects,
  projectSchema,
  profile,
  profileSchema,
} from "../lib/content.js";
import { POST } from "../app/api/contact/route.js";
test("profile, four published projects and three drafts", () => {
  profileSchema.parse(profile);
  assert.equal(projects.length, 7);
  assert.equal(projects[2].cover.path, "projects/smart-pos/c.png");
  assert.equal(projects[2].gallery.length, 5);
  assert.equal(projects[1].cover.path, "projects/kyro-fragrance/k1.jpeg");
  assert.equal(projects[1].gallery.length, 8);
  assert.equal(projects[3].cover.path, "projects/crystal-beauty-clear/p1.jpg");
  assert.equal(projects[3].gallery.length, 5);
  projects.forEach((p) =>
    assert.equal(
      projectSchema.parse(p).published,
      [
        "metal-garage",
        "kyro-fragrance",
        "smart-pos",
        "crystal-beauty-clear",
      ].includes(p.slug),
    ),
  );
});
test("contact rejects invalid input and unavailable storage, persists valid input and throttles", async () => {
  delete process.env.RESEND_API_KEY;
  delete process.env.RESEND_API_KEY_FILE;
  const body = {
    email: "test@example.com",
    name: "Local Test",
    message: "Temporary integration test",
  };
  const send = (fields) =>
    POST(
      new Request("http://localhost/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(fields),
      }),
    );
  assert.equal((await send({})).status, 400);
  assert.equal((await send({ ...body, website: "bot" })).status, 400);
  process.env.DEMO_MODE = "true";
  assert.equal((await send(body)).status, 503);
  process.env.DEMO_MODE = "false";
  process.env.MONGODB_URI = "mongodb://127.0.0.1:27139";
  process.env.MONGODB_DB = "test_portfolio_" + Date.now();
  const client = new MongoClient(process.env.MONGODB_URI);
  const d = client.db(process.env.MONGODB_DB);
  try {
    for (let i = 0; i < 5; i++) assert.equal((await send(body)).status, 201);
    assert.equal((await send(body)).status, 429);
    assert.equal(
      await d.collection("messages").countDocuments({ status: "new" }),
      5,
    );
  } finally {
    await d.dropDatabase();
    await client.close();
    await (await import("../lib/db.js")).closeDB();
  }
});

test("contact rejects invalid requests before accessing storage", async () => {
  for (const [body, headers, status] of [
    ["{}", { "sec-fetch-site": "cross-site" }, 403],
    ["{}", { "content-type": "text/plain" }, 415],
    ["{", {}, 400],
    ["é".repeat(8100), {}, 413],
    [
      JSON.stringify({
        name: "Test",
        email: "test@example.com",
        message: "Example message",
        extra: true,
      }),
      {},
      400,
    ],
  ]) {
    const response = await POST(
      new Request("http://localhost/api/contact", {
        method: "POST",
        headers: { "content-type": "application/json", ...headers },
        body,
      }),
    );
    assert.equal(response.status, status);
    assert.deepEqual(await response.json(), { ok: false });
    assert.equal(response.headers.get("cache-control"), "no-store");
  }
});

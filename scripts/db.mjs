import { MongoMemoryServer } from "mongodb-memory-server-core";
import { mkdirSync } from "node:fs";
import { resolve } from "node:path";
import { loadEnvFile } from "node:process";
try {
  loadEnvFile(".env.local");
} catch {}
const dbPath = resolve(process.env.LOCAL_DB_PATH || ".data");
mkdirSync(dbPath, { recursive: true });
const server = await MongoMemoryServer.create({
  binary: { systemBinary: process.env.LOCAL_MONGOD },
  instance: {
    port: 27139,
    ip: "127.0.0.1",
    dbPath,
    storageEngine: "wiredTiger",
  },
  auth: { enable: false },
});
console.log("Development database at", server.getUri());
process.on("SIGINT", async () => {
  await server.stop({ doCleanup: false });
  process.exit(0);
});

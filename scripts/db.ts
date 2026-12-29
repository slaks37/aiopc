import { loadEnvConfig } from "@next/env";
import { readFileSync, mkdirSync } from "node:fs";
import { db, isLocal } from "../lib/db";
import { seed } from "../lib/catalog";
import { sql } from "drizzle-orm";
loadEnvConfig(process.cwd());
async function run() {
  if (isLocal()) mkdirSync(".local", { recursive: true, mode: 0o700 });
  else {
    if (!process.env.DATABASE_URL_UNPOOLED)
      throw Error("Isi DATABASE_URL_UNPOOLED");
    process.env.DATABASE_URL = process.env.DATABASE_URL_UNPOOLED;
  }
  const client = db().$client;
  const migration = readFileSync("db/001.sql", "utf8");
  if ("exec" in client) await client.exec(migration);
  else await client.query(migration);
  for (const [name, rows] of Object.entries(seed))
    await db().execute(
      sql`insert into opc.collections(name,live) values(${name},${JSON.stringify(rows)}::jsonb) on conflict do nothing`,
    );
  if ("close" in client) await client.close();
  else await client.end();
  console.log(isLocal() ? "PostgreSQL lokal siap" : "Migrasi selesai");
}
run().catch(() => {
  console.error("Migrasi gagal. Periksa konfigurasi dan akses database.");
  process.exit(1);
});

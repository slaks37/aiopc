import { drizzle } from "drizzle-orm/node-postgres";
import { drizzle as local } from "drizzle-orm/pglite";
import { PGlite } from "@electric-sql/pglite";
import { Pool } from "pg";
import { sql, SQL } from "drizzle-orm";
import { seed, Catalog } from "./catalog";
import { cache } from "react";
export const isLocal = () =>
  process.env.LOCAL_DB === "1" && !process.env.VERCEL;
const create = () => {
  if (isLocal()) return local(new PGlite(process.cwd() + "/.local/pg"));
  if (!process.env.DATABASE_URL) throw Error("Database belum diatur");
  return drizzle(
    new Pool({
      connectionString: process.env.DATABASE_URL,
      max: 4,
      connectionTimeoutMillis: 6000,
    }),
  );
};
const g = globalThis as typeof globalThis & {
  opcDB?: ReturnType<typeof create>;
};
export const db = () => (g.opcDB ??= create());
export async function query<T = Record<string, unknown>>(stmt: SQL) {
  return (await db().execute(stmt)).rows as T[];
}
export async function catalog(preview = false) {
  const rows = await query<{ name: string; data: unknown }>(
    sql`select name,case when ${preview} then coalesce(draft,live) else live end as data from opc.collections`,
  );
  return {
    ...seed,
    ...Object.fromEntries(rows.map((r) => [r.name, r.data])),
  } as Catalog;
}
export const published = cache(async () => {
  try {
    return await catalog();
  } catch {
    console.error("Konten CMS tidak tersedia. Menggunakan konten awal.");
    return seed;
  }
});

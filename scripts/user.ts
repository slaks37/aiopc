import { loadEnvConfig } from "@next/env";
import { randomBytes, scryptSync } from "node:crypto";
import { db, query } from "../lib/db";
import { sql } from "drizzle-orm";
loadEnvConfig(process.cwd());
async function run() {
  const [email, role] = process.argv.slice(2),
    pass = process.env.NEW_ADMIN_PASSWORD;
  if (!email?.includes("@") || !role || !pass || pass.length < 16)
    throw Error(
      "Gunakan email, peran, dan NEW_ADMIN_PASSWORD minimal 16 karakter",
    );
  const salt = randomBytes(24).toString("hex"),
    hash = salt + ":" + scryptSync(pass, salt, 64).toString("hex");
  await query(
    sql`with u as (insert into opc.users(email,password_hash,role) values (${email.toLowerCase()},${hash},${role}) on conflict(email) do update set password_hash=excluded.password_hash,role=excluded.role returning id) delete from opc.sessions where operator in(select id from u)`,
  );
  const client = db().$client;
  if ("close" in client) await client.close();
  else await client.end();
}
run().catch(() => {
  console.error(
    "Periksa email, peran, database dan NEW_ADMIN_PASSWORD (minimal 16 karakter).",
  );
  process.exit(1);
});

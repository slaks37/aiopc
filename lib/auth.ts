import { cookies } from "next/headers";
import { sql } from "drizzle-orm";
import { randomBytes, createHash, scrypt, timingSafeEqual } from "node:crypto";
import { promisify } from "node:util";
import { isLocal, query } from "./db";
export const digest = (s: string) =>
  createHash("sha256").update(s).digest("hex");
export async function actor() {
  const token = (await cookies()).get("opc_session")?.value;
  if (!token) return null;
  const [row] = await query<{ id: string; role: string }>(
    sql`select u.id,u.role from opc.users u join opc.sessions s on s.operator=u.id where s.token=${digest(token)} and s.expires>now()`,
  );
  return row || null;
}
export async function login(email: string, password: string) {
  const [u] = await query<{ id: string; password_hash: string }>(
    sql`select id,password_hash from opc.users where email=${email.trim().toLowerCase()}`,
  );
  const [salt, key] = (
    u?.password_hash || randomBytes(24).toString("hex") + ":"
  ).split(":");
  const test = (await promisify(scrypt)(password, salt, 64)) as Buffer;
  if (!u || !timingSafeEqual(test, Buffer.from(key, "hex"))) return false;
  const token = randomBytes(40).toString("hex");
  await query(
    sql`insert into opc.sessions values(${digest(token)},${u.id},now()+interval '6 hours')`,
  );
  (await cookies()).set("opc_session", token, {
    httpOnly: true,
    secure: !isLocal(),
    sameSite: "strict",
    path: "/",
    maxAge: 21600,
  });
  return true;
}
export async function logout() {
  const c = await cookies();
  await query(
    sql`delete from opc.sessions where token=${digest(c.get("opc_session")?.value || "")}`,
  );
  c.delete("opc_session");
}

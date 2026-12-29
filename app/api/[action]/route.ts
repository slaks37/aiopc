import { sql } from "drizzle-orm";
import { z } from "zod";
import sharp from "sharp";
import { actor, digest, login, logout } from "@/lib/auth";
import { db, query, catalog, isLocal } from "@/lib/db";
import { pages, origin } from "@/lib/routes";
import { lead, choices } from "@/lib/forms";
import { score, valid } from "@/lib/score";
import { rights, validContent, isGroup } from "@/lib/access";
const json = (data: unknown, status = 200) =>
  Response.json(data, { status, headers: { "Cache-Control": "no-store" } });
const error = (message = "Periksa kembali data yang diisi.", status = 400) =>
  json({ error: message }, status);
const denied = () =>
  error("Akses ditolak. Silakan masuk dengan akun yang sesuai.", 403);
const events =
  "page_view hero_cta_click assessment_started assessment_step_completed assessment_abandoned assessment_completed assessment_result_viewed track_recommended track_selected opportunity_viewed curriculum_opened program_viewed registration_started registration_completed partnership_inquiry consultation_requested report_downloaded".split(
    " ",
  );
async function submit(input: unknown) {
  const parsed = lead.safeParse(input);
  if (!parsed.success) return error();
  const { result, marketing, email, kind, ...body } = parsed.data,
    partner = ["industri", "institusi"].includes(kind);
  const c = await catalog();
  if (
    !choices.track.includes(body.track) ||
    !choices.referral.includes(body.referral) ||
    (!partner &&
      (!choices.status.includes(body.status) ||
        ![...c.schedules.map((s) => s.title), "Belum yakin"].includes(
          body.format,
        ) ||
        c.settings[0].enrollment === "closed"))
  )
    return error();
  if (
    result &&
    (partner || result.version !== c.rules[0].version || !valid(result.a, c))
  )
    return error("Tes perlu diperbarui. Coba tanpa menyertakan hasil.");
  const ok = await db().transaction(async (tx) => {
    if (result) {
      const r = score(result.a, c);
      const attached = await tx.execute(
        sql`insert into opc.assessment_results(id,version,path,profile) values (${result.id},${r.version},${r.both ? "Keduanya" : c.tracks[r.track].title},${c.archetypes[r.archetype].title}) on conflict do nothing returning id`,
      );
      if (!attached.rows.length) {
        const [matching] = (
          await tx.execute(
            sql`select id from opc.registration_leads where result_id=${result.id} and email=${email} limit 1`,
          )
        ).rows;
        if (!matching) throw Error("duplicate");
      }
    }
    const rows = await tx.execute(
      partner
        ? sql`insert into opc.partnership_inquiries(email,kind,payload) values(${email},${kind},${JSON.stringify(body)}::jsonb) on conflict do nothing returning id`
        : sql`insert into opc.registration_leads(email,kind,payload,result_id) values(${email},${kind},${JSON.stringify(body)}::jsonb,${result?.id || null}) on conflict do nothing returning id`,
    );
    if (!rows.rows.length) throw Error("duplicate");
    await tx.execute(
      sql`insert into opc.lead_consents(id,privacy_version,marketing) values(${rows.rows[0].id},'2027-01',${marketing})`,
    );
    return true;
  });
  return json({ ok, local: isLocal() }, 201);
}
export async function POST(
  req: Request,
  { params }: { params: Promise<{ action: string }> },
) {
  try {
    const { action } = await params;
    if (
      req.headers.get("origin") !== origin() ||
      !req.headers.get("content-type")?.startsWith("application/json")
    )
      return denied();
    const limit =
      action === "upload" ? 2900000 : action === "admin" ? 500000 : 12000;
    if (Number(req.headers.get("content-length")) > limit) return error();
    const raw = await req.text();
    if (raw.length > limit) return error();
    let b;
    try {
      b = JSON.parse(raw);
    } catch {
      return error();
    }
    if (!b || typeof b !== "object") return error();
    if (["login", "leads", "events"].includes(action)) {
      if (action === "events" && process.env.ANALYTICS !== "1")
        return new Response(null, { status: 204 });
      const ip = process.env.VERCEL
        ? req.headers.get("x-vercel-forwarded-for") || "edge"
        : "local";
      const key = digest(action + ip + Math.floor(Date.now() / 600000));
      const [count] = await query<{ n: number }>(
        sql`insert into opc.limits(key,expires) values(${key},now()+interval '11 minutes') on conflict(key) do update set n=opc.limits.n+1 returning n`,
      );
      if (count.n > (action === "events" ? 350 : action === "login" ? 10 : 20))
        return error(
          "Terlalu banyak percobaan. Coba lagi dalam 10 menit.",
          429,
        );
      if (count.n === 1)
        await query(sql`delete from opc.limits where expires<now()`);
      if (action === "login")
        return typeof b.email === "string" &&
          typeof b.password === "string" &&
          (await login(b.email, b.password))
          ? json({ ok: true })
          : denied();
      if (action === "leads") return await submit(b);
      if (
        !events.includes(b.event) ||
        typeof b.path !== "string" ||
        !Object.hasOwn(pages, b.path.slice(1)) ||
        !b.path.startsWith("/")
      )
        return error();
      const utm = z
        .record(
          z.string().regex(/^utm_(source|medium|campaign|term|content)$/),
          z.string().regex(/^(?!.*[0-9]{6})[a-zA-Z][a-zA-Z0-9_ -]{0,47}$/),
        )
        .safeParse(b.utm);
      if (!utm.success) return error();
      await query(
        sql`insert into opc.analytics_events(event,path,utm) values(${b.event},${b.path},${JSON.stringify(utm.data)}::jsonb)`,
      );
      return json({ ok: true });
    }
    const u = await actor();
    if (!u) return denied();
    if (action === "logout") {
      await logout();
      return json({ ok: true });
    }
    const s = String(b.section);
    if (!rights[u.role]?.includes(s)) return denied();
    if (action === "upload" && s === "media" && typeof b.image === "string") {
      const data = await sharp(Buffer.from(b.image, "base64"), {
        limitInputPixels: 16000000,
      })
        .rotate()
        .resize({ width: 1600, withoutEnlargement: true })
        .webp({ quality: 85 })
        .toBuffer();
      const [item] = await query(
        sql`insert into opc.media_assets(image,actor) values(decode(${data.toString("base64")},'base64'),${u.id}) returning id`,
      );
      return json({ image: "/api/media/" + item.id });
    }
    if (action !== "admin") return denied();
    if (!isGroup(s)) {
      const table = sql.identifier(s);
      if (b.op === "read") {
        const consent =
          s === "registration_leads" || s === "partnership_inquiries";
        const rows = await query(
          sql`select r.* ${consent ? sql`,c.marketing,c.privacy_version` : sql``} from opc.${table} r ${consent ? sql`left join opc.lead_consents c on c.id=r.id` : sql``} order by r.created desc limit 1000`,
        );
        return json({ rows });
      }
      if (
        u.role === "analyst" ||
        b.op !== "status" ||
        !["baru", "diproses", "arsip"].includes(b.status)
      )
        return denied();
      await query(
        sql`with changed as (update opc.${table} set status=${b.status} where id::text=${String(b.id)} returning id) insert into opc.audit_logs(actor,section,action) select ${u.id},${s},${b.status}||':'||id::text from changed`,
      );
      return json({ ok: true });
    }
    if (b.op === "read") {
      const [row] = await query(
        sql`select live,draft,revision from opc.collections where name=${s}`,
      );
      const revisions = await query(
        sql`select id,created,prior from opc.audit_logs where section=${s} and action='publish' order by id desc limit 5`,
      );
      return json({ ...row, revisions });
    }
    if (
      !["draft", "publish", "discard"].includes(b.op) ||
      !Number.isInteger(b.revision)
    )
      return error();
    if (b.op === "draft" && !validContent(s, b.items))
      return error(
        "Isi tidak sesuai struktur. Periksa jumlah, format, dan nilai setiap bidang.",
      );
    const [updated] = await db().transaction(async (tx) => {
      const {
        rows: [row],
      } = await tx.execute(
        sql`select live,draft from opc.collections where name=${s} and revision=${b.revision} for update`,
      );
      if (!row) return [];
      if (b.op === "publish" && !row.draft) return [];
      const draft = b.op === "draft" ? b.items : null;
      if (b.op === "publish" && s === "rules") {
        const r = row.draft as { version: number }[];
        r[0].version = (row.live as { version: number }[])[0].version + 1;
      }
      const live = b.op === "publish" ? row.draft : row.live;
      await tx.execute(
        sql`insert into opc.audit_logs(actor,action,section,prior) values(${u.id},${b.op},${s},${b.op === "publish" ? JSON.stringify(row.live) : null}::jsonb)`,
      );
      return (
        await tx.execute(
          sql`update opc.collections set live=${JSON.stringify(live)}::jsonb,draft=${draft ? JSON.stringify(draft) : null}::jsonb,updated=now(),revision=revision+1 where name=${s} returning revision`,
        )
      ).rows;
    });
    return updated
      ? json(updated)
      : error("Versi berubah atau draf belum tersimpan. Muat ulang.", 409);
  } catch (e) {
    if (e instanceof Error && e.message === "duplicate")
      return error(
        "Permintaan dengan email dan tujuan ini sudah tercatat. Data lama tetap tersimpan.",
        409,
      );
    console.error("Permintaan gagal", e instanceof Error ? e.name : "DB");
    return error("Penyimpanan belum tersedia. Silakan coba lagi nanti.", 503);
  }
}

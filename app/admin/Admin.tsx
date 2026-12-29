"use client";
import { useState, useEffect } from "react";
import { rights, labels, template, isGroup, flexible } from "@/lib/access";
import { kinds } from "@/lib/catalog";
type Row = Record<string, unknown>;
type Revision = { id: string; created: string; prior: Row[] };
type RecordSet = {
  revision: number;
  live: Row[];
  draft: Row[] | null;
  revisions: Revision[];
  rows: Row[];
};
async function api(action: string, body: unknown) {
  const r = await fetch("/api/" + action, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  const res = await r.json();
  if (!r.ok) throw Error(res.error);
  return res;
}
function exportRows(list: Row[], name: string) {
  const blob = URL.createObjectURL(
    new Blob([JSON.stringify(list, null, 2)], { type: "application/json" }),
  );
  const a = document.createElement("a");
  a.href = blob;
  a.download = name + ".json";
  a.click();
  setTimeout(() => URL.revokeObjectURL(blob), 1000);
}
function display(v: unknown) {
  return typeof v === "object" ? JSON.stringify(v, null, 2) : String(v ?? "—");
}
function Field({
  name,
  v,
  set,
}: {
  name: string;
  v: unknown;
  set: (v: unknown) => void;
}) {
  const complex = typeof v === "object";
  const aliases: Record<string, string> = {
    title: "Judul",
    body: "Isi",
    line: "Baris kedua",
    subtitle: "Subjudul",
    tag: "Label",
    description: "Deskripsi pencarian",
    href: "Alamat tetap",
    image: "Alamat gambar",
    alt: "Deskripsi gambar",
    options: "Pilihan",
    goal: "Tujuan",
    output: "Hasil",
    first: "Langkah pertama",
    needs: "Kebutuhan",
    risk: "Risiko",
    customer: "Pelanggan",
    model: "Model bisnis",
    industry: "Industri",
    device: "Perangkat",
    duration: "Durasi",
    physical: "Fisik",
    digital: "Digital",
    weights: "Bobot",
    version: "Versi otomatis",
    track: "Jalur (0 fisik, 1 digital)",
    level: "Pengalaman",
    capital: "Modal",
    interest: "Indeks industri",
    thresholds: "Ambang kesiapan",
    equipment: "Perangkat",
    tie: "Selisih untuk dua rekomendasi",
    cta: "Teks tombol",
    decision: "Keputusan",
    platforms: "Nama platform",
    flow: "Proses",
    kind: "Status peluang",
    enrollment: "Pendaftaran minat",
  };
  if (name === "kind" || name === "enrollment")
    return (
      <label>
        {aliases[name] || name}
        <select value={String(v)} onChange={(e) => set(e.target.value)}>
          {(name === "kind" ? kinds : ["interest", "closed"]).map((k) => (
            <option key={k}>{k}</option>
          ))}
        </select>
      </label>
    );
  return (
    <label>
      {aliases[name] || name}
      {complex ? " · JSON" : ""}
      <textarea
        readOnly={["href", "version", "max", "questions"].includes(name)}
        defaultValue={display(v)}
        rows={
          complex
            ? Math.min(20, display(v).split("\n").length)
            : display(v).length > 75
              ? 4
              : 1
        }
        onChange={(e) => {
          const value = e.target.value;
          if (!complex) {
            set(typeof v === "number" ? Number(value) : value);
            return;
          }
          try {
            const parsed = JSON.parse(value);
            e.target.setCustomValidity("");
            set(parsed);
          } catch {
            e.target.setCustomValidity("JSON belum valid.");
          }
        }}
      />
    </label>
  );
}
function Editor({ section: s, role }: { section: string; role: string }) {
  const [info, load] = useState<RecordSet>(),
    [items, set] = useState<Row[]>([]),
    [dirty, mark] = useState(false),
    [q, search] = useState(""),
    [status, filter] = useState(""),
    [note, show] = useState(""),
    [busy, wait] = useState(false),
    [generation, refresh] = useState(0);
  function reset(data: RecordSet) {
    load(data);
    set(data.rows || data.draft || data.live);
    mark(false);
    refresh((x) => x + 1);
  }
  function edit(rows: Row[]) {
    mark(true);
    set(rows);
  }
  useEffect(() => {
    let current = true;
    api("admin", { section: s, op: "read" })
      .then((data) => {
        if (current) reset(data);
      })
      .catch((e) => show(e.message));
    return () => {
      current = false;
    };
  }, [s]);
  useEffect(() => {
    function warn(e: BeforeUnloadEvent) {
      if (dirty) {
        e.preventDefault();
        e.returnValue = true;
      }
    }
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [dirty]);
  async function action(op: string, extra: Row = {}) {
    wait(true);
    show("");
    try {
      await api("admin", {
        section: s,
        op,
        items: isGroup(s) ? items : undefined,
        revision: info?.revision,
        ...extra,
      });
      reset(await api("admin", { section: s, op: "read" }));
      show(
        op === "publish"
          ? "Terbit."
          : op === "draft"
            ? "Draf tersimpan."
            : "Perubahan tersimpan.",
      );
    } catch (e) {
      show((e as Error).message);
    } finally {
      wait(false);
    }
  }
  const rows = items
    .map((item, i) => ({ item, i }))
    .filter(
      ({ item }) =>
        (!q || JSON.stringify(item).toLowerCase().includes(q.toLowerCase())) &&
        (!status || item.status === status),
    );
  const preview =
    (
      {
        faq: "faq",
        opportunities: "opportunities",
        questions: "assessment",
        schedules: "program",
        settings: "registration",
      } as Record<string, string>
    )[s] || "";
  return (
    <div className="min-w-0">
      <h2>{labels[s]}</h2>
      {info && (
        <>
          <div className="flex gap-3 items-end flex-wrap my-5">
            <label className="grow">
              Cari
              <input
                type="search"
                value={q}
                onChange={(e) => search(e.target.value)}
              />
            </label>
            {!isGroup(s) && (
              <label>
                Status
                <select value={status} onChange={(e) => filter(e.target.value)}>
                  <option value="">Semua</option>
                  {["baru", "diproses", "arsip"].map((x) => (
                    <option key={x}>{x}</option>
                  ))}
                </select>
              </label>
            )}
            <button
              className="chip"
              onClick={() =>
                exportRows(
                  rows.map((r) => r.item),
                  s,
                )
              }
            >
              Ekspor JSON ({rows.length})
            </button>
          </div>
          {isGroup(s) ? (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                action("draft");
              }}
            >
              <div className="tools">
                <div className="hint mb-2">
                  Revisi {info.revision} ·{" "}
                  {dirty
                    ? "Belum disimpan"
                    : info.draft
                      ? "Draf tersedia"
                      : "Versi terbit"}
                </div>
                <div className="actions">
                  <button className="chip dark" disabled={busy || !dirty}>
                    Simpan draf
                  </button>
                  <a
                    className="chip"
                    href={"/admin/preview?page=" + preview}
                    target="_blank"
                  >
                    Pratinjau
                  </a>
                  <button
                    className="chip"
                    type="button"
                    disabled={dirty || busy || !info.draft}
                    onClick={() => action("publish")}
                  >
                    Terbitkan
                  </button>
                  {info.draft && (
                    <button
                      className="chip"
                      type="button"
                      onClick={() => {
                        if (confirm("Buang draf ini?")) action("discard");
                      }}
                    >
                      Buang draf
                    </button>
                  )}
                </div>
                <div role="status">{note}</div>
              </div>
              {s === "media" && (
                <label>
                  Unggah gambar · maksimal 2 MB
                  <input
                    type="file"
                    accept="image/jpeg,image/webp,image/png"
                    onChange={async (e) => {
                      const file = e.target.files?.[0];
                      if (!file) return;
                      if (file.size > 2000000) {
                        show("Gambar terlalu besar.");
                        return;
                      }
                      const reader = new FileReader();
                      reader.onload = async () => {
                        try {
                          const res = await api("upload", {
                            section: s,
                            image: String(reader.result).split(",")[1],
                          });
                          edit([
                            { title: file.name, image: res.image, alt: "" },
                            ...items,
                          ]);
                          refresh((x) => x + 1);
                          show(
                            "Isi teks alternatif, simpan, lalu terbitkan. Gambar pertama tampil di penutup.",
                          );
                        } catch {
                          show("Gagal memproses gambar.");
                        }
                      };
                      reader.readAsDataURL(file);
                    }}
                  />
                </label>
              )}
              {flexible.includes(s) && (
                <button
                  type="button"
                  className="link"
                  onClick={() => {
                    search("");
                    edit([...items, structuredClone(template(s))]);
                  }}
                >
                  + Tambah entri
                </button>
              )}
              {rows.map(({ item, i }) => (
                <details
                  className="row"
                  key={generation + "-" + i}
                  open={items.length === 1}
                >
                  <summary>
                    {i + 1}. {String(item.title || labels[s])}
                  </summary>
                  {typeof item.image === "string" && (
                    <img src={item.image} width={140} alt="" />
                  )}
                  {Object.entries(item).map(([k, v]) => (
                    <Field
                      key={k}
                      name={k}
                      v={v}
                      set={(value) => {
                        const copy = items.slice();
                        copy[i] = { ...item, [k]: value };
                        edit(copy);
                      }}
                    />
                  ))}
                  {flexible.includes(s) && (
                    <div className="actions">
                      <button
                        type="button"
                        className="link"
                        onClick={() => {
                          if (
                            confirm(
                              "Keluarkan dari draf? Versi terbit saat ini disimpan di riwayat saat publikasi.",
                            )
                          ) {
                            edit(items.filter((_, j) => j !== i));
                            refresh((x) => x + 1);
                          }
                        }}
                      >
                        Arsipkan
                      </button>
                      {i > 0 && (
                        <button
                          type="button"
                          className="link"
                          onClick={() => {
                            edit([item, ...items.filter((_, j) => j !== i)]);
                            refresh((x) => x + 1);
                          }}
                        >
                          Pindahkan ke atas
                        </button>
                      )}
                    </div>
                  )}
                </details>
              ))}
              {info.revisions.length > 0 && (
                <details className="row">
                  <summary>Riwayat penerbitan</summary>
                  {info.revisions.map((r) => (
                    <button
                      key={r.id}
                      type="button"
                      className="link"
                      onClick={() => {
                        edit(r.prior);
                        refresh((x) => x + 1);
                      }}
                    >
                      Pulihkan ke editor ·{" "}
                      {new Date(r.created).toLocaleString("id-ID")}
                    </button>
                  ))}
                </details>
              )}
            </form>
          ) : (
            <>
              <p className="hint">
                Menampilkan hingga 1.000 entri terbaru. Ekspor mengikuti filter
                aktif.
              </p>
              {s === "analytics_events" && (
                <div className="paper">
                  {Array.from(
                    new Set(rows.map((r) => String(r.item.event))),
                  ).map((name) => (
                    <div key={name}>
                      {name} ·{" "}
                      {rows.filter((r) => r.item.event === name).length}
                    </div>
                  ))}
                </div>
              )}
              {rows.map(({ item }) => (
                <details className="row" key={String(item.id)}>
                  <summary>
                    {String(item.email || item.event || item.profile)} ·{" "}
                    {String(item.status)}
                  </summary>
                  <pre className="whitespace-pre-wrap break-all text-sm my-4">
                    {display(item)}
                  </pre>
                  {role !== "analyst" && (
                    <div className="actions">
                      {["baru", "diproses", "arsip"].map((status) => (
                        <button
                          key={status}
                          className="chip"
                          disabled={busy || item.status === status}
                          onClick={() =>
                            action("status", { id: String(item.id), status })
                          }
                        >
                          {status}
                        </button>
                      ))}
                    </div>
                  )}
                </details>
              ))}
            </>
          )}
          {!rows.length && <p>Belum ada entri yang cocok.</p>}
        </>
      )}
      {(!info || !isGroup(s)) && (
        <p role="status">{note || (!info ? "Memuat…" : "")}</p>
      )}
    </div>
  );
}
export default function Admin({
  role,
  local,
}: {
  role?: string;
  local: boolean;
}) {
  const [error, set] = useState(""),
    [section, select] = useState(role ? rights[role][0] : "");
  if (!role)
    return (
      <form
        className="wrap space max-w-[450px]"
        onSubmit={async (e) => {
          e.preventDefault();
          try {
            await api(
              "login",
              Object.fromEntries(new FormData(e.currentTarget)),
            );
            location.reload();
          } catch (err) {
            set((err as Error).message);
          }
        }}
      >
        <div className="label">{local ? "Mode uji lokal" : "MAXY AI OPC"}</div>
        <h1>Masuk admin.</h1>
        <label className="my-6">
          Email
          <input name="email" type="email" required autoComplete="username" />
        </label>
        <label>
          Kata sandi
          <input
            name="password"
            type="password"
            required
            autoComplete="current-password"
          />
        </label>
        <p role="alert">{error}</p>
        <button className="btn">Masuk</button>
      </form>
    );
  return (
    <section className="wrap short admin">
      <div className="inlineRow mb-8">
        <h1>Admin · {role}</h1>
        <button
          className="chip"
          onClick={async () => {
            await api("logout", {});
            location.reload();
          }}
        >
          Keluar
        </button>
      </div>
      <div className="grid gap-8 md:grid-cols-[240px_1fr]">
        <aside>
          {rights[role].map((s) => (
            <button
              key={s}
              aria-pressed={s === section}
              className="block py-2 px-4 w-full aria-pressed:bg-black aria-pressed:text-white"
              onClick={() => {
                if (
                  !document
                    .querySelector(".tools")
                    ?.textContent?.includes("Belum disimpan") ||
                  confirm("Tinggalkan perubahan yang belum disimpan?")
                )
                  select(s);
              }}
            >
              {labels[s]}
            </button>
          ))}
        </aside>
        <Editor key={section} section={section} role={role} />
      </div>
    </section>
  );
}

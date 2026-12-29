"use client";
import { ModuleCase } from "./Academy";
import { useState } from "react";
import { useDemo } from "./TeamDemo";
import { examples, rupiah } from "@/lib/examples";
import { getEstimate } from "@/lib/estimates";
import {
  Coffee,
  Wrench,
  Shirt,
  ShoppingBag,
  Monitor,
  BookOpen,
  Factory,
  PenTool,
  Armchair,
  Sprout,
  BriefcaseBusiness,
  Store,
  Search,
  SlidersHorizontal,
  Plus,
  ArrowRight,
  RotateCcw,
} from "lucide-react";
import type { Opportunity, Catalog } from "@/lib/catalog";
import { event } from "./Tracking";
export function Tabs({
  items,
  value,
  change,
}: {
  items: string[];
  value: number;
  change: (n: number) => void;
}) {
  return (
    <div className="tabs">
      {items.map((label, i) => (
        <button
          key={label}
          type="button"
          aria-pressed={i === value}
          onClick={() => change(i)}
        >
          {label}
        </button>
      ))}
    </div>
  );
}
export function Facts({ list }: { list: string[][] }) {
  return (
    <dl>
      {list.map(([title, body]) => (
        <div key={title}>
          <dt>{title}</dt>
          <dd>{body}</dd>
        </div>
      ))}
    </dl>
  );
}
function estimateFacts(title: string) {
  const r = getEstimate(title);
  return r
    ? [
        [
          "Simulasi omzet bulanan sebelum biaya",
          r.volume +
            " " +
            r.unit +
            " × " +
            rupiah(r.price) +
            " = " +
            rupiah(r.total),
        ],
        ["Estimasi modal awal", rupiah(r.capital)],
        [
          "Estimasi laba operasional per bulan",
          rupiah(r.profit) + " sebelum pajak dan upah pemilik",
        ],
      ]
    : [];
}
export function OpportunityView({ o, why }: { o: Opportunity; why?: string }) {
  const content = (
    <Facts
      list={[
        ...estimateFacts(o.title),
        ["Pelanggan", o.customer],
        ["Model pendapatan", o.model],
        ["Kebutuhan", o.device + " · " + o.needs],
        ["Bantuan AI", o.ai],
        ["Langkah pertama", o.first],
        ["Risiko", o.risk],
      ]}
    />
  );
  return (
    <article>
      <img
        width="520"
        height="520"
        className="picture"
        loading="lazy"
        alt=""
        src={o.image}
      />
      <small className="number">
        {o.industry} · {o.model}
      </small>
      <h3>{o.title}</h3>
      {why && <p>{why}</p>}
      <p>{o.body}</p>
      {why ? (
        content
      ) : (
        <details
          className="row"
          onToggle={(e) => {
            if (e.currentTarget.open) event("opportunity_viewed");
          }}
        >
          <summary>
            Lihat cara memulai <Plus />
          </summary>
          {content}
          <a className="link" href={"/registration?track=" + o.track}>
            Daftar minat <ArrowRight />
          </a>
        </details>
      )}
    </article>
  );
}
const filters = {
  industry: "Industri",
  model: "Model bisnis",
  level: "Pengalaman",
  capital: "Modal",
  device: "Perangkat",
  customer: "Pelanggan",
};
function VolumeTrial({ title }: { title: string }) {
  const base = getEstimate(title)!;
  const [raw, set] = useState(String(base.volume));
  const r = getEstimate(title, Number(raw))!;
  return (
    <div className="volumeTrial">
      <label>
        Uji penjualan per bulan
        <span>
          <input
            type="number"
            min="0"
            max="100000"
            step="1"
            value={raw}
            onChange={(e) => {
              const v = e.target.value;
              if (/^\d{0,6}$/.test(v) && Number(v) <= 100000) set(v);
            }}
            onBlur={() => {
              if (!raw) set(String(base.volume));
            }}
          />
          {base.unit}
        </span>
      </label>
      <div aria-live="polite">
        <div>
          Est. omzet<b>{rupiah(r.total)}</b>
        </div>
        <div>
          Est. {r.profit < 0 ? "rugi" : "laba"} operasional
          <b data-loss={r.profit < 0}>{rupiah(Math.abs(r.profit))}</b>
        </div>
      </div>
      <button type="button" onClick={() => set(String(base.volume))}>
        <RotateCcw size={15} />
        Atur ulang
      </button>
      <p>
        Ubah jumlah untuk menguji skenariomu. Harga dan biaya per unit tetap.
        Angka di tabel mengikuti target awal.
      </p>
    </div>
  );
}
function IdeaRow({
  o,
  featured,
}: {
  o: Opportunity;

  featured: boolean;
}) {
  const r = getEstimate(o.title);
  const { choose, inspect, connected } = useDemo();
  const demoIndex = examples.findIndex((x) => x.title === o.title);
  const commission = ["Komisi", "Afiliasi"].includes(o.model);
  const Icon = icons[o.interest] ?? Store;
  return (
    <details
      className="idea"
      onToggle={(e) => {
        if (e.currentTarget.open) event("opportunity_viewed");
      }}
    >
      <summary>
        <span className="ideaName">
          {demoIndex !== -1 ? (
            <img alt="" width="46" height="46" src={o.image} />
          ) : (
            <i data-shade={o.interest % 4}>
              <Icon size={23} />
            </i>
          )}
          <span>
            <b>{o.title}</b>
            {featured && <small>Simulasi pilihanmu</small>}
            <span>{o.body}</span>
            {r && (
              <em className="unitGoal">
                {r.volume.toLocaleString("id-ID")} {r.unit} × {rupiah(r.price)}
                {commission ? " komisi" : ""} / bulan
              </em>
            )}
          </span>
        </span>
        <span className="ideaValue ideaCapital">
          <small>Est. modal</small>
          <b>{r ? rupiah(r.capital) : "—"}</b>
        </span>
        <span className="ideaValue">
          <small>Est. omzet</small>
          <b>{r ? rupiah(r.total) : "—"}</b>
        </span>
        <span className="ideaValue ideaProfit">
          <small>Est. laba</small>
          <b>{r ? rupiah(r.profit) : "—"}</b>
        </span>
        <span className="ideaModel">
          <span>{o.model}</span>
        </span>

        <Plus size={18} />
      </summary>
      <div className="ideaMore">
        {r ? (
          <div className="ledger">
            <VolumeTrial title={o.title} />
            <strong>Asumsi target bulanan</strong>
            <p>{r.note}</p>
            <dl>
              <div>
                <dt>Modal awal</dt>
                <dd>
                  {rupiah(r.setup)} persiapan + {rupiah(r.fixed)} biaya tetap
                  bulan pertama
                  {r.batch > 0 && (
                    <>
                      {" "}
                      + {rupiah(r.batch * r.cost)} untuk {r.batch} {r.unit}{" "}
                      pertama
                    </>
                  )}
                  .
                </dd>
              </div>
              <div>
                <dt>{commission ? "Komisi" : "Omzet"} per bulan</dt>
                <dd>
                  {r.volume} {r.unit} × {rupiah(r.price)}
                  {commission ? " komisi" : ""} = {rupiah(r.total)}.
                </dd>
              </div>
              <div>
                <dt>Laba operasional per bulan</dt>
                <dd>
                  {rupiah(r.total)} − ({r.volume} × {rupiah(r.cost)} biaya
                  langsung) − {rupiah(r.fixed)} biaya tetap = {rupiah(r.profit)}
                  .
                </dd>
              </div>
            </dl>
            <p className="breakEven">
              Biaya operasional tertutup mulai{" "}
              <b>
                {r.breakEven} {r.unit} per bulan
              </b>{" "}
              pada harga ini. Untuk laba Rp7 juta, target minimumnya{" "}
              <b>
                {r.unitsForGoal.toLocaleString("id-ID")} {r.unit} per bulan
              </b>
              .
            </p>
            <strong>Acuan pasar Indonesia</strong>
            <p>
              Pembanding produk atau jasa sejenis. Harga, paket, dan wilayah
              bisa berbeda.
            </p>
            <div className="marketRefs">
              {r.links.map((link) => (
                <a
                  key={link.url}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {link.label}
                  {"\u00a0↗"}
                </a>
              ))}
            </div>
          </div>
        ) : (
          <p>Belum ada asumsi biaya untuk ide ini.</p>
        )}
        <Facts
          list={[
            ["Industri", o.industry + " · " + (o.track ? "Digital" : "Fisik")],
            ["Pelanggan", o.customer],
            ["Bantuan AI", o.ai],
            ["Langkah pertama", o.first],
            ["Kebutuhan", o.device + " · " + o.needs],
            ["Risiko", o.risk],
            ["Pengalaman", o.level],
          ]}
        />
        <div className="ideaActions">
          {connected && demoIndex !== -1 && (
            <a
              className="link"
              href="#hasil-ai"
              onClick={() => {
                choose(demoIndex);
                inspect(0);
              }}
            >
              Lihat contoh iklan <ArrowRight size={17} />
            </a>
          )}
          <a className="link" href={"/registration?track=" + o.track}>
            Daftar minat <ArrowRight size={17} />
          </a>
        </div>
      </div>
    </details>
  );
}
const icons = [
  Coffee,
  Wrench,
  Shirt,
  ShoppingBag,
  Monitor,
  BookOpen,
  Factory,
  PenTool,
  Armchair,
  Sprout,
  BriefcaseBusiness,
  Store,
];
const bands = [
  "Semua omzet",
  "Di bawah Rp10 juta",
  "Rp10 – < Rp20 juta",
  "Rp20 – < Rp50 juta",
  "Rp50 juta ke atas",
];
export function Explorer({
  data,
  initial = -1,
  compact = false,
}: {
  data: Catalog;
  initial?: number;
  compact?: boolean;
}) {
  const { example, connected } = useDemo();
  const [track, setTrack] = useState(initial),
    [search, filter] = useState<Record<string, string>>({}),
    [term, find] = useState(""),
    [band, setBand] = useState(0),
    [sort, order] = useState("default"),
    [more, expand] = useState(false),
    [limit, show] = useState(10);
  const featured = connected ? example.title : "";
  const amount = (o: Opportunity) => getEstimate(o.title)?.total ?? -1;
  function clear(t = -1) {
    setTrack(t);
    filter({});
    find("");
    setBand(0);
    order("default");
    show(10);
  }
  const byTrack = data.opportunities.filter(
    (o) => track < 0 || o.track === track,
  );
  function field(o: Opportunity, key: string) {
    if (key !== "capital") return String(o[key as keyof Opportunity]);
    const n = getEstimate(o.title)?.capital;
    if (n === undefined) return "Belum dihitung";
    return n < 2000000
      ? "Di bawah Rp2 juta"
      : n < 5000000
        ? "Rp2 – < Rp5 juta"
        : n < 10000000
          ? "Rp5 – < Rp10 juta"
          : "Rp10 juta ke atas";
  }
  function match(o: Opportunity, skip = "") {
    const value = amount(o);
    return (
      (!band ||
        (value >= [0, 0, 10, 20, 50][band] * 1e6 &&
          value < [0, 10, 20, 50, Infinity][band] * 1e6)) &&
      [o.title, o.industry, o.customer, o.body, o.model, o.ai]
        .join(" ")
        .toLowerCase()
        .includes(term.trim().toLowerCase()) &&
      Object.entries(search).every(
        ([k, v]) => !v || k === skip || field(o, k) === v,
      )
    );
  }
  const priority = [
    featured,
    ...examples.map((x) => x.title),
    "Agen tindak lanjut penjualan",
    "Studio konten restoran",
    "Sayur mingguan",
    "Video produk vertikal",
    "Agen reservasi vila",
    "Lilin aromatik label pribadi",
    "Dasbor ulasan toko",
  ];
  function rank(o: Opportunity) {
    const n = priority.indexOf(o.title);
    return n < 0 ? priority.length : n;
  }
  const rows = byTrack
    .filter((o) => match(o))
    .sort((a, b) =>
      sort === "profit"
        ? (getEstimate(b.title)?.profit ?? -Infinity) -
          (getEstimate(a.title)?.profit ?? -Infinity)
        : sort === "capital"
          ? (getEstimate(a.title)?.capital ?? Infinity) -
            (getEstimate(b.title)?.capital ?? Infinity)
          : sort === "high"
            ? amount(b) - amount(a)
            : sort === "low"
              ? amount(a) - amount(b)
              : rank(a) - rank(b),
    );
  function selectField(key: string) {
    const name = filters[key as keyof typeof filters];
    const options = new Set(
      byTrack.filter((o) => match(o, key)).map((o) => field(o, key)),
    );
    if (search[key]) options.add(search[key]);
    return (
      <select
        aria-label={name}
        key={key}
        value={search[key] || ""}
        onChange={(e) => {
          filter({ ...search, [key]: e.target.value });
          show(10);
        }}
      >
        <option value="">{name}</option>
        {[...options].sort().map((v) => (
          <option key={v}>{v}</option>
        ))}
      </select>
    );
  }
  const active =
    Object.values(search).some(Boolean) ||
    term ||
    band ||
    sort !== "default" ||
    track >= 0;
  return (
    <section className="wrap space market" id="peluang">
      <div className="label">
        Katalog peluang · {data.opportunities.length} ide usaha
      </div>
      <h2>
        Ingin laba Rp7 juta sebulan? <em>Perlu jual berapa?</em>
      </h2>
      <p>
        Pilih usaha dan ubah jumlah penjualan untuk menghitung estimasi omzet
        dan laba. Setiap contoh memakai target usaha yang sudah berjalan. Hasil
        aktual bisa berbeda.
      </p>
      <details className="method">
        <summary>Dasar estimasi dan pembanding UMK</summary>
        <p>
          Contoh awal menargetkan laba operasional di atas{" "}
          <a
            href="https://jabarprov.go.id/berita/kdm-tetapkan-umk-di-jabar-2027-kota-bekasi-terbesar-rp6-480-058-26973"
            target="_blank"
            rel="noopener noreferrer"
          >
            UMK Kota Bekasi 2027 sebesar Rp6.480.058
          </a>
          . Angka UMK hanya pembanding. Laba usaha berbeda dari gaji pribadi.
        </p>
        <p>
          Harga memakai pembanding pasar Indonesia. Volume dan biaya merupakan
          asumsi untuk mencapai target. Usaha dengan volume tinggi dapat
          memerlukan pelanggan tetap, mitra produksi, atau tambahan tenaga.
          Periksa kapasitas dan biaya di daerahmu. Jika penjualan turun, usaha
          bisa merugi.
        </p>
        <p>
          Modal awal mengasumsikan perangkat sudah tersedia. Hitungan mencakup
          persiapan satu kali, biaya tetap bulan pertama, dan biaya pesanan
          awal. Pesanan berikutnya dibiayai dari penerimaan sebelumnya. Ongkir
          yang dibayar langsung pembeli tidak dihitung.
        </p>
        <p>
          Omzet adalah harga dikali jumlah penjualan per bulan. Untuk afiliasi
          dan model komisi, hanya bagianmu yang dihitung. Laba operasional
          mengurangi omzet dengan biaya langsung dan biaya tetap bulanan seperti
          internet dan promosi. Pajak, upah pemilik, dan biaya persiapan satu
          kali belum dikurangkan.
        </p>
      </details>
      <div className="marketBar">
        <Tabs
          items={["Semua ide", "Produk fisik", "Bisnis digital"]}
          value={track + 1}
          change={(i) => {
            clear(i - 1);
            event("track_selected");
          }}
        />
        <label>
          <Search size={19} />
          <input
            type="search"
            aria-label="Cari peluang"
            placeholder="Cari ide, industri, atau pelanggan"
            value={term}
            onChange={(e) => {
              find(e.target.value);
              show(10);
            }}
          />
        </label>
      </div>
      <div className="marketFilters">
        <select
          aria-label="Urutkan"
          value={sort}
          onChange={(e) => {
            order(e.target.value);
            show(10);
          }}
        >
          <option value="default">Pilihan MAXY</option>
          <option value="capital">Modal terendah</option>
          <option value="profit">Laba tertinggi</option>
          <option value="high">Omzet tertinggi</option>
          <option value="low">Omzet terendah</option>
        </select>
        <select
          aria-label="Estimasi omzet"
          value={band}
          onChange={(e) => {
            setBand(Number(e.target.value));
            show(10);
          }}
        >
          {bands.map((b, i) => (
            <option key={b} value={i}>
              {b}
            </option>
          ))}
        </select>
        {selectField("industry")}
        {selectField("model")}
        <button aria-expanded={more} onClick={() => expand(!more)}>
          <SlidersHorizontal size={16} />
          {more ? "Tutup filter" : "Filter lain"}
          {!more &&
          Object.keys(filters)
            .slice(2)
            .some((k) => search[k])
            ? " •"
            : ""}
        </button>
        {more && Object.keys(filters).slice(2).map(selectField)}
      </div>
      <div className="marketCount" aria-live="polite">
        <span>
          {rows.length} peluang · {new Set(rows.map((o) => o.model)).size} model
          bisnis · Estimasi bulanan sebelum pajak dan upah pemilik
        </span>
        {!!active && (
          <button onClick={() => clear()}>
            <RotateCcw size={14} /> Hapus filter
          </button>
        )}
      </div>
      <div className="marketTable">
        <div className="marketHead">
          <span>Ide usaha</span>
          <span>Est. modal awal</span>
          <span>Est. omzet / bln</span>
          <span>Est. laba / bln</span>
          <span>Model bisnis</span>
        </div>
        {rows.slice(0, limit).map((o) => (
          <IdeaRow
            key={o.track + o.title + o.industry}
            o={o}
            featured={o.title === featured}
          />
        ))}
        {!rows.length && (
          <p role="status">
            Belum ada yang cocok. Hapus filter untuk melihat semua ide.
          </p>
        )}
      </div>
      <div className="marketBottom">
        {limit < rows.length && (
          <button onClick={() => show(limit + 10)}>
            Tampilkan {Math.min(10, rows.length - limit)} ide lagi{" "}
            <Plus size={16} />
          </button>
        )}
        {compact && (
          <a
            className="link"
            href={"/opportunities" + (track < 0 ? "" : "?track=" + track)}
          >
            Lihat katalog lengkap <ArrowRight size={17} />
          </a>
        )}
      </div>
    </section>
  );
}
export function Curriculum({
  data,
  track,
  focus,
}: {
  data: Catalog;
  track?: number;
  focus?: number;
}) {
  const { brand } = useDemo();
  return (
    <section id="kurikulum" className="space wrap split">
      <div className="stickyCol">
        <div className="label">Kurikulum · 8 modul</div>
        <h2>32 jam untuk mulai membangun bisnismu.</h2>
        <p>
          Ikuti satu contoh usaha dari riset pelanggan hingga evaluasi
          penjualan. Di setiap modul, lihat cuplikan materi dan coba tugasnya
          langsung.
        </p>
        {focus !== undefined && (
          <strong>Fokus belajarmu ada di modul {focus + 1}.</strong>
        )}
        <div className="workbook" aria-hidden="true" />
      </div>
      <div>
        <div className="rows">
          {data.curriculum.map((m, i) => (
            <details
              key={i}
              open={(focus ?? 0) === i}
              onToggle={(e) => {
                if (e.currentTarget.open) event("curriculum_opened");
              }}
            >
              <summary>
                <span>
                  <small className="number mb-2">
                    0{i + 1} / {m.duration}
                  </small>
                  {m.title}
                </span>
                <Plus />
              </summary>
              <ModuleCase index={i} />
              <Facts
                list={[
                  [
                    "Contoh alat",
                    [
                      brand.name + " · Project",
                      "ChatGPT · Gemini · NotebookLM",
                      "Claude · Google Sheets",
                      "Canva · Antigravity · Codex · Claude Code",
                      "ChatGPT Images · Google Flow · Veo",
                      "WhatsApp Business · ChatGPT",
                      brand.name + " · Google Sheets",
                      "Gemini · Google Sheets",
                    ][i],
                  ],
                  ["Tujuan", m.goal],
                  ["Bantuan AI", m.ai],
                  ...(track !== 1 ? [["Praktik fisik", m.physical]] : []),
                  ...(track !== 0 ? [["Praktik digital", m.digital]] : []),
                  ["Hasil", m.output],
                ]}
              />
            </details>
          ))}
        </div>
        <h3 className="mt-12">Pilihan jadwal</h3>
        {data.schedules.map((s) => (
          <div className="py-3 border-b border-neutral-200" key={s.title}>
            {s.title}
          </div>
        ))}
        <p className="hint">
          Format yang direncanakan. Jadwal kelas menunggu konfirmasi.
        </p>
      </div>
    </section>
  );
}
export function FAQ({ data }: { data: Catalog }) {
  return (
    <section className="wrap space split">
      <h2>Pertanyaan yang sering diajukan.</h2>
      <div className="rows">
        {data.faq.map((q) => (
          <details key={q.title}>
            <summary>
              {q.title}
              <Plus />
            </summary>
            <p>{q.body}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

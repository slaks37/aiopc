"use client";
import { createContext, useContext, useState, type ReactNode } from "react";
import {
  CalendarCheck,
  CalendarDays,
  FolderOpen,
  Library,
  Workflow,
  Plug,
  Check,
  FileText,
  Table2,
  ArrowRight,
  ListChecks,
  Copy,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import {
  Network,
  brands,
  divisions as agents,
  extraRows,
  explain,
  order,
} from "./Divisions";
import { examples, rupiah } from "@/lib/examples";

const Demo = createContext({
  connected: false,
  provider: 0,
  setProvider: (v: number) => {
    void v;
  },
  volume: examples[0].volume,
  caseId: 0,
  agent: 0,
  active: -1,
  auto: false,
  setAuto: (v: boolean) => {
    void v;
  },
  select: (id: number) => {
    void id;
  },
  choose: (id: number) => {
    void id;
  },
  inspect: (id: number) => {
    void id;
  },
});
export function DemoProvider({
  children,
  initial = 0,
}: {
  children: ReactNode;
  initial?: number;
}) {
  const [caseId, setCase] = useState(initial),
    [provider, setProvider] = useState(0),
    [active, select] = useState(-1),
    [auto, setAuto] = useState(true);
  function inspect(i: number) {
    setAuto(false);
    select(i);
  }

  function choose(i: number) {
    if (i !== caseId) {
      setCase(i);
      select(-1);
    }
  }
  return (
    <Demo.Provider
      value={{
        connected: true,
        provider,
        setProvider,
        caseId,
        agent: active < 0 ? 0 : active,
        active,
        auto,
        setAuto,
        select,
        choose,
        inspect,
        volume: examples[caseId].volume,
      }}
    >
      {children}
    </Demo.Provider>
  );
}
export function useDemo() {
  const context = useContext(Demo);
  return {
    ...context,
    brand: brands[context.provider],
    example: examples[context.caseId],
  };
}
function Choices() {
  const { caseId, choose } = useDemo();
  return (
    <div className="netOptions" role="group" aria-label="Contoh usaha">
      {examples.map((x, i) => (
        <button
          key={x.title}
          aria-pressed={i === caseId}
          onClick={() => choose(i)}
        >
          <img
            src={"/art/products" + x.photo + ".webp"}
            width="40"
            height="40"
            alt=""
          />
          {x.name}
        </button>
      ))}
    </div>
  );
}
export function Partner() {
  const { example, auto, setAuto, active, select, provider, setProvider } =
    useDemo();
  return (
    <section id="partner" className="net">
      <div className="wrap">
        <div className="teamHeading">
          <div className="opTitle">
            <small>Simulasi tim AI</small>
            <h2>
              Satu bisnis, <em>delapan divisi AI.</em>
            </h2>
          </div>
          <Choices />
        </div>
        <Network
          provider={provider}
          setProvider={setProvider}
          x={example}
          auto={auto}
          setAuto={setAuto}
          active={active}
          select={select}
        />
      </div>
    </section>
  );
}
function Sample() {
  const { example: x, agent } = useDemo(),
    [copy, setCopy] = useState({ text: "", status: "" });
  const message =
    "Halo, Kak! Untuk " +
    x.qty +
    " " +
    (x.unit + " " + x.item) +
    ", totalnya " +
    rupiah(x.price * x.qty) +
    ". " +
    x.note +
    " " +
    x.closer;
  const schedule = ["Rabu · 14.00", "Kamis · 10.00", "Jumat · 09.00"];
  const rows = extraRows(x, agent);
  const text =
    [
      x.headline + " " + x.tagline + " " + x.item + " · " + rupiah(x.price),
      message,
      x.tasks.map((task, i) => schedule[i] + " — " + task).join("\n"),
    ][agent] ?? rows.map(([a, b]) => a + " — " + b).join("\n");
  const copied = copy.text === text ? copy.status : "";
  return (
    <div className="deliverable" aria-live="polite">
      <div className="proof" key={agent}>
        {agent === 0 ? (
          <div className={"adArt art" + x.photo}>
            {x.photo === 6 ? (
              <div
                className="logoScene"
                role="img"
                aria-label="Contoh logo Pijar pada stiker bulat"
              >
                <div className="logoSheet">
                  <svg viewBox="0 0 120 64" aria-hidden="true">
                    {Array.from({ length: 13 }, (_, i) => (
                      <path
                        key={i}
                        stroke="currentColor"
                        strokeWidth="7"
                        strokeLinecap="round"
                        d="M60 9V37"
                        transform={`rotate(${i * 15 - 90} 60 60)`}
                      />
                    ))}
                  </svg>
                  <b>Pijar</b>
                </div>
              </div>
            ) : (
              <img src={"/art/products" + x.photo + ".webp"} alt={x.item} />
            )}
            <div>
              <small>{x.brand}</small>
              <b>{x.headline}</b>
              <p>{x.tagline}</p>
              <strong>
                {rupiah(x.price)} / {x.unit}
              </strong>
            </div>
          </div>
        ) : agent === 1 ? (
          <div className="quote">
            <div>
              <img
                src={"/art/products" + x.photo + ".webp"}
                width="52"
                height="52"
                alt=""
              />
              <b>
                {x.item}
                <span>
                  {x.qty} {x.unit} × {rupiah(x.price)}
                </span>
              </b>
            </div>
            <div>
              Total penawaran <b>{rupiah(x.qty * x.price)}</b>
            </div>
            <p>{message}</p>
          </div>
        ) : agent === 2 ? (
          <div className="schedule">
            <b>Agenda {x.brand}</b>
            {x.tasks.map((v, i) => (
              <div key={v}>
                <CalendarCheck />
                <span>
                  <small>{schedule[i]}</small>
                  {v}
                </span>
              </div>
            ))}
          </div>
        ) : (
          <div className={"examplePage sheet" + agent}>
            <small>
              {x.brand} · {x.item}
            </small>
            <h3>{agents[agent].output}</h3>
            {rows.map(([label, body]) => (
              <div key={label}>
                <b>{label}</b>
                <span>{body}</span>
              </div>
            ))}
          </div>
        )}
      </div>
      <div className="proofFoot">
        <span>
          Draf {x.brand} · {agents[agent].output}
        </span>
        <button
          onClick={async () => {
            try {
              await navigator.clipboard.writeText(text);
              setCopy({ text, status: "Tersalin" });
            } catch {
              setCopy({ text, status: "Pilih teks untuk menyalin" });
            }
          }}
        >
          {copied ? <Check size={16} /> : <Copy size={16} />}
          {copied || "Salin teks"}
        </button>
      </div>
      {copied === "Pilih teks untuk menyalin" && (
        <textarea readOnly value={text} onFocus={(e) => e.target.select()} />
      )}
    </div>
  );
}
export function Journey({ initial }: { initial?: number }) {
  const { example: x, agent, inspect, brand } = useDemo();
  const index = order.indexOf(agent);
  const Icon = agents[agent].icon;
  return (
    <>
      <section id="hasil-ai" className="resultStage">
        <div className="wrap">
          <div className="resultIntro">
            <div className="label">
              Hasil latihan · {x.brand} · {brand.name}
            </div>
            <h2>
              Pulang dengan <em>delapan hasil kerja</em> untuk usahamu.
            </h2>
            <p>
              Kamu akan belajar menyiapkan bahan jualan, mengatur pesanan, dan
              menghitung laba. Coba lihat hasil tiap divisi.
            </p>
            {initial !== undefined && <Choices />}
            <div className="outputSelector">
              <button
                aria-label="Divisi sebelumnya"
                onClick={() => inspect(order[(index + 7) % 8])}
              >
                <ChevronLeft size={18} />
              </button>
              <div>
                <Icon size={21} />
                <b>{agents[agent].name}</b> <span>{index + 1} / 8</span>
              </div>
              <button
                aria-label="Divisi berikutnya"
                onClick={() => inspect(order[(index + 1) % 8])}
              >
                <ChevronRight size={18} />
              </button>
            </div>
            <p>
              <b>{agents[agent].output}</b>
              <br />
              {explain(x, agent)}
            </p>
            {initial === undefined && (
              <a className="mapLink" href="#partner">
                Kembali ke peta divisi <ArrowRight size={15} />
              </a>
            )}
          </div>
          <Sample />
        </div>
      </section>
      <Workspace />
    </>
  );
}
const kit = [
  {
    title: "Project",
    desc: "Simpan percakapan, instruksi, dan berkas untuk satu usaha di dalam satu proyek.",
    icon: FolderOpen,
  },
  {
    title: "Knowledge Base",
    desc: "Jadikan katalog dan daftar harga acuan jawaban AI. Simpan versi terbaru di Project atau NotebookLM.",
    icon: Library,
  },
  {
    title: "Skill",
    desc: "Simpan langkah membuat penawaran agar AI bisa mengulang proses yang sama untuk tiap pesanan.",
    icon: Workflow,
  },
  {
    title: "Plugin",
    desc: "Gabungkan skill dan koneksi ke aplikasi dalam satu plugin. Untuk cek jadwal kerja, cukup beri izin baca kalender.",
    icon: Plug,
  },
];
function Workspace() {
  const { example: x } = useDemo();
  const [i, set] = useState(0);
  return (
    <section className="workspace">
      <div className="wrap">
        <div className="workCopy">
          <small>Ruang kerja AI &nbsp; / &nbsp; {x.brand}</small>
          <h2>Bagaimana AI tahu cara kerja usahamu?</h2>
          <div className="workTabs">
            {kit.map(({ icon: Icon, title, desc }, n) => (
              <button key={title} aria-pressed={i === n} onClick={() => set(n)}>
                <Icon />
                <span>
                  {title}
                  {i === n && <span>{desc}</span>}
                </span>
                <ArrowRight />
              </button>
            ))}
          </div>
        </div>
        <div
          className="workCanvas"
          style={{ backgroundImage: "url(/art/products" + x.photo + ".webp)" }}
        >
          <div className="workApp">
            <div className="workBar">
              <span />
              <span />
              <span /> <b>Simulasi MAXY</b>
            </div>
            <div className="projectHead">
              <img
                loading="lazy"
                alt={x.item}
                src={"/art/products" + x.photo + ".webp"}
                width={64}
                height={64}
              />
              <div>
                <small>Proyek &nbsp; / &nbsp; {x.brand}</small>
                <h3>{x.name}</h3>
              </div>
            </div>
            <div className="appBody" aria-live="polite">
              {i === 0 ? (
                <>
                  <strong>Instruksi proyek</strong>
                  <p>
                    {x.brief} Siapkan penawaran. Gunakan harga dari katalog.
                    Tunggu persetujuanku sebelum mengirim.
                  </p>
                  <div className="fileItem">
                    <FileText /> Katalog {x.brand}.pdf <Check />
                  </div>
                  <button className="fileItem" onClick={() => set(1)}>
                    <Table2 /> {x.file}.xlsx <ArrowRight />
                  </button>
                </>
              ) : i === 1 ? (
                <>
                  <strong>
                    <Table2 /> {x.file}.xlsx
                  </strong>
                  <table>
                    <thead>
                      <tr>
                        <th>Produk</th>
                        <th>Varian</th>
                        <th>Harga</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>{x.product}</td>
                        <td>{x.spec}</td>
                        <td>{rupiah(x.price)}</td>
                      </tr>
                    </tbody>
                  </table>
                  <p>
                    {x.qty} {x.unit} × {rupiah(x.price)} ={" "}
                    {rupiah(x.qty * x.price)}. {x.note}
                  </p>
                </>
              ) : i === 2 ? (
                <>
                  <strong>
                    <ListChecks /> Buat penawaran
                  </strong>
                  {[
                    "Cek jumlah pesanan " + x.product.toLowerCase(),
                    "Cocokkan harga dengan katalog",
                    "Tandai biaya yang belum diketahui",
                  ].map((x, k) => (
                    <div key={x} className="fileItem">
                      <b>0{k + 1}</b>
                      {x}
                      <Check />
                    </div>
                  ))}
                  <p>Draf siap diperiksa. Konfirmasi {x.checks}.</p>
                </>
              ) : (
                <>
                  <strong>
                    <CalendarDays /> Kalender kerja
                  </strong>
                  <div className="workWeek">
                    {["Sen", "Sel", "Rab", "Kam", "Jum"].map((day, k) => (
                      <span key={day}>
                        {day}
                        <b>{8 + k}</b>
                      </span>
                    ))}
                  </div>
                  <div className="fileItem">
                    <CalendarCheck /> Jumat, 09.00 · {x.tasks[2]}
                  </div>
                  <p>
                    Akses baca saja. Kamu yang mengonfirmasi jadwal ke
                    pelanggan.
                  </p>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

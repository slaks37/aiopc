"use client";
import { useEffect, useRef, useState } from "react";
import {
  ArrowDown,
  ArrowLeft,
  BarChart3,
  Boxes,
  Clapperboard,
  Headphones,
  ListTodo,
  Megaphone,
  MessagesSquare,
  Wallet,
} from "lucide-react";
import { examples, rupiah } from "@/lib/examples";

type Case = (typeof examples)[number];
export const divisions = [
  {
    name: "Marketing",
    icon: Megaphone,
    output: "Iklan produk",
    groups: [
      ["Pasar", "Pilih audiens", "Cari kebutuhan"],
      ["Kampanye", "Susun pesan", "Pilih kanal"],
      ["Evaluasi", "Uji dua judul", "Bandingkan respons"],
    ],
  },
  {
    name: "Penjualan",
    icon: MessagesSquare,
    output: "Penawaran WhatsApp",
    groups: [
      ["Prospek", "Catat kebutuhan", "Cek jumlah"],
      ["Penawaran", "Hitung subtotal", "Tulis pesan"],
      ["Tindak lanjut", "Susun pengingat", "Rekap respons"],
    ],
  },
  {
    name: "Operasional",
    icon: ListTodo,
    output: "Jadwal kerja",
    groups: [
      ["Persiapan", "Cek kapasitas", "Susun prioritas"],
      ["Pelaksanaan", "Bagi pekerjaan", "Cek tenggat"],
      ["Penyerahan", "Cek kelengkapan", "Catat status"],
    ],
  },
  {
    name: "Konten",
    icon: Clapperboard,
    output: "Naskah video",
    groups: [
      ["Konsep", "Cari sudut cerita", "Tulis pembuka"],
      ["Produksi", "Susun adegan", "Tulis narasi"],
      ["Publikasi", "Buat caption", "Atur jadwal"],
    ],
  },
  {
    name: "Layanan",
    icon: Headphones,
    output: "Balasan pelanggan",
    groups: [
      ["Pertanyaan", "Kenali topik", "Cek riwayat"],
      ["Jawaban", "Cari ketentuan", "Tulis balasan"],
      ["Penanganan", "Tandai keluhan", "Minta persetujuan"],
    ],
  },
  {
    name: "Produk",
    icon: Boxes,
    output: "Katalog produk",
    groups: [
      ["Riset", "Baca ulasan", "Bandingkan pesaing"],
      ["Katalog", "Tulis deskripsi", "Cek spesifikasi"],
      ["Penawaran", "Rancang paket", "Uji harga"],
    ],
  },
  {
    name: "Data",
    icon: BarChart3,
    output: "Target penjualan",
    groups: [
      ["Sumber", "Gabungkan data", "Hapus duplikat"],
      ["Analisis", "Hitung volume", "Cari tren"],
      ["Laporan", "Bagi target", "Tandai selisih"],
    ],
  },
  {
    name: "Keuangan",
    icon: Wallet,
    output: "Estimasi laba",
    groups: [
      ["Anggaran", "Rekap biaya", "Cek modal"],
      ["Perhitungan", "Hitung omzet", "Uji margin"],
      ["Kontrol", "Cek titik impas", "Tinjau arus kas"],
    ],
  },
];
export const order = [1, 0, 3, 4, 5, 6, 7, 2];
const count = divisions.reduce(
  (n, d) => n + d.groups.reduce((m, g) => m + g.length - 1, 0),
  0,
);
export const explain = (x: Case, id: number) =>
  [
    ...x.actions,
    `Mengubah pesan untuk ${x.buyer} menjadi tiga adegan video berdurasi 12 detik.`,
    `Menjawab pertanyaan ${x.buyer} tentang harga dan syarat pemesanan.`,
    `Merangkum spesifikasi dan harga ${x.item} dalam satu entri katalog.`,
    `Memecah target bulanan ${x.volume.toLocaleString("id-ID")} ${x.unit} menjadi target mingguan.`,
    `Menghitung laba setelah biaya langsung ${rupiah(x.cost)} per ${x.unit} dan biaya tetap bulanan.`,
  ][id];
export function extraRows(x: Case, id: number) {
  const n = Math.floor(x.volume / 4),
    extra = x.volume % 4;
  return [
    [],
    [],
    [],
    [
      ["00–03 detik", x.scenes[0] + " · “" + x.headline + "”"],
      ["03–08 detik", x.scenes[1] + " · " + x.item],
      ["08–12 detik", x.scenes[2] + " · " + x.tagline],
    ],
    [
      [
        "Pelanggan",
        "Kalau pesan " + x.qty + " " + x.unit + ", berapa totalnya?",
      ],
      [
        x.brand,
        "Halo, Kak! Totalnya " + rupiah(x.qty * x.price) + ". " + x.note,
      ],
      ["Konfirmasi", x.closer],
    ],
    [
      ["Nama produk", x.item],
      ["Harga", rupiah(x.price) + " per " + x.unit],
      ["Ketentuan", x.note],
      ["Informasi yang diperlukan", x.field],
    ],
    [
      ["Target bulanan", x.volume.toLocaleString("id-ID") + " " + x.unit],
      [
        "Pembagian 4 minggu",
        Array.from({ length: 4 }, (_, i) => n + Number(i < extra)).join(" + ") +
          " " +
          x.unit,
      ],
      ["Estimasi omzet", rupiah(x.total)],
      ["Batas impas", x.breakEven + " " + x.unit + " per bulan"],
    ],
    [
      ["Estimasi omzet", rupiah(x.total)],
      ["Biaya langsung", rupiah(x.cost * x.volume)],
      ["Biaya tetap", rupiah(x.fixed)],
      ["Estimasi laba operasional", rupiah(x.profit)],
      ["Belum termasuk", "Pajak, upah pemilik, dan persiapan awal."],
    ],
  ][id];
}

// Each branch has three forks, with two work items per fork.
const hubs = [
  [360, 105],
  [502, 141],
  [560, 240],
  [502, 339],
  [360, 375],
  [218, 339],
  [160, 240],
  [218, 141],
];
function Branch({ index }: { index: number }) {
  const [x, y] = hubs[index];
  const a = (index * Math.PI) / 4;
  const h = index % 4 === 0 ? 0.87 : index % 2 === 0 ? 1.08 : 0.86;
  function point(r: number, s: number) {
    return [
      Math.round(x + (r * Math.sin(a) + s * Math.cos(a)) * h),
      Math.round(y + (-r * Math.cos(a) + s * Math.sin(a)) * h),
    ];
  }
  return (
    <g className="channels">
      <path className="trunk" d={`M360 240 L${x} ${y}`} />
      <path className="signal" pathLength={100} d={`M360 240 L${x} ${y}`} />
      {[-1, 0, 1].map((side) => {
        const [u, v] = point(67 - Math.abs(side) * 16, side * 64);
        return (
          <g className="limb" key={side}>
            <path d={`M${x} ${y} Q${point(30, 0).join(" ")} ${u} ${v}`} />
            <path
              className="signal split"
              pathLength={100}
              d={`M${x} ${y} Q${point(30, 0).join(" ")} ${u} ${v}`}
            />
            {[-1, 1].map((t) => {
              const [b, c] = point(
                99 - 8 * side * side + 7 * t,
                side * 76 + t * 19,
              );
              const path = `M${u} ${v} L${b} ${c}`;
              return (
                <g key={t}>
                  <path d={path} />
                  <path className="signal leaf" pathLength={100} d={path} />
                  <circle cx={b} cy={c} r={t === 1 ? 3.6 : 2.5} />
                </g>
              );
            })}
            <circle cx={u} cy={v} r="4.5" className="fork" />
          </g>
        );
      })}
    </g>
  );
}
export const brands = [
  { name: "Muse", icon: "/agents/muse.webp" },
  { name: "GPT Dots", icon: "/agents/dots.svg" },
  { name: "Claude Duet", icon: "/agents/duet.svg" },
];
export function Network({
  provider,
  setProvider,
  x,
  active,
  select,
  auto,
  setAuto,
}: {
  provider: number;
  setProvider: (i: number) => void;
  x: Case;
  active: number;
  select: (v: number) => void;
  auto: boolean;
  setAuto: (v: boolean) => void;
}) {
  const root = useRef<HTMLDivElement>(null);
  const [visible, show] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => show(e.intersectionRatio >= 0.35),
      { threshold: [0, 0.35] },
    );
    obs.observe(root.current!);
    const mq = matchMedia("(prefers-reduced-motion: reduce)");
    const reduce = () => {
      if (mq.matches) setAuto(false);
    };
    reduce();
    mq.addEventListener("change", reduce);
    return () => {
      obs.disconnect();
      mq.removeEventListener("change", reduce);
    };
  }, [setAuto]);
  useEffect(() => {
    if (!auto || !visible) return;
    const timer = setInterval(() => {
      if (!document.hidden)
        select(order[(order.indexOf(active) + 1) % order.length]);
    }, 6200);
    return () => clearInterval(timer);
  }, [active, auto, visible, select, x]);
  function pick(i: number) {
    setAuto(false);
    select(i);
  }
  const current = divisions[active];
  const brand = brands[provider];
  return (
    <div className="teamFlow" ref={root}>
      <div className="mapBar">
        <button
          className="autoDemo"
          role="switch"
          aria-checked={auto}
          onClick={() => setAuto(!auto)}
        >
          <i />
          Putar otomatis
        </button>
        <div className="brandPicker" role="group" aria-label="Pilih agen AI">
          {brands.map(({ name, icon }, i) => (
            <button
              key={name}
              aria-label={name}
              aria-pressed={i === provider}
              onClick={() => setProvider(i)}
            >
              <img src={icon} width={24} height={24} alt="" />
              <span>{name}</span>
            </button>
          ))}
        </div>
        <span>
          <b>8</b> divisi · <b>{count}</b> tugas
        </span>
      </div>
      <div className="mapField" data-focus={!!current} data-visible={visible}>
        <svg viewBox="0 0 720 480" aria-hidden="true" className="connections">
          <ellipse
            cx="360"
            cy="240"
            rx="200"
            ry="135"
            stroke="#edc6a9"
            fill="none"
            strokeDasharray="2 6"
          />
          {order.map((id, index) => (
            <g key={id} data-active={id === active}>
              <Branch index={index} />
            </g>
          ))}
          <circle cx="360" cy="240" r="76" fill="white" stroke="#f2d3bd" />
          <g transform="translate(360 240)">
            <circle
              className="orbit"
              r="69"
              fill="none"
              stroke="#ff9651"
              strokeWidth="2.3"
              strokeDasharray="1 7"
              strokeLinecap="round"
            />
          </g>
        </svg>
        <button
          className="coreTap"
          aria-label="Tampilkan semua divisi"
          onClick={() => pick(-1)}
        >
          <img
            key={brand.name}
            src={brand.icon}
            alt={brand.name}
            width="70"
            height="70"
          />
          <span>{brand.name}</span>
        </button>
        {order.map((id, i) => {
          const { name, icon: Icon } = divisions[id];
          const [left, top] = hubs[i];
          return (
            <button
              className="division"
              key={id}
              style={{
                left: (left / 720) * 100 + "%",
                top: (top / 480) * 100 + "%",
              }}
              aria-pressed={active === id}
              onFocus={() => {
                if (
                  root.current?.matches(":focus-within") &&
                  document.activeElement?.matches(":focus-visible")
                )
                  setAuto(false);
              }}
              onClick={() => pick(id)}
            >
              <Icon />
              <span>{name}</span>
            </button>
          );
        })}
      </div>
      <div className="divPanel" onFocus={() => setAuto(false)}>
        {current ? (
          <div className="divisionDetail" key={active}>
            <button className="allDiv" onClick={() => pick(-1)}>
              <ArrowLeft size={15} />
              Semua divisi
            </button>
            <small>
              {brand.name} · Divisi{" "}
              {String(order.indexOf(active) + 1).padStart(2, "0")} · {x.brand}
            </small>
            <h3>
              {current.name === "Layanan" ? "Layanan pelanggan" : current.name}
            </h3>
            <p>{explain(x, active)}</p>
            {current.groups.map(([name, ...items]) => (
              <div className="workGroup" key={name}>
                <b>{name}</b>
                <div>
                  {items.map((job) => (
                    <span key={job}>{job}</span>
                  ))}
                </div>
              </div>
            ))}
            <a href="#hasil-ai" onClick={() => pick(active)}>
              Lihat {current.output.toLowerCase()} <ArrowDown size={16} />
            </a>
          </div>
        ) : (
          <div className="overview">
            <small>Arahanmu untuk {brand.name}</small>
            <h3>{x.brand}</h3>
            <p>“{x.brief}”</p>
            <div className="divIndex">
              {order.map((id) => {
                const { name, icon: Icon } = divisions[id];
                return (
                  <button key={id} onClick={() => pick(id)}>
                    <Icon size={16} />
                    {name}
                  </button>
                );
              })}
            </div>
            <p>
              <b>Kamu yang memutuskan.</b> Pilih satu divisi untuk memeriksa
              tugas dan contoh hasilnya.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

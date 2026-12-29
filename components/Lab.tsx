"use client";
import { useDemo } from "./TeamDemo";
import { rupiah } from "@/lib/examples";
export { Partner } from "./TeamDemo";
import { useState } from "react";
import {
  Blocks,
  Copy,
  ScanSearch,
  ChartColumn,
  Clapperboard,
  CodeXml,
  MessagesSquare,
  Sparkles,
} from "lucide-react";
function toolsFor(x: ReturnType<typeof useDemo>["example"], volume: number) {
  const rate = rupiah(x.price) + " per " + x.unit;
  const deal = x.qty + " " + x.unit;
  const price = rupiah(x.qty * x.price);
  const context = `${x.brand} menawarkan ${x.item} kepada ${x.buyer} seharga ${rate}.`;
  const ask = `Halo, Kak! Untuk ${deal} ${x.item}, totalnya ${price}. ${x.note} ${x.closer}`;
  const comparator = x.links[0];
  return [
    [
      "Agen AI",
      "Muse",
      "GPT Dots, Grok Bot, Claude Duet",
      "Koordinasikan delapan divisi untuk satu pesanan",
      `Kamu koordinator penjualan ${x.brand}. ${x.brief} Gunakan tarif ${rate}. ${x.note}
1. Minta Produk memeriksa spesifikasi. Marketing memilih audiens dan Konten menulis satu iklan untuk ${x.buyer}.
2. Penjualan menghitung total ${deal}, Layanan mencatat pertanyaan yang belum terjawab, dan Operasional memeriksa ${x.checks}.
3. Data membandingkan jumlah pesanan dengan target ${volume} ${x.unit} per bulan. Keuangan menghitung selisih harga dan biaya langsung ${rupiah(x.cost)} per ${x.unit}.
Kembalikan tabel tugas, penanggung jawab, dan hasil. Tandai informasi yang kurang dan tunggu persetujuanku sebelum mengirim atau memesan apa pun.`,
      "01 · 07",
      `Marketing — ${x.headline}\nSales — ${deal} × ${rupiah(x.price)} = ${price}.\nOperasional — ${x.tasks[0]}. Status menunggu konfirmasi.`,
    ],
    [
      "Riset",
      "ChatGPT",
      "Gemini, Claude",
      "Bandingkan penawaran yang setara",
      `Cari tiga penawaran aktif untuk ${x.research}. Mulai dari ${comparator.url} lalu cari dua penjual independen.
Catat penjual, URL, tanggal akses, spesifikasi, harga normal, dan syarat pembelian. Samakan satuan ke ${x.unit}. Pisahkan paket berbeda dan harga promo. Jangan menebak data yang tidak tersedia.
Bandingkan dengan tarif ${x.brand} sebesar ${rate}. Sebutkan satu hal yang perlu diuji dan satu pertanyaan netral untuk ${x.buyer}.`,
      "02",
      `Satu acuan awal — ${comparator.label}. Periksa ${x.checks} sebelum membandingkan tarif.\nPertanyaan wawancara — “${x.question}”`,
    ],
    [
      "Data",
      "Google Sheets",
      "Excel",
      "Periksa biaya dan titik impas",
      `Cari baris “${x.product}” varian “${x.spec}” di ${x.file}.xlsx dan cocokkan dengan catatan transaksi. Hapus duplikasi berdasarkan ID, pisahkan pembatalan, lalu jumlahkan unit terbayar per bulan. Laporkan berkas yang belum tersedia.
Jika data aktual belum lengkap, buat lembar Simulasi terpisah. Pakai ${volume} ${x.unit}, harga ${rate}, biaya langsung ${rupiah(x.cost)} per ${x.unit}, biaya tetap ${rupiah(x.fixed)} per bulan.
Buat rumus untuk omzet, laba operasional, dan jumlah minimum agar biaya bulanan tertutup. Bulatkan jumlah ke atas. Tandai jika harga tidak menutup biaya langsung.`,
      "03 · 07",
      `Simulasi ${x.brand} · ${volume} ${x.unit}\nOmzet ${rupiah(x.total)} − biaya langsung ${rupiah(x.cost * volume)} − biaya tetap ${rupiah(x.fixed)} = laba ${rupiah(x.profit)}. Titik impas operasional ${x.breakEven} ${x.unit} per bulan.`,
    ],
    [
      "Visual",
      "Canva",
      "ChatGPT Images",
      "Rancang iklan yang terbaca di ponsel",
      `Buat poster Instagram 1080 × 1350 piksel untuk ${x.brand}. Targetnya ${x.buyer}. Gunakan warna ${x.style}. Tempatkan fokus visual di kanan dan judul “${x.headline}” di kiri.
Tulis “${x.item} · ${rate}” dengan kontras tinggi. Akhiri dengan ajakan “${x.tagline}”. Sisakan tepi 80 piksel. Jaga teks tetap bisa diedit dan cek keterbacaan pada lebar 360 piksel. Jangan tambahkan diskon atau testimoni.`,
      "04 · 05",
      `${x.brand} · ${x.headline}\n${x.item} · ${rate}\n${x.tagline}`,
    ],
    [
      "Video",
      "Google Flow",
      "Veo",
      "Susun tiga adegan untuk Reels",
      `Buat video vertikal 9:16 berdurasi 12 detik untuk ${x.brand}. Jaga warna dan bentuk produk konsisten dengan foto acuan. Gunakan cahaya alami.
0–3 detik — ${x.scenes[0]}, ambil detail dari dekat. 3–8 detik — ${x.scenes[1]}, kamera bergerak perlahan. 8–12 detik — ${x.scenes[2]}, diamkan gambar akhir.
Pisahkan teks untuk penyuntingan. Buka dengan “${x.headline}”, tutup dengan harga ${rate} dan ajakan menghubungi ${x.brand}.`,
      "05",
      x.scenes.join(" → ") +
        ".\nTeks akhir — " +
        rate +
        " · Hubungi " +
        x.brand +
        ".",
    ],
    [
      "Aplikasi",
      "Antigravity",
      "Codex, Claude Code, Google AI Studio",
      "Buat formulir yang menghitung total otomatis",
      `Buat prototipe formulir pemesanan ${x.brand} yang nyaman pada layar 360 piksel. Tampilkan ${x.item}, ${rate}. Minta jumlah bilangan bulat positif serta ${x.field}. ${x.note}
Hitung subtotal langsung dalam rupiah. Tolak nol, pecahan, dan kolom kosong dengan pesan di dekat kolom. Tampilkan ringkasan untuk diperiksa tanpa menyimpan data atau mengirim pesanan. Uji ${deal} menghasilkan ${price} dan jumlah nol menonaktifkan tombol tinjau.`,
      "04",
      `${x.item} · ${deal} × ${rupiah(x.price)} = ${price}.\nJumlah 0 — “Masukkan minimal 1 ${x.unit}.” Tinjau dinonaktifkan.`,
    ],
    [
      "Pelanggan",
      "WhatsApp Business",
      "Email",
      "Balas pertanyaan harga dengan jelas",
      `Kamu admin ${x.brand}. ${context} Calon pembeli meminta harga ${deal}. Gunakan ketentuan ini — ${x.note}
Susun balasan WhatsApp maksimal 55 kata. Sebutkan produk, jumlah, total, dan ketentuan. Akhiri dengan satu pertanyaan untuk melengkapi ${x.field}. Jangan menjanjikan tanggal atau menambah biaya yang belum dikonfirmasi. Tampilkan draf saja.`,
      "06 · 08",
      ask,
    ],
  ];
}
const marks = [
  Sparkles,
  ScanSearch,
  ChartColumn,
  Blocks,
  Clapperboard,
  CodeXml,
  MessagesSquare,
];
export function Toolbox() {
  const [i, set] = useState(0),
    [done, copy] = useState("");
  const { example, volume, brand } = useDemo();
  const tools = toolsFor(example, volume);
  tools[0][1] = brand.name;
  tools[0][2] = ["Muse", "GPT Dots", "Claude Duet", "Grok Bot"]
    .filter((n) => n !== brand.name)
    .join(", ");
  const [, name, alt, title, prompt, mod, result] = tools[i];
  return (
    <section className="wrap space lab" id="tools">
      <div className="label">Alat praktik · {example.brand}</div>
      <h2>
        Coba instruksi untuk <em>{example.name.toLowerCase()}.</em>
      </h2>
      <p>Pilih tugas, salin instruksinya, lalu coba dengan data usahamu.</p>
      <div className="toolrow">
        {tools.map(([label], j) => {
          const Icon = marks[j];
          return (
            <button
              key={label}
              aria-pressed={i === j}
              onClick={() => {
                set(j);
                copy("");
              }}
            >
              <Icon />
              {label}
            </button>
          );
        })}
      </div>
      <div className="labwindow" aria-live="polite">
        <div>
          <small>MODUL {mod}</small>
          <h3 className="practiceName">
            {i === 0 && <img src={brand.icon} width={34} height={34} alt="" />}
            {name}
          </h3>
          <p>{title}</p>
          <span>
            <b>Alternatif</b> · {alt}
          </span>
        </div>
        <div className="labpaper">
          <small>Contoh instruksi</small>
          <p>{prompt}</p>
          <button
            className="labcopy"
            onClick={async () => {
              try {
                await navigator.clipboard.writeText(prompt);
                copy(prompt);
              } catch {
                copy("Pilih teks di atas untuk menyalin");
              }
            }}
          >
            <Copy size={16} />
            {done === prompt
              ? "Tersalin"
              : done.startsWith("Pilih")
                ? done
                : "Salin instruksi"}
          </button>
        </div>
        <div className="labResult">
          <small>Cuplikan hasil</small>
          <p>{result}</p>
        </div>
      </div>
    </section>
  );
}

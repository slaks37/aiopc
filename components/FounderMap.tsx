"use client";

import { useState } from "react";
import {
  ArrowDown,
  Handshake,
  Heart,
  MessagesSquare,
  Sparkles,
  UsersRound,
} from "lucide-react";

const support = [
  {
    name: "Mentor MAXY",
    icon: MessagesSquare,
    x: 16,
    y: 34,
    help: "Mentor mengajakmu memeriksa angka dan menguji asumsi sebelum mengubah penawaran.",
    coffee:
      "Apakah pesanan sepuluh kantong masih menguntungkan kalau kamu menanggung ongkir?",
    digital:
      "Fitur mana yang layak kamu tawarkan dalam paket berbayar pertama?",
  },
  {
    name: "AI & Teknologi",
    icon: Sparkles,
    x: 50,
    y: 13,
    help: "AI membantu membandingkan pilihan. Periksa kembali hasilnya dengan catatan usahamu.",
    coffee:
      "Gunakan simulasi biaya untuk menentukan jumlah minimum pembelian yang bisa mendapat gratis ongkir.",
    digital:
      "Minta AI mengelompokkan masukan tanpa data pribadi. Pilih satu keluhan yang akan kamu tangani dulu.",
  },
  {
    name: "Mitra bisnis",
    icon: Handshake,
    x: 84,
    y: 34,
    help: "Mitra bisa membuka akses ke pasokan, keahlian, atau calon pembeli. Kamu menyepakati batas kerja samanya.",
    coffee:
      "Bandingkan potongan harga dari pemasok dengan risiko stok menumpuk sebelum memesan lebih banyak.",
    digital:
      "Sepakati dengan komunitas bengkel berapa peserta yang bisa kamu dampingi dalam satu demo.",
  },
  {
    name: "Pelanggan",
    icon: UsersRound,
    x: 79,
    y: 83,
    help: "Pelanggan memberi tahu apa yang mereka butuhkan. Pesanan dan pemakaian nyata membantu menguji jawaban itu.",
    coffee:
      "Tanyakan apakah kantor lebih memilih jadwal kirim tetap atau bebas memesan kapan saja. Uji paket yang paling diminati.",
    digital:
      "Amati cara pengguna mengecek stok. Tentukan apakah peringatan stok menipis perlu dibuat lebih mudah ditemukan.",
  },
  {
    name: "Keluarga",
    icon: Heart,
    x: 21,
    y: 83,
    help: "Dukungan keluarga bisa dimulai dari kesepakatan tentang waktu, ruang kerja, dan batas modal.",
    coffee:
      "Tentukan hari pengemasan dan jumlah pesanan yang bisa kamu terima tanpa mengganggu kegiatan keluarga.",
    digital:
      "Tetapkan jam bantuan untuk pengguna dan sampaikan sejak awal agar waktu bersama keluarga tetap terjaga.",
  },
];

export function FounderMap({ digital }: { digital: boolean }) {
  const [selected, setSelected] = useState(0);
  const role = support[selected];
  return (
    <div className="founderSupport">
      <div
        className="founderMap"
        role="group"
        aria-label="Pilih sumber dukungan untuk founder"
      >
        <svg
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          {support.map(({ name, x, y }, i) => (
            <g key={name} data-selected={selected === i}>
              <line x1={x} y1={y} x2="50" y2="52" />
              {selected === i && (
                <line
                  className="supportPulse"
                  pathLength="100"
                  x1={x}
                  y1={y}
                  x2="50"
                  y2="52"
                />
              )}
            </g>
          ))}
        </svg>
        <div className="founderPortrait">
          <img
            src="/art/person-sm.webp"
            width="320"
            height="320"
            alt=""
            loading="lazy"
          />
          <b>Kamu · Founder</b>
        </div>
        {support.map(({ name, icon: Icon, x, y }, i) => (
          <button
            key={name}
            style={{ left: x + "%", top: y + "%" }}
            aria-pressed={selected === i}
            onClick={() => setSelected(i)}
          >
            <Icon aria-hidden="true" />
            {name}
          </button>
        ))}
      </div>
      <div className="roleBrief">
        <small>Pilih peran di peta</small>
        <div aria-live="polite" aria-atomic="true">
          <h3>{role.name}</h3>
          <p>{role.help}</p>
          <b>Keputusanmu · {digital ? "Aplikasi bengkel" : "Kopi kantor"}</b>
          <p>{digital ? role.digital : role.coffee}</p>
        </div>
        <a className="ideaJump" href="#sesi-mentor">
          Lihat contoh sesi mentoring <ArrowDown size={17} />
        </a>
      </div>
    </div>
  );
}

export function FounderProfiles() {
  return (
    <details className="founderProfiles">
      <summary>Siapa yang bisa terbantu dengan mentoring ini?</summary>
      <dl>
        {[
          [
            "Profesional yang beralih karier",
            "Ubah pengalaman kerja menjadi paket konsultasi pertama.",
          ],
          [
            "Anak muda dengan modal terbatas",
            "Uji minat pembeli dengan prapesan sebelum membeli stok.",
          ],
          [
            "Pemilik usaha keluarga",
            "Cari sumber pendapatan baru dari produk yang sudah ada.",
          ],
          [
            "Spesialis, kreator, dan pekerja lepas",
            "Tentukan harga jasa, batas revisi, dan ruang lingkup proyek.",
          ],
          [
            "Orang yang membutuhkan jam kerja fleksibel",
            "Sesuaikan target penjualan dan waktu layanan dengan rutinitas harian.",
          ],
        ].map(([name, example]) => (
          <div key={name}>
            <dt>{name}</dt>
            <dd>{example}</dd>
          </div>
        ))}
      </dl>
    </details>
  );
}

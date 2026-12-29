"use client";

import { useState } from "react";
import { ArrowDown } from "lucide-react";

const support = [
  {
    name: "Mentor MAXY",
    icon: "mentor",
    x: 16,
    y: 34,
    help: "Mentor berbagi pengalaman, menguji asumsi harga dan biaya, serta membantu mengenali peluang kerja sama di industri.",
    coffee:
      "Apakah pesanan sepuluh kantong masih menguntungkan kalau kamu menanggung ongkir?",
    digital:
      "Fitur mana yang layak kamu tawarkan dalam paket berbayar pertama?",
  },
  {
    name: "AI & Teknologi",
    icon: "technology",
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
    icon: "partner",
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
    icon: "customer",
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
    icon: "family",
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
            src="/mentoring/founder.png"
            width="320"
            height="320"
            alt=""
            loading="lazy"
          />
          <b>Kamu · Founder</b>
        </div>
        {support.map(({ name, icon, x, y }, i) => (
          <button
            key={name}
            style={{ left: x + "%", top: y + "%" }}
            aria-pressed={selected === i}
            onClick={() => setSelected(i)}
          >
            <img src={`/mentoring/${icon}.png`} alt="" />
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

const stages = [
  {
    when: "Selama 32 jam pelatihan",
    who: "Trainer MAXY",
    icon: "trainer",
    task: "Susun penawaran pertama",
    body: "Trainer mendampingimu saat praktik dengan usaha sendiri. Kalian menentukan calon pembeli, menghitung biaya, lalu berlatih menyampaikan harga.",
    coffee:
      "Bagaimana kamu menawarkan empat kantong kopi untuk rapat Jumat agar pembeli tahu harga, ongkir, dan waktu kirim?",
    app: "Bagaimana kamu mendemonstrasikan fitur pengingat stok dalam dua menit kepada pemilik bengkel?",
    link: "#sesi-mentor",
    action: "Coba simulasi mentoring",
  },
  {
    when: "90 hari pertama",
    who: "Mentor praktisi industri",
    icon: "industry",
    task: "Uji respons pasar",
    body: "Bawa catatan penjualan ke klinik bisnis. Praktisi membantumu menilai respons pelanggan, membahas negosiasi, dan memeriksa margin. Mitra industri juga bisa mengusulkan mentor.",
    coffee:
      "Jika pembeli meminta gratis ongkir, berapa jumlah pesanan minimum agar biaya pengiriman tetap tertutup?",
    app: "Lima bengkel mencoba aplikasi, tetapi belum ada yang membayar. Apa yang perlu kamu tanyakan sebelum mengubah harga?",
    link: "#inkubasi",
    action: "Jelajahi rencana 90 hari",
  },
  {
    when: "Setelah program",
    who: "Founder alumni",
    icon: "alumni",
    task: "Bangun jaringan usaha",
    body: "Alumni berbagi pengalaman mencari pelanggan dan membantu mengenalkanmu kepada calon mitra yang sesuai. Kamu juga bisa berbagi pengalaman dengan angkatan berikutnya.",
    coffee:
      "Sebelum meminta alumni mengenalkanmu ke pengelola kantor lain, bukti ketepatan pengiriman apa yang bisa kamu tunjukkan?",
    app: "Apa yang perlu kamu siapkan agar alumni bisa memperkenalkan aplikasimu ke komunitas bengkel?",
    link: "#peta-dukungan",
    action: "Kenali jaringan pendukungmu",
  },
];

export function MentorJourney({
  digital,
  setDigital,
}: {
  digital: boolean;
  setDigital: (v: boolean) => void;
}) {
  const [index, choose] = useState(0);
  const stage = stages[index];
  return (
    <div className="mentorJourney">
      <div
        className="mentorStages"
        role="group"
        aria-label="Tahap pendampingan"
      >
        {stages.map(({ when, who, icon }, i) => (
          <button
            key={when}
            aria-pressed={index === i}
            onClick={() => choose(i)}
          >
            <span>
              <img src={`/mentoring/${icon}.png`} alt="" width="30" height="30" />
            </span>
            <div>
              <small>{when}</small>
              <strong>{who}</strong>
            </div>
          </button>
        ))}
      </div>
      <div className="mentorExercise">
        <div aria-live="polite">
          <h3>{stage.task}</h3>
          <p>{stage.body}</p>
        </div>
        <div
          className="caseSwitch"
          role="group"
          aria-label="Usaha untuk latihan mentoring"
        >
          {["Kopi kantor", "Aplikasi bengkel"].map((name, i) => (
            <button
              key={name}
              aria-pressed={digital === Boolean(i)}
              onClick={() => setDigital(Boolean(i))}
            >
              {name}
            </button>
          ))}
        </div>
        <blockquote aria-live="polite">
          “{digital ? stage.app : stage.coffee}”
        </blockquote>
        <a className="ideaJump" href={stage.link}>
          {stage.action} <ArrowDown size={16} />
        </a>
      </div>
    </div>
  );
}

export function FounderProfiles() {
  return (
    <section className="founderProfiles">
      <h3>Apa yang bisa kamu bahas dengan mentor?</h3>
      <dl>
        {[
          [
            "professional.jpeg",
            "Profesional yang beralih karier",
            "Ubah pengalaman kerja menjadi paket konsultasi pertama.",
          ],
          [
            "founder.png",
            "Gen Z dengan keterampilan digital dan modal terbatas",
            "Tentukan harga yang menutup biaya dan uji minat pembeli lewat prapesan.",
          ],
          [
            "discussion.jpeg",
            "Pemilik usaha keluarga",
            "Uji satu produk baru atau coba kanal penjualan lain untuk menambah penghasilan keluarga.",
          ],
          [
            "specialist.jpeg",
            "Spesialis, kreator, dan pekerja lepas",
            "Tentukan harga jasa, batas revisi, dan ruang lingkup proyek.",
          ],
          [
            "desk.png",
            "Orang yang membutuhkan jam kerja fleksibel",
            "Sesuaikan target penjualan dan waktu layanan dengan rutinitas harian.",
          ],
        ].map(([image, name, example]) => (
          <div key={name}>
            <dt>
              <img src={`/mentoring/${image}`} alt="" loading="lazy" width="64" height="64" />
              {name}
            </dt>
            <dd>{example}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

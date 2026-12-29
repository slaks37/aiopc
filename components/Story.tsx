"use client";
export { Journey } from "./TeamDemo";
import { useState, useEffect } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { roles, type Catalog } from "@/lib/catalog";
import { ScrollObjects } from "./ScrollObjects";
import { FounderMap, FounderProfiles, MentorJourney } from "./FounderMap";
import { DeskStage } from "./DeskStage";
import { Facts } from "./Explore";
import { event } from "./Tracking";
export function MotionStory() {
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let cleanup = () => {},
      disposed = false;
    Promise.all([import("gsap"), import("gsap/ScrollTrigger")]).then(
      ([{ gsap }, { ScrollTrigger }]) => {
        if (disposed) return;
        gsap.registerPlugin(ScrollTrigger);
        const ctx = gsap.context(() => {
          gsap.utils.toArray<HTMLElement>(".storyDesk").forEach((el) =>
            gsap.from(el.querySelectorAll(".scrap,.ticket"), {
              scale: 0.75,
              opacity: 0,
              y: 42,
              stagger: 0.25,
              scrollTrigger: {
                trigger: el,
                start: "top 85%",
                end: "center 55%",
                scrub: 0.5,
              },
            }),
          );
          gsap.utils.toArray<HTMLElement>(".trackgrid").forEach((el) => {
            if (innerWidth > 760)
              gsap.from(el.querySelectorAll("img"), {
                xPercent: (i) => (i ? -14 : 14),
                rotateY: (i) => (i ? 12 : -12),
                scale: 0.92,
                scrollTrigger: {
                  trigger: el,
                  start: "top 95%",
                  end: "top 32%",
                  scrub: 0.6,
                },
              });
          });
          gsap.utils.toArray<HTMLElement>(".town").forEach((el) =>
            gsap.to(el.querySelector(".delivery"), {
              left: "69%",
              top: "57%",
              rotate: 11,
              scrollTrigger: {
                trigger: el,
                start: "top 80%",
                end: "bottom 48%",
                scrub: 0.5,
              },
            }),
          );
        });
        cleanup = () => ctx.revert();
      },
    );
    return () => {
      disposed = true;
      cleanup();
    };
  }, []);
  return <ScrollObjects />;
}
export function Pic({
  src,
  alt = "",
  style = "",
}: {
  src: string;
  alt?: string;
  style?: string;
}) {
  return (
    <img
      width="560"
      height="560"
      src={"/art/" + src + ".webp"}
      alt={alt}
      loading="lazy"
      className={"picture " + style}
    />
  );
}
export function Start({ data }: { data: Catalog }) {
  const profiles = [
    [
      "Sedang mencari pekerjaan",
      "Ingin mulai menciptakan sumber penghasilan sendiri.",
    ],
    [
      "Mahasiswa atau fresh graduate",
      "Ingin membangun pengalaman dan bisnis pertamaku.",
    ],
    [
      "Karyawan atau profesional",
      "Ingin mengembangkan sumber penghasilan tambahan.",
    ],
    [
      "Sudah memiliki bisnis",
      "Ingin meningkatkan penjualan dan kapasitas bisnisku dengan AI.",
    ],
    [
      "Memiliki ide bisnis",
      "Ingin mengubah ide menjadi produk yang bisa dijual.",
    ],
    [
      "Belum memiliki produk",
      "Ingin menemukan produk dan peluang bisnis yang tepat.",
    ],
  ];
  const [i, set] = useState(0),
    s = data.sections[0];
  return (
    <section className="wrap space pair">
      <div>
        <h2>{s.title}</h2>
        <p className="lead">{s.body}</p>
        <div className="relative max-w-[440px]">
          <Pic
            src={"people" + [0, 1, 3, 2, 1, 0][i]}
            style="torn"
            alt="Ilustrasi pengusaha Indonesia di tempat kerja"
          />
          <div className="absolute -right-3 bottom-9 bg-[#ff5a1f] px-6 py-2 -rotate-6 font-extrabold">
            Titik awal 0{i + 1}
          </div>
        </div>
      </div>
      <div>
        <div className="rows">
          {profiles.map(([title, body], n) => (
            <a
              key={n}
              href={"/assessment?start=" + n}
              onFocus={() => set(n)}
              onPointerEnter={() => set(n)}
            >
              <div>
                <strong>{title}</strong>
                <small>{body}</small>
              </div>
              <ArrowRight />
            </a>
          ))}
        </div>
        <a className="link" href="/assessment">
          Belum yakin? Mulai tes potensi <ArrowRight />
        </a>
      </div>
    </section>
  );
}
export function Workforce({ data }: { data: Catalog }) {
  const [i, set] = useState(0),
    r = roles[i],
    s = data.sections[1];
  return (
    <>
      <section className="warm">
        <div className="wrap space pair">
          <div className="storyDesk">
            <Pic src="people1" alt="Founder bekerja di meja sederhana" />
            <img
              width="560"
              height="560"
              alt=""
              loading="lazy"
              className="scrap"
              src="/art/products2.webp"
            />
            <img
              width="560"
              height="560"
              alt=""
              loading="lazy"
              className="scrap"
              src="/art/products7.webp"
            />
            <div className="ticket">
              <b>Pesanan kopi</b>
              <br />✓ Cek stok
              <br />✓ Hubungi pembeli
              <br />✓ Kirim nota
            </div>
          </div>
          <div>
            <h2>{s.title}</h2>
            <p className="lead">{s.body}</p>
            <h3>
              Kamu memimpin bisnisnya. AI membantu menjalankan pekerjaannya.
            </h3>
          </div>
        </div>
      </section>
      <section className="wrap space">
        <div className="pair">
          <h2>Bagaimana jika kamu punya tim yang memahami bisnismu?</h2>
          <p className="lead">
            Pelajari cara mendelegasikan pekerjaan kepada AI dan mengendalikan
            berbagai fungsi bisnis dari satu tempat. Tujuh peran ini
            menggambarkan pekerjaan yang bisa dibantu alat dan instruksi AI yang
            dapat digunakan kembali.
          </p>
        </div>
        <div className="pair mt-14">
          <div className="rows steps">
            {roles.map(([name], n) => (
              <button key={name} onClick={() => set(n)} aria-pressed={n === i}>
                <span>0{n + 1}</span>AI {name}
              </button>
            ))}
          </div>
          <div className="warm p-4 md:p-9">
            <article key={i} className="paper" aria-live="polite">
              <img
                width="560"
                height="560"
                className="float-right ml-3 w-1/4 rotate-3"
                src={
                  "/art/" +
                  [
                    "people0",
                    "products2",
                    "products2",
                    "people1",
                    "people3",
                    "people2",
                    "products6",
                  ][i] +
                  ".webp"
                }
                alt=""
                loading="lazy"
              />
              <div className="label">Contoh · Kedai kopi</div>
              <h3>{r[1]}</h3>
              <Facts
                list={[
                  ["Bahan dari founder", r[2]],
                  ["Tugas AI", r[3]],
                  ["Hasil kerja", r[4]],
                  ["Keputusan founder", r[5]],
                ]}
              />
            </article>
          </div>
        </div>
      </section>
    </>
  );
}
export function Tracks({ data }: { data: Catalog }) {
  return (
    <section className="wrap space border-t border-neutral-200" id="jalur">
      <div className="center">
        <h2>Dua jalur. Satu tujuan.</h2>
        <h3 className="mt-4">Bangun bisnismu sendiri.</h3>
        <p>
          Pilih cara membangun bisnis yang paling sesuai dengan kemampuan,
          minat, dan sumber daya yang kamu miliki.
        </p>
      </div>
      <DeskStage />
      <div className="trackgrid">
        {data.tracks.map((t, i) => (
          <article key={i}>
            <div className="trackArt">
              <Pic src={"desks" + i} alt={t.title} />
            </div>
            <div className="label">Jalur {i ? "B" : "A"}</div>
            <h3>{t.title}</h3>
            <p>{t.body}</p>
            <p className="hint">{t.options}</p>
            <strong>{t.model}</strong>
            <div className="flow">{t.flow}</div>
            <a
              className={"btn " + (i ? "dark" : "")}
              href={t.href}
              onClick={() => event("track_selected")}
            >
              {t.cta}
              <ArrowRight />
            </a>
          </article>
        ))}
      </div>
      <div className="center">
        <a className="btn outline" href="/assessment">
          Belum tahu jalur yang cocok? Tes Potensimu
        </a>
      </div>
    </section>
  );
}
export function Invite() {
  return (
    <section className="warm">
      <div className="wrap space center">
        <h2>Bisnis apa yang cocok untukmu?</h2>
        <p className="lead">
          Setiap orang punya kemampuan, pengalaman, dan sumber daya yang
          berbeda. Temukan peluang bisnis yang sesuai dengan kondisimu sekarang.
        </p>
        <a className="btn" href="/assessment">
          Mulai Tes Potensi Gratis <ArrowRight />
        </a>
        <p className="hint">
          Sekitar 3–5 menit. Tidak perlu memiliki bisnis sebelumnya.
        </p>
      </div>
    </section>
  );
}
export function Industry({ data }: { data: Catalog }) {
  return (
    <section className="wrap space pair">
      <div>
        <div className="label">Jaringan industri</div>
        <h2>
          Kamu membangun bisnismu sendiri. Tapi kamu tidak harus memulainya
          sendirian.
        </h2>
        <p>
          MAXY mengembangkan ekosistem yang menghubungkan individu dengan
          pendidikan, teknologi, produk, supplier, manufacturer, mentor, dan
          peluang industri.
        </p>
        {data.partners.map((item) => (
          <p key={item.title}>
            <b>{item.title}</b> {item.body}
          </p>
        ))}
        <a className="link" href="/opportunities">
          Jelajahi Peluang Bisnis <ArrowRight />
        </a>
        <a className="link" href="/partnership">
          Menjadi Mitra Industri <ArrowUpRight />
        </a>
      </div>
      <div className="town relative">
        <Pic
          src="desks2"
          alt="Miniatur pabrik, pusat distribusi dan toko pelanggan"
        />
        <img
          width="560"
          height="560"
          className="delivery absolute top-[22%] left-[10%] w-[42%]"
          src="/art/parcel.webp"
          loading="lazy"
          alt=""
        />
        <p className="hint">
          Contoh alur kerja. Pemasok mengirim produk ke penjual, lalu kurir
          mengantar pesanan. Mitra teknologi membantu toko mencatat penjualan
          lewat aplikasi.
        </p>
      </div>
    </section>
  );
}
const incubation = [
  [
    "1–7",
    "Siapkan penawaran",
    "Kirim katalog kopi 250 g ke pengelola pantry kantor. Cantumkan harga per kantong, batas pemesanan, dan jadwal kirim.",
    "Siapkan demo pencatat stok untuk bengkel. Tunjukkan bagaimana pemilik bisa melihat suku cadang yang hampir habis.",
    "Satu penawaran yang bisa langsung dicoba calon pembeli.",
  ],
  [
    "8–14",
    "Uji kebutuhan pembeli",
    "Tanyakan kepada lima pengelola kantor kapan mereka membeli kopi, berapa banyak, dan siapa yang menyetujui pesanan.",
    "Amati cara lima pemilik bengkel mengecek persediaan. Catat bagian yang paling sering menyebabkan salah pesan.",
    "Lima catatan wawancara dan satu masalah yang paling sering muncul.",
  ],
  [
    "15–30",
    "Tawarkan uji coba berbayar",
    "Tawarkan paket empat kantong untuk rapat Jumat. Pastikan pembeli menyetujui jumlah, ongkir, dan tanggal pengiriman.",
    "Tawarkan pemakaian satu bulan untuk satu cabang. Sepakati fitur yang bisa dipakai, biaya, dan bantuan yang tersedia.",
    "Catatan penawaran dan bukti pembayaran jika pelanggan setuju. Jika belum, catat alasannya.",
  ],
  [
    "31–45",
    "Periksa biaya dan harga",
    "Kurangi harga jual dengan biaya kopi, kemasan, dan pengiriman yang kamu tanggung. Bandingkan margin pesanan satuan dan paket.",
    "Hitung biaya server dan waktu bantuan per bengkel. Bandingkan dengan biaya langganan yang bersedia dibayar pelanggan.",
    "Perhitungan margin dan satu perubahan harga atau biaya untuk diuji.",
  ],
  [
    "46–60",
    "Cari tahu alasan pelanggan kembali",
    "Hubungi pembeli menjelang stok habis. Tanyakan apakah mereka mau memesan ulang atau mengubah jumlahnya.",
    "Cek fitur yang benar-benar digunakan. Tanyakan manfaat yang membuat pelanggan ingin memperpanjang langganan.",
    "Jumlah pesanan ulang atau perpanjangan dan alasan pelanggan berhenti.",
  ],
  [
    "61–75",
    "Coba kanal penjualan baru",
    "Bandingkan penawaran langsung ke kantor dengan kerja sama pemasok konsumsi rapat.",
    "Minta komunitas bengkel menjadwalkan demo singkat. Bandingkan responsnya dengan kunjungan langsung.",
    "Perbandingan jumlah calon pembeli, transaksi, dan biaya tiap kanal.",
  ],
  [
    "76–90",
    "Putuskan langkah berikutnya",
    "Tinjau margin, pesanan ulang, dan ketepatan pengiriman sebelum menambah stok atau menawarkan paket baru.",
    "Tinjau pelanggan aktif, pendapatan berulang, dan beban dukungan sebelum menambah fitur.",
    "Paparan hasil uji pasar dan keputusan untuk melanjutkan, memperbaiki, mengubah arah, atau berhenti.",
  ],
];

const coaching = [
  {
    issue:
      "Dapat pesanan 10 kantong kopi, tapi pembeli minta gratis ongkir. Masih untung?",
    question:
      "Dari harga Rp65.000 per kantong, berapa yang tersisa setelah biaya produk dan pengiriman?",
    action:
      "Jika biaya per kantong Rp55.000 dan ongkir Rp40.000, pesanan ini menyisakan Rp60.000 sebelum biaya tetap. Coba bandingkan dengan opsi ongkir ditanggung pembeli.",
    proof: "Bawa kedua versi penawaran beserta respons pembeli.",
    step: 3,
  },
  {
    issue:
      "Lima bengkel sudah mencoba aplikasi stok saya. Kenapa belum ada yang berlangganan?",
    question:
      "Saat stok menipis, fitur mana yang benar-benar dipakai pemilik bengkel untuk memutuskan kapan harus memesan?",
    action:
      "Tinjau catatan penggunaan bersama mentor. Minta AI merangkum masukan tanpa identitas pelanggan, lalu cek kembali rangkumannya. Tawarkan satu bulan berbayar untuk fitur yang paling sering dipakai.",
    proof:
      "Bawa jawaban tiap bengkel, termasuk alasan mereka menunda atau menolak.",
    step: 2,
  },
];
const sessions = [
  [
    "Setiap minggu",
    "Klinik bisnis kelompok",
    "Bahas kendala produk dan cara mencari pembeli bersama mentor dan sesama peserta.",
  ],
  [
    "Setiap dua minggu",
    "Evaluasi bersama mentor",
    "Tinjau penawaran, penjualan, biaya, dan cara kamu memakai AI. Pilih satu perubahan untuk diuji.",
  ],
  [
    "Setiap bulan",
    "Sesi praktisi industri",
    "Tanyakan cara memilih pemasok, menentukan harga, atau menjangkau pembeli di industrimu.",
  ],
  [
    "Hari ke-90",
    "Presentasi usaha",
    "Tunjukkan hasil uji pasar dan jelaskan keputusanmu untuk melanjutkan, mengubah, atau menghentikan usaha.",
  ],
];

function Incubation() {
  const [digital, setDigital] = useState(false);
  const [step, setStep] = useState(0);
  const [days, title, coffee, app, evidence] = incubation[step];
  const sample = coaching[Number(digital)];
  return (
    <>
      <section
        id="mentoring"
        className="mentorSpace"
        aria-labelledby="mentor-title"
      >
        <div className="label">Mentoring MAXY · Rancangan program</div>
        <h2 id="mentor-title">
          Bangun bisnis sendiri.
          <br />
          <em>Tanpa harus berjalan sendiri.</em>
        </h2>
        <p>
          Pilih tahap untuk melihat siapa yang mendampingimu, dari latihan
          pertama di kelas sampai membangun jaringan bersama alumni.
        </p>
        <MentorJourney digital={digital} setDigital={setDigital} />
        <h3 id="peta-dukungan">Siapa yang mendukung usahamu?</h3>
        <p>
          Sebagai founder, kamu memegang keputusan akhir. Pilih satu peran untuk
          melihat bagaimana mentor MAXY, teknologi, mitra, pelanggan, dan
          keluarga bisa membantumu.
        </p>
        <FounderMap digital={digital} />
        <div className="mentorLab" id="sesi-mentor">
          <div className="mentorStory">
            <img
              className="picture"
              src="/mentoring/discussion.jpeg"
              alt="Dua orang meninjau produk bersama"
              loading="lazy"
            />
            <div>
              <small>Contoh pertanyaan peserta</small>
              <blockquote>“{sample.issue}”</blockquote>
            </div>
          </div>
          <div className="mentorReview">
            <strong>Simulasi sesi mentoring</strong>
            <div
              className="caseSwitch"
              role="group"
              aria-label="Contoh sesi mentoring"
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
            <div aria-live="polite">
              <small>Pertanyaan mentor</small>
              <h3>{sample.question}</h3>
              <p>{sample.action}</p>
              <p>
                <b>Sesi berikutnya</b> · {sample.proof}
              </p>
            </div>
            <a
              className="ideaJump"
              href="#inkubasi"
              onClick={() => setStep(sample.step)}
            >
              Lihat latihan hari {incubation[sample.step][0]}{" "}
              <ArrowRight size={17} />
            </a>
          </div>
        </div>
        <div className="mentorRhythm">
          {sessions.map(([when, name, body]) => (
            <div key={when}>
              <small>{when}</small>
              <h4>{name}</h4>
              <p>{body}</p>
            </div>
          ))}
        </div>
        <FounderProfiles />
        <p className="mentorNotice">
          Contoh kasus ini untuk latihan. Jadwal, mentor, dan format
          pendampingan belum ditetapkan.
        </p>
      </section>
      <section id="inkubasi" className="incubation">
        <h3>Rencana inkubasi 90 hari</h3>
        <p>
          Pilih contoh usaha dan lihat apa yang bisa kamu uji setelah kelas.
          Jadwal dan bentuk pendampingan masih dalam perencanaan.
        </p>
        <div className="caseSwitch" role="group" aria-label="Contoh usaha">
          {["Kopi kantor", "Aplikasi bengkel"].map((label, i) => (
            <button
              key={label}
              aria-pressed={digital === Boolean(i)}
              onClick={() => setDigital(Boolean(i))}
            >
              {label}
            </button>
          ))}
        </div>
        <div className="casePlan">
          <div role="group" aria-label="Tahap inkubasi">
            {incubation.map(([range, label], i) => (
              <button
                key={range}
                onClick={() => setStep(i)}
                aria-pressed={step === i}
              >
                <small>Hari {range}</small>
                {label}
              </button>
            ))}
          </div>
          <article aria-live="polite" className={digital ? "purple" : "warm"}>
            <Pic src={digital ? "products6" : "products2"} />
            <small>
              Hari {days} · {digital ? "Aplikasi bengkel" : "Kopi kantor"}
            </small>
            <h4>{title}</h4>
            <p>{digital ? app : coffee}</p>
            <strong>Hasil yang kamu catat</strong>
            <p>{evidence}</p>
            <a href={digital ? "/digital-business" : "/physical-commerce"}>
              Lihat jalur {digital ? "bisnis digital" : "produk fisik"}{" "}
              <ArrowRight size={17} />
            </a>
          </article>
        </div>
      </section>
    </>
  );
}

export function Growth({ data }: { data: Catalog }) {
  const [i, set] = useState(0);
  const levels = [
    ["Explorer", "Menemukan potensi dan peluang bisnis."],
    ["Builder", "Memiliki produk dan model bisnis."],
    ["Launcher", "Meluncurkan produk ke pasar."],
    ["Seller", "Mendapatkan transaksi pertama."],
    ["Operator", "Memiliki sistem bisnis dan transaksi berulang."],
    ["Growth Founder", "Mengembangkan pasar dan kapasitas bisnis."],
    ["Job Creator", "Menciptakan kesempatan kerja bagi orang lain."],
  ];
  return (
    <>
      <section className="warm">
        <div className="wrap space lab">
          <div className="label">Ekosistem MAXY · Rancangan program</div>
          <h2>Dari kelas ke pasar.</h2>
          <div className="ecos">
            {[
              "Akademi|Latih satu ide bisnis selama delapan modul.",
              "Teknologi|Susun ruang kerja dan keterampilan AI.",
              "Produk industri|Pelajari katalog dan syarat pemasok.",
              "Peluang usaha|Cari masalah yang bisa kamu selesaikan.",
              "Inkubasi|Rancang pengujian pasar selama 90 hari.",
              "Komunitas|Temukan sesama founder untuk berkolaborasi.",
            ].map((v, i) => (
              <div key={v}>
                <small>0{i + 1}</small>
                <h3>{v.split("|")[0]}</h3>
                <p>{v.split("|")[1]}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="wrap space">
        <h2 className="max-w-[18ch]">
          Perjalananmu berlanjut setelah kelas selesai.
        </h2>
        <div className="catalog mt-12 milestones">
          {["Learn", "Earn", "Grow"].map((name, n) => (
            <article key={name}>
              <Pic
                src={["desks3", "desks0", "desks2"][n]}
                style="object-contain"
              />
              <h3>{name}</h3>
              <p>
                {
                  [
                    "Bangun kemampuan AI dan entrepreneurship melalui 32 jam pelatihan praktik.",
                    "Uji produk, temukan pelanggan, dan mulai menjalankan aktivitas penjualan.",
                    "Kembangkan bisnismu melalui mentoring, evaluasi, komunitas, dan jaringan industri.",
                  ][n]
                }
              </p>
            </article>
          ))}
        </div>
        <Incubation />
      </section>
      <section className="warm">
        <div className="wrap space pair">
          <div>
            <h2>Mulai dari nol. Bertumbuh berdasarkan pencapaian.</h2>
            <div className="steps rows mt-9">
              {levels.map(([title], n) => (
                <button
                  key={title}
                  aria-pressed={i === n}
                  onClick={() => set(n)}
                >
                  <span>0{n + 1}</span>
                  {title}
                </button>
              ))}
            </div>
          </div>
          <div className="center" aria-live="polite">
            <DeskStage level={i} />
            <h3 className="mt-5">{levels[i][0]}</h3>
            <p>{levels[i][1]}</p>
          </div>
        </div>
      </section>
    </>
  );
}
export function Join({ data }: { data: Catalog }) {
  const s = data.sections[2];
  return (
    <>
      <section className="wrap space pair">
        <Pic
          src="people2"
          style="torn"
          alt="Dua pengusaha menyiapkan produk bersama"
        />
        <div>
          <h2>{s.title}</h2>
          <p>{s.body}</p>
          <strong>
            Create Your Own Job.
            <br />
            Grow Your Own Business.
            <br />
            Create Opportunities for Others.
          </strong>
        </div>
      </section>
      <section className="warm">
        <div className="wrap space split">
          <h2>Temukan cara terbaik untuk memulai.</h2>
          <div className="rows">
            {[
              [
                "Program individu",
                "Untuk individu yang ingin membangun atau mengembangkan bisnis.",
                "Lihat Program",
                "/program",
              ],
              [
                "Program beasiswa",
                data.scholarships[0]?.body ||
                  "Tanyakan ketersediaan dukungan pembiayaan.",
                "Cek Ketersediaan",
                "/registration?kind=beasiswa",
              ],
              [
                "Program institusi",
                "Untuk pemerintah, universitas, perusahaan, CSR, dan yayasan.",
                "Diskusikan Program",
                "/partnership?kind=institusi",
              ],
              [
                "Kemitraan industri",
                "Untuk produsen, pemasok, dan pemilik produk yang ingin memperluas pasar.",
                "Menjadi Mitra",
                "/partnership",
              ],
            ].map(([t, b, a, h]) => (
              <a href={h} key={t}>
                <div>
                  <strong>{t}</strong>
                  <small>{b}</small>
                  <span className="link">
                    {a} <ArrowRight />
                  </span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
export function Closing({ data }: { data: Catalog }) {
  const m = data.media[0];
  return (
    <section className="orange">
      <div className="wrap pair space">
        <div>
          <h2>Your Future Company Starts with You.</h2>
          <p className="lead">
            Kamu tidak harus memiliki semua kemampuan, produk, atau sumber daya
            hari ini. Mulailah dengan menemukan peluang yang sesuai dengan
            potensimu.
          </p>
          <div className="actions mb-6">
            <a className="btn dark" href="/assessment">
              Temukan Potensi Bisnismu <ArrowRight />
            </a>
            <a className="btn outline" href="/registration">
              Daftar Minat
            </a>
          </div>
          <strong>One Person. Powered by AI. Connected to Industry.</strong>
        </div>
        <div className="relative">
          <img
            width="560"
            height="560"
            loading="lazy"
            className="picture crop"
            src={m.image}
            alt={m.alt}
          />
          <img
            width="560"
            height="560"
            loading="lazy"
            className="absolute inset-0 w-full endKey"
            src="/art/key.webp"
            alt=""
          />
        </div>
      </div>
    </section>
  );
}

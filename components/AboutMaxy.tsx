import { ArrowDown } from "lucide-react";

const solutions = [
  ["education", "AI Education", "Di MAXY Academy, kamu belajar memakai AI lewat proyek nyata."],
  ["agent", "Agentic AI", "Agen AI membantu menjalankan tugas seperti merangkum pesanan."],
  ["infrastructure", "AI Infrastructure", "Infrastruktur menyediakan data dan daya komputasi untuk menjalankan AI."],
];

const reach = [
  ["/about/campus.jpeg", "450+", "Universitas mitra"],
  ["/about/industry.png", "100+", "Perusahaan mitra"],
  ["/mentoring/discussion.jpeg", "5.000+", "Talenta terlatih"],
];

const recognition = [
  ["verified", "Intel", "MAXY Academy adalah mitra resmi Intel Skills for Innovation (SFI)."],
  ["star", "HolonIQ by QS", "MAXY Academy masuk daftar Southeast Asia EdTech 50 pada 2025 dan 2026."],
  ["shield", "Komdigi", "Komdigi menunjuk MAXY Academy untuk meluncurkan dan menyelenggarakan AI Talent Factory serta Korea-ASEAN Digital Academy."],
];

export function AboutMaxy() {
  return (
    <section id="tentang-maxy" aria-labelledby="maxy-title" className="wrap maxyIntro">
      <div className="maxyIntroGrid">
        <div>
          <div className="label">Tentang MAXY AI · Full-stack AI company</div>
          <h2 id="maxy-title">Cara kerja berubah. <em>Belajarnya juga.</em></h2>
          <p>
            Saat AI menangani tugas rutin, kamu perlu tahu cara memakainya,
            beradaptasi dengan cepat, dan menciptakan sesuatu yang orang butuhkan.
          </p>
          <h3>Tiga lini MAXY AI</h3>
          <dl className="maxySolutions">
            {solutions.map(([icon, name, description]) => (
              <div key={name}>
                <dt>
                  <img src={`/about/${icon}.png`} width="32" height="32" alt="" loading="lazy" />
                  {name}
                </dt>
                <dd>{description}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="maxyCollage" aria-hidden="true">
          <img className="maxySignature" src="/academy.png" alt="" loading="lazy" />
          <img className="maxyArrow" src="/about/arrow.png" alt="" loading="lazy" />
          <img className="maxyPeople" src="/mentoring/founder.png" alt="" loading="lazy" />
        </div>
      </div>

      <h3 className="maxyNetwork">Jaringan MAXY Academy</h3>
      <dl className="maxyReach">
        {reach.map(([image, value, label]) => (
          <div key={label}>
            <dt><img src={image} alt="" loading="lazy" />{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
      <div className="maxyPartners">
        {recognition.map(([icon, name, description]) => (
          <div key={name}>
            <h4><img src={`/about/${icon}.png`} alt="" width="32" height="32" loading="lazy" />{name}</h4>
            <p>{description}</p>
          </div>
        ))}
      </div>

      <div className="maxyTbn">
        <div>
          <div className="label">MAXY Academy × TBN Indonesia</div>
          <h3>Belajar AI untuk membuka lapangan kerja.</h3>
          <p>
            MAXY Academy mengajarkan cara memakai AI untuk bekerja dan berbisnis. TBN Indonesia
            membantu kami menjangkau lebih banyak orang yang ingin membangun
            usaha dari masalah di sekitar mereka.
          </p>
          <div className="maxyStickers" aria-hidden="true">
            <img src="/about/parcel.png" alt="" loading="lazy" />
            <img src="/about/code.png" alt="" loading="lazy" />
          </div>
        </div>
        <div>
          <h4>Jalur AI OPC untuk Gen Z</h4>
          <p>
            Kamu bisa mengikuti 32 jam pelatihan praktik sambil kuliah atau bekerja.
            Misalnya, bantu kedai di dekat kampus membuat katalog digital,
            tawarkan jasamu, lalu uji apakah pemiliknya mau membayar.
          </p>
          <ul>
            {[
              ["learning", "Belajar dengan arahan mentor"],
              ["certificate", "Sertifikasi yang diakui"],
              ["community", "Komunitas yang saling mendukung"],
            ].map(([icon, text]) => (
              <li key={text}>
                <img src={`/about/${icon}.png`} alt="" width="28" height="28" loading="lazy" />
                {text}
              </li>
            ))}
          </ul>
          <p>Program ini tidak menjanjikan hasil instan.</p>
          <a href="#mentoring" className="ideaJump">Lihat cara kerja mentoring <ArrowDown size={18} /></a>
        </div>
      </div>
    </section>
  );
}

import { Plus } from "lucide-react";

export function AboutMaxy() {
  return (
    <section id="tentang-maxy" aria-labelledby="maxy-title" className="wrap maxyIntro">
      <div className="maxyIntroGrid">
        <div>
          <div className="label">Tentang MAXY</div>
          <h2 id="maxy-title">Kenalan dengan <em>MAXY Academy.</em></h2>
          <p>
            AI kini bisa menangani banyak tugas rutin. Di MAXY Academy, kamu
            belajar memakai AI untuk menemukan kebutuhan pelanggan, menguji ide,
            dan membuka peluang kerja atau usaha.
          </p>
          <p>
            MAXY AI adalah perusahaan AI <i>full-stack</i> dengan tiga lini
            solusi. MAXY Academy berfokus pada pendidikan, sementara dua lini
            lainnya mengembangkan agen dan infrastruktur AI.
          </p>
        </div>
        <div className="maxyCollage" aria-hidden="true">
          <img className="maxySignature" src="/academy.png" alt="" loading="lazy" />
          <img className="maxyArrow" src="/about/arrow.png" alt="" loading="lazy" />
          <img className="maxyPeople" src="/about/talents.png" alt="" loading="lazy" />
          <img className="maxyCode" src="/about/code.png" alt="" loading="lazy" />
        </div>
      </div>
      <dl className="maxyReach" aria-label="Jangkauan MAXY">
        {[
          ["5.000+", "Talenta terlatih"],
          ["450+", "Universitas mitra"],
          ["100+", "Perusahaan mitra"],
        ].map(([value, label]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
      <details className="maxyPartners">
        <summary>Mitra dan pengakuan MAXY Academy <Plus size={23} /></summary>
        <div>
          <p>
            <strong>Intel dan HolonIQ by QS</strong>
            MAXY Academy adalah mitra resmi Intel Skills for Innovation (SFI)
            dan masuk daftar Southeast Asia EdTech 50 dari HolonIQ by QS pada
            2025 dan 2026.
          </p>
          <p>
            <strong>Komdigi</strong>
            Kementerian Komunikasi dan Digital menunjuk MAXY Academy untuk
            meluncurkan dan menyelenggarakan AI Talent Factory serta
            Korea-ASEAN Digital Academy.
          </p>
          <p>
            <strong>TBN Indonesia</strong>
            Bersama TBN Indonesia, kami memperluas akses belajar agar lebih
            banyak orang bisa memecahkan masalah di sekitarnya dan menciptakan
            lapangan kerja.
          </p>
        </div>
      </details>
      <p className="maxyPath">
        Untuk Gen Z, MAXY Academy menawarkan pelatihan singkat, sertifikasi
        yang diakui, dan dukungan komunitas. Kami tidak menjanjikan hasil
        instan. Di AI OPC, kamu menguji penawaran dan membahas respons
        calon pembeli bersama mentor.
      </p>
    </section>
  );
}

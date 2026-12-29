import { AboutMaxy } from "./AboutMaxy";
import { DemoProvider } from "./TeamDemo";
import { Partner, Toolbox } from "./Lab";
import { DeskStage } from "./DeskStage";
import { Hero, Strip } from "./Hero";
import {
  Start,
  Workforce,
  Tracks,
  Invite,
  Industry,
  Journey,
  Growth,
  Join,
  Closing,
  MotionStory,
  Pic,
} from "./Story";
import { Explorer, Curriculum, FAQ } from "./Explore";
import { Form, Success } from "./Form";
import { Assessment } from "./Assessment";
import type { Catalog } from "@/lib/catalog";
import { isLocal } from "@/lib/db";
import { ArrowRight } from "lucide-react";
export function Site({
  slug,
  data: d,
  params = {},
}: {
  slug: string;
  data: Catalog;
  params?: Record<string, string>;
}) {
  const t = slug === "digital-business" ? 1 : 0,
    track = d.tracks[t];
  if (!slug)
    return (
      <DemoProvider>
        <Hero data={d.hero[0]} count={d.opportunities.length} />
        <Strip />
        <a className="labstrip" href="/#tools">
          Muse　 /　 ChatGPT　 /　 Gemini　 /　 Canva　 /　 Google Flow　 /　
          Antigravity　 ↗
        </a>
        <MotionStory />
        <Start data={d} />
        <Partner />
        <Journey />
        <Tracks data={d} />
        <Toolbox />
        <Industry data={d} />
        <Explorer data={d} compact />
        <Invite />
        <Curriculum data={d} />
        <AboutMaxy />
        <Growth data={d} />
        <Join data={d} />
        <FAQ data={d} />
        <Closing data={d} />
      </DemoProvider>
    );
  if (slug === "program")
    return (
      <DemoProvider>
        <section className="wrap space pair">
          <div>
            <div className="label">
              AI-Native Entrepreneurship & Business Accelerator
            </div>
            <h1>Build Your Own Company with AI.</h1>
            <p className="lead">
              Belajar bisnis dengan AI dari awal. Kamu bisa mulai tanpa
              karyawan, produk, pengalaman coding, atau usaha yang sudah
              berjalan.
            </p>
            <p>
              Selama 32 jam, kamu berlatih mewawancarai calon pelanggan,
              menyiapkan produk, menguji penawaran, dan mengelola pesanan
              bersama komunitas founder. Bekal praktik mencakup templat riset,
              katalog, dan panduan kerja dengan AI.
            </p>
            <a className="btn" href="/registration">
              Daftar Minat <ArrowRight />
            </a>
          </div>
          <Pic
            src="people0"
            style="crop"
            alt="Pendiri usaha menyiapkan pesanan"
          />
        </section>
        <Strip />
        <a className="labstrip" href="/#tools">
          Muse　 /　 ChatGPT　 /　 Gemini　 /　 Canva　 /　 Google Flow　 /　
          Antigravity　 ↗
        </a>
        <Partner />
        <Journey />
        <Tracks data={d} />
        <Toolbox />
        <Curriculum data={d} />
        <AboutMaxy />
        <Growth data={d} />
        <Closing data={d} />
        <MotionStory />
      </DemoProvider>
    );
  if (slug.endsWith("commerce") || slug.endsWith("business"))
    return (
      <DemoProvider initial={t ? 2 : 0}>
        <section className={t ? "purple" : "warm"}>
          <div className="wrap pair short">
            <div>
              <div className="label">Jalur {t ? "B" : "A"}</div>
              <h1>{track.title}</h1>
              <p className="lead">{track.body}</p>
              <strong>{track.model}</strong>
              <p>{track.options}</p>
              <a className="btn" href={"/registration?track=" + t}>
                Daftar minat <ArrowRight />
              </a>
            </div>
            <DeskStage track={t} />
            <MotionStory />
          </div>
        </section>
        <Journey initial={t} />
        <Toolbox />
        <Explorer data={d} initial={t} compact />
        <Curriculum data={d} track={t} />
        <Invite />
      </DemoProvider>
    );
  if (slug === "opportunities")
    return (
      <>
        <h1 className="wrap pt-14">Peluang bisnis dengan AI.</h1>
        <Explorer
          data={d}
          initial={params.track === "1" ? 1 : params.track === "0" ? 0 : -1}
        />
        <Invite />
      </>
    );
  if (slug === "faq")
    return (
      <>
        <h1 className="wrap pt-14">FAQ</h1>
        <FAQ data={d} />
        <Invite />
      </>
    );
  if (slug === "registration/success") return <Success />;
  if (slug === "registration" || slug === "partnership") {
    const partner = slug === "partnership";
    return (
      <>
        <Form
          data={d}
          partner={partner}
          local={isLocal()}
          initial={Number(params.track)}
          kind={
            partner
              ? params.kind === "institusi"
                ? "institusi"
                : "industri"
              : params.kind === "beasiswa"
                ? "beasiswa"
                : params.kind === "konsultasi"
                  ? "konsultasi"
                  : "minat"
          }
        />
        {partner && <Industry data={d} />}
      </>
    );
  }
  if (slug.startsWith("assessment"))
    return <Assessment data={d} result={slug.includes("/")} />;
  return (
    <section className="wrap narrow space">
      {slug === "privacy" ? (
        <>
          <h1>Privasi dan pilihanmu.</h1>
          <p>
            Jawaban tes dan laporan tersimpan sementara di tab ini. Kamu bisa
            memulai ulang tes untuk menghapus jawaban sebelumnya. Hasil awal
            tersedia tanpa data kontak.
          </p>
          <h3>Ketika kamu mengisi formulir</h3>
          <p>
            MAXY menggunakan nama, kontak, kota, status, pilihan program,
            tujuan, dan sumber informasi untuk menanggapi permintaanmu. Data
            organisasi dipakai untuk diskusi kemitraan. Promosi memerlukan
            persetujuan terpisah.
          </p>
          <p>
            Jika kamu menyertakan hasil, sistem memeriksa jawaban di server dan
            menyimpan ID, versi aturan, profil, serta jalur. Jawaban mentah,
            termasuk modal, tidak disimpan di database.
          </p>
          <h3>Akses dan kendali</h3>
          <p>
            Data disimpan di PostgreSQL dan dibatasi sesuai peran tim. Data
            dipertahankan selama diperlukan untuk menindaklanjuti permintaan.
            Untuk meminta akses, koreksi, penghapusan, atau menarik persetujuan,
            hubungi{" "}
            <a className="underline" href="https://wa.me/628113955599">
              MAXY Academy
            </a>
            . Salinan laporan yang diunduh berada di perangkatmu.
          </p>
          <p>
            Jika diaktifkan dan diizinkan, analitik mencatat jenis interaksi,
            halaman, dan kode kampanye. Pilihan disimpan di peramban. Jawaban
            dan kontak tidak dimasukkan ke peristiwa analitik.
          </p>
        </>
      ) : (
        <>
          <h1>Ketentuan program.</h1>
          <p>
            MAXY AI OPC adalah program pembelajaran kewirausahaan. Pendaftaran
            minat belum mengikat peserta, menjamin beasiswa, atau memesan kursi.
            Jadwal, biaya, fasilitas, dan rencana inkubasi 90 hari menunggu
            pengumuman resmi.
          </p>
          <h3>Latihan dan peluang</h3>
          <p>
            Rekomendasi tes merupakan panduan eksplorasi. Contoh produk dan
            kasus tidak menyatakan ketersediaan stok, hak distribusi, atau
            kesepakatan komersial. Periksa hak penggunaan materi, ketentuan
            pemasok, dan keakuratan keluaran AI sebelum digunakan.
          </p>
          <p>
            Tidak ada jaminan penghasilan, pekerjaan, pelanggan, atau
            keberhasilan usaha. Hasil dipengaruhi permintaan pasar, kualitas
            produk, strategi, dan pelaksanaan peserta.
          </p>
        </>
      )}
      <a className="link" href="/faq">
        Baca FAQ <ArrowRight />
      </a>
    </section>
  );
}

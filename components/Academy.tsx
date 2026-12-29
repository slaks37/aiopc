"use client";
import { useRef } from "react";
import { useDemo } from "./TeamDemo";
import { rupiah } from "@/lib/examples";
import { Maximize2, X } from "lucide-react";
const lessons = [
  "Ringkasan kerja harian",
  "Pola dalam ulasan pelanggan",
  "Simulasi penjualan dan biaya",
  "Halaman pemesanan",
  "Konten sesuai identitas merek",
  "Riset calon pelanggan",
  "Administrasi usaha",
  "Presentasi hasil riset",
];
export function Source({
  index,
  result = false,
}: {
  index: number;
  result?: boolean;
}) {
  const title = lessons[index];
  const dialog = useRef<HTMLDialogElement>(null);
  const image =
    "/academy/" + (result ? "result-" : "module-") + (index + 1) + ".jpg";
  const alt = "Cuplikan materi AI OPC — " + title;
  const excerpt = (
    <span className={result ? "lessonResult" : index === 6 ? "lessonArticle" : "lessonExcerpt"}>
      <img src={image} alt={alt} loading="lazy"
        width={result ? 960 : 1536}
        height={result ? 540 : [702, 660, 618, 660, 618, 618, 683, 744][index]} />
    </span>
  );
  return (
    <figure className="sourceShot">
      <button
        className="shotZoom"
        aria-haspopup="dialog"
        onClick={() => dialog.current?.showModal()}
        aria-label={"Perbesar " + alt}
      >
        {excerpt}
        <Maximize2 size={17} />
      </button>
      <figcaption>
        <span>Cuplikan materi AI OPC</span>
      </figcaption>
      <dialog
        ref={dialog}
        aria-label={alt}
        onClick={(e) => {
          if (e.target === dialog.current) dialog.current.close();
        }}
      >
        <div>
          <button
            aria-label="Tutup cuplikan"
            onClick={() => dialog.current?.close()}
          >
            <X />
          </button>
          <b>{alt}</b>
          <span className="swipeHint">
            Geser untuk membaca seluruh cuplikan
          </span>
          <div className="zoomFrame">
            {excerpt}
          </div>
        </div>
      </dialog>
    </figure>
  );
}
export function ModuleCase({ index }: { index: number }) {
  const { example: x, volume, brand } = useDemo();
  const text = [
    "Buat proyek " +
      x.brand +
      ". Masukkan katalog dan minta " +
      brand.name +
      " memeriksa " +
      x.checks +
      ".",
    "Tanyakan kepada " +
      x.buyer +
      ", “" +
      x.question +
      "” Bandingkan tiga jawaban dan catat kebutuhan yang sama.",
    "Uji asumsi " +
      volume +
      " " +
      x.unit +
      " × " +
      rupiah(x.price) +
      " = " +
      rupiah(volume * x.price) +
      ". Catat semua biaya untuk melihat berapa yang tersisa.",
    "Buat halaman pemesanan untuk " +
      x.item.toLowerCase() +
      ". Uji apakah pembeli mudah menemukan harga dan cara memesan.",
    "Uji dua judul promosi. Mulai dengan “" +
      x.headline +
      "” Catat berapa orang yang meminta rincian harga.",
    "Susun penawaran untuk " +
      x.qty +
      " " +
      x.unit +
      ". " +
      x.note +
      " Akhiri dengan pertanyaan “" +
      x.closer +
      "”",
    x.tasks.join(". ") + ". Tandai tahap yang masih menunggu persetujuan.",
    "Bandingkan pesanan yang masuk dengan target " +
      volume +
      " " +
      x.unit +
      ". Pilih satu hal yang akan diubah di penawaran berikutnya.",
  ][index];
  return (
    <div className="moduleCase">
      <Source index={index} />
      <strong>Latihan MAXY · {x.brand}</strong>
      <p>{text}</p>
    </div>
  );
}

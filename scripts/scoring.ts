import { writeFileSync } from "node:fs";
import { seed } from "../lib/catalog";
const r = seed.rules[0];
const readiness: Record<number, Array<number | null>> = {
  5: r.product,
  7: r.ai,
  8: r.equipment,
  9: r.time,
  10: r.capital,
  11: r.market,
  12: r.sales,
};
const notes = [
  "Konteks profil. Pemilik bisnis dengan tujuan pengembangan menggunakan profil Business Optimizer. Tidak ada pengurangan nilai untuk pencari kerja.",
  "Tujuan yang ditampilkan di laporan dan pembeda untuk pemilik bisnis.",
  "Kekuatan dan minat belajar. Mengajar dan minat pendidikan dapat menghasilkan Knowledge Entrepreneur.",
  "Minat bisnis. Membedakan Brand Creator, Problem Solver, dan jalur umum.",
  "Kesiapan produk. Akses pemasok dapat menghasilkan Distribution Connector.",
  "Preferensi industri dan prioritas contoh peluang.",
  "Kesiapan AI. Pemula mendapat prioritas pengenalan alat dan contoh tingkat pemula.",
  "Ketersediaan perangkat. Ponsel atau kebutuhan alat tambahan mengutamakan contoh yang dapat diuji lewat ponsel.",
  "Ketersediaan waktu. Dua pilihan pertama memicu saran sesi 15 menit.",
  "Kesiapan modal. Dua opsi pertama dan pilihan untuk tidak menjawab memicu saran uji tanpa stok. Nilai kosong dikeluarkan dari rata-rata sumber daya.",
  "Akses pasar. Jaringan perusahaan dapat menghasilkan Distribution Connector.",
  "Pendekatan penjualan dan kesiapan komersial.",
  "Kebutuhan dukungan. Satu saran per hambatan sesuai urutan di lib/score.ts. Hambatan modal mengutamakan contoh tanpa stok.",
  "Target 90 hari memandu evaluasi hari ketujuh.",
];
let doc = "# Aturan rekomendasi awal · versi " + r.version + "\n\n";
doc +=
  "Indeks kecocokan adalah panduan eksplorasi. Angka per opsi merupakan asumsi desain yang perlu dikalibrasi tim program. Tidak ada inferensi penghasilan atau prediksi kesuksesan.\n\n";
doc +=
  "Kolom fisik dan digital hanya terisi untuk enam pertanyaan berbobot. Nilai fisik per pertanyaan adalah rata-rata pilihan, dikalikan bobot, lalu seluruh kontribusi dijumlahkan, dibagi 100, dan dibulatkan. Digital sama dengan 100 dikurangi indeks fisik. Selisih maksimal 10 poin menampilkan kedua jalur. Pilihan generik bernilai netral bila dipakai dalam indeks. Semua pertanyaan perlu diisi, dengan opsi menolak nominal modal.\n\n";
doc +=
  "Kesiapan komersial adalah rata-rata akses pasar, kesiapan produk, dan kesiapan penjualan. Sumber daya memakai rata-rata perangkat dan modal yang tersedia. Foundation berlaku di bawah 25, Starter mulai 25, Emerging mulai 50, Growing mulai 75. Pilihan waktu, peralatan, hambatan, modal dan pengalaman AI hanya memengaruhi dukungan atau contoh berikutnya. Tidak satu pun mengurangi nilai jalur.\n\n";
doc +=
  "Urutan profil dimulai dari Business Optimizer, lalu Emerging Founder bila berimbang. Jalur digital memilih Knowledge Entrepreneur, Problem Solver, atau Digital Builder. Jalur fisik memilih Brand Creator, Distribution Connector, atau Commerce Builder. Tiga contoh diprioritaskan berdasarkan industri, kebutuhan uji tanpa stok, perangkat, tahap belajar dan profil. Hasil berimbang mencakup kedua jalur. Fokus modul bergantung pada AI, pasar, produk, dan kondisi awal.\n\n";
doc +=
  "Sumber implementasi ada di lib/base.json, lib/catalog.ts dan lib/score.ts. Saat aturan terbit lewat admin, versi naik. Tabel ini mendokumentasikan seed. Ekspor aturan aktif setelah mengubahnya. Jangan mengubah urutan pilihan tanpa menyelaraskan aturan dan cabang profil.\n\n";
for (const [idx, q] of seed.questions.entries()) {
  const n = idx + 1,
    j = r.questions.indexOf(n);
  doc +=
    "## " +
    n +
    ". " +
    q.title +
    "\n\n" +
    notes[idx] +
    " Bobot jalur " +
    (r.weights[j] || 0) +
    "%.\n\n| Jawaban | Fisik | Digital | Kesiapan |\n|---|---:|---:|---:|\n";
  q.options.forEach((o, i) => {
    const value = r.physical[j]?.[i];
    doc +=
      "| " +
      o +
      " | " +
      (value ?? "—") +
      " | " +
      (value === undefined ? "—" : 100 - value) +
      " | " +
      (readiness[n]?.[i] ?? "—") +
      " |\n";
  });
  doc += "\n";
}
writeFileSync("SCORING.md", doc);

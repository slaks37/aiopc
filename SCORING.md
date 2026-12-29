# Aturan rekomendasi awal · versi 1

Indeks kecocokan adalah panduan eksplorasi. Angka per opsi merupakan asumsi desain yang perlu dikalibrasi tim program. Tidak ada inferensi penghasilan atau prediksi kesuksesan.

Kolom fisik dan digital hanya terisi untuk enam pertanyaan berbobot. Nilai fisik per pertanyaan adalah rata-rata pilihan, dikalikan bobot, lalu seluruh kontribusi dijumlahkan, dibagi 100, dan dibulatkan. Digital sama dengan 100 dikurangi indeks fisik. Selisih maksimal 10 poin menampilkan kedua jalur. Pilihan generik bernilai netral bila dipakai dalam indeks. Semua pertanyaan perlu diisi, dengan opsi menolak nominal modal.

Kesiapan komersial adalah rata-rata akses pasar, kesiapan produk, dan kesiapan penjualan. Sumber daya memakai rata-rata perangkat dan modal yang tersedia. Foundation berlaku di bawah 25, Starter mulai 25, Emerging mulai 50, Growing mulai 75. Pilihan waktu, peralatan, hambatan, modal dan pengalaman AI hanya memengaruhi dukungan atau contoh berikutnya. Tidak satu pun mengurangi nilai jalur.

Urutan profil dimulai dari Business Optimizer, lalu Emerging Founder bila berimbang. Jalur digital memilih Knowledge Entrepreneur, Problem Solver, atau Digital Builder. Jalur fisik memilih Brand Creator, Distribution Connector, atau Commerce Builder. Tiga contoh diprioritaskan berdasarkan industri, kebutuhan uji tanpa stok, perangkat, tahap belajar dan profil. Hasil berimbang mencakup kedua jalur. Fokus modul bergantung pada AI, pasar, produk, dan kondisi awal.

Sumber implementasi ada di lib/base.json, lib/catalog.ts dan lib/score.ts. Saat aturan terbit lewat admin, versi naik. Tabel ini mendokumentasikan seed. Ekspor aturan aktif setelah mengubahnya. Jangan mengubah urutan pilihan tanpa menyelaraskan aturan dan cabang profil.

## 1. Apa kondisimu saat ini?

Konteks profil. Pemilik bisnis dengan tujuan pengembangan menggunakan profil Business Optimizer. Tidak ada pengurangan nilai untuk pencari kerja. Bobot jalur 0%.

| Jawaban | Fisik | Digital | Kesiapan |
|---|---:|---:|---:|
| Sedang mencari pekerjaan | — | — | — |
| Mahasiswa | — | — | — |
| Fresh graduate | — | — | — |
| Karyawan atau profesional | — | — | — |
| Freelancer | — | — | — |
| Sudah memiliki bisnis | — | — | — |
| Sedang mempersiapkan bisnis | — | — | — |
| Lainnya | — | — | — |

## 2. Apa tujuan utamamu saat ini?

Tujuan yang ditampilkan di laporan dan pembeda untuk pemilik bisnis. Bobot jalur 0%.

| Jawaban | Fisik | Digital | Kesiapan |
|---|---:|---:|---:|
| Mendapatkan penghasilan pertama | — | — | — |
| Mendapatkan penghasilan tambahan | — | — | — |
| Membangun perusahaan sendiri | — | — | — |
| Mengembangkan bisnis yang sudah ada | — | — | — |
| Mengubah keahlian menjadi produk | — | — | — |
| Menemukan peluang karier baru | — | — | — |

## 3. Kemampuan apa yang paling menggambarkan dirimu?

Kekuatan dan minat belajar. Mengajar dan minat pendidikan dapat menghasilkan Knowledge Entrepreneur. Bobot jalur 20%.

| Jawaban | Fisik | Digital | Kesiapan |
|---|---:|---:|---:|
| Berkomunikasi dan menjual | 85 | 15 | — |
| Membuat konten dan desain | 45 | 55 | — |
| Teknologi dan komputer | 5 | 95 | — |
| Analisis dan problem solving | 20 | 80 | — |
| Mengelola aktivitas operasional | 65 | 35 | — |
| Mengajar dan menjelaskan sesuatu | 20 | 80 | — |
| Membangun relasi | 90 | 10 | — |
| Memahami produk tertentu | 90 | 10 | — |
| Belum mengetahui kemampuan utamaku | 50 | 50 | — |

## 4. Aktivitas bisnis mana yang paling menarik bagimu?

Minat bisnis. Membedakan Brand Creator, Problem Solver, dan jalur umum. Bobot jalur 30%.

| Jawaban | Fisik | Digital | Kesiapan |
|---|---:|---:|---:|
| Menjual produk fisik | 100 | 0 | — |
| Mengembangkan brand sendiri | 90 | 10 | — |
| Mengembangkan aplikasi atau produk digital | 0 | 100 | — |
| Membantu perusahaan menyelesaikan masalah | 15 | 85 | — |
| Mengembangkan bisnis melalui komunitas | 70 | 30 | — |
| Belum tahu dan membutuhkan rekomendasi | 50 | 50 | — |

## 5. Apakah kamu sudah memiliki produk atau ide bisnis?

Kesiapan produk. Akses pemasok dapat menghasilkan Distribution Connector. Bobot jalur 20%.

| Jawaban | Fisik | Digital | Kesiapan |
|---|---:|---:|---:|
| Belum memiliki keduanya | 50 | 50 | 0 |
| Memiliki ide tetapi belum memiliki produk | 50 | 50 | 25 |
| Memiliki akses supplier | 100 | 0 | 55 |
| Sudah memiliki produk fisik | 100 | 0 | 90 |
| Sudah memiliki produk digital | 0 | 100 | 90 |
| Sudah menjalankan bisnis jasa | 30 | 70 | 85 |

## 6. Industri apa yang paling menarik bagimu?

Preferensi industri dan prioritas contoh peluang. Bobot jalur 10%.

| Jawaban | Fisik | Digital | Kesiapan |
|---|---:|---:|---:|
| Food & Beverage | 95 | 5 | — |
| Automotive | 85 | 15 | — |
| Fashion & Beauty | 95 | 5 | — |
| Retail & Consumer Goods | 90 | 10 | — |
| Technology & Digital | 5 | 95 | — |
| Education | 20 | 80 | — |
| Manufacturing | 80 | 20 | — |
| Creative Industry | 30 | 70 | — |
| Home Living | 95 | 5 | — |
| Agriculture | 95 | 5 | — |
| Professional Services | 15 | 85 | — |
| Terbuka untuk berbagai industri | 50 | 50 | — |

## 7. Seberapa sering kamu menggunakan AI?

Kesiapan AI. Pemula mendapat prioritas pengenalan alat dan contoh tingkat pemula. Bobot jalur 0%.

| Jawaban | Fisik | Digital | Kesiapan |
|---|---:|---:|---:|
| Belum pernah | — | — | 0 |
| Sesekali untuk bertanya | — | — | 25 |
| Rutin untuk pekerjaan sehari-hari | — | — | 55 |
| Sudah menggunakan AI untuk bisnis | — | — | 80 |
| Sudah membuat AI Agent atau aplikasi menggunakan AI | — | — | 100 |

## 8. Perangkat apa yang bisa kamu gunakan?

Ketersediaan perangkat. Ponsel atau kebutuhan alat tambahan mengutamakan contoh yang dapat diuji lewat ponsel. Bobot jalur 0%.

| Jawaban | Fisik | Digital | Kesiapan |
|---|---:|---:|---:|
| Smartphone saja | — | — | 50 |
| Laptop atau komputer | — | — | 85 |
| Smartphone dan laptop | — | — | 100 |
| Memerlukan akses perangkat tambahan | — | — | 10 |

## 9. Berapa waktu yang bisa kamu alokasikan untuk membangun bisnis?

Ketersediaan waktu. Dua pilihan pertama memicu saran sesi 15 menit. Bobot jalur 0%.

| Jawaban | Fisik | Digital | Kesiapan |
|---|---:|---:|---:|
| Kurang dari 1 jam per hari | — | — | 15 |
| 1–2 jam per hari | — | — | 35 |
| 3–4 jam per hari | — | — | 65 |
| Lebih dari 4 jam per hari | — | — | 85 |
| Full-time | — | — | 100 |

## 10. Berapa modal yang tersedia untuk memulai?

Kesiapan modal. Dua opsi pertama dan pilihan untuk tidak menjawab memicu saran uji tanpa stok. Nilai kosong dikeluarkan dari rata-rata sumber daya. Bobot jalur 0%.

| Jawaban | Fisik | Digital | Kesiapan |
|---|---:|---:|---:|
| Belum memiliki modal | — | — | 0 |
| Di bawah Rp500.000 | — | — | 25 |
| Rp500.000–Rp2.000.000 | — | — | 45 |
| Rp2.000.000–Rp5.000.000 | — | — | 65 |
| Di atas Rp5.000.000 | — | — | 85 |
| Sudah memiliki modal operasional | — | — | 100 |
| Belum ingin menjawab | — | — | — |

## 11. Apakah kamu memiliki akses ke calon pelanggan?

Akses pasar. Jaringan perusahaan dapat menghasilkan Distribution Connector. Bobot jalur 5%.

| Jawaban | Fisik | Digital | Kesiapan |
|---|---:|---:|---:|
| Belum memiliki jaringan | 50 | 50 | 0 |
| Teman, keluarga, atau komunitas | 70 | 30 | 30 |
| Memiliki jaringan UMKM | 55 | 45 | 55 |
| Memiliki jaringan profesional | 35 | 65 | 65 |
| Memiliki jaringan perusahaan | 40 | 60 | 75 |
| Sudah memiliki pelanggan | 50 | 50 | 100 |

## 12. Bagaimana kamu ingin menjalankan penjualan?

Pendekatan penjualan dan kesiapan komersial. Bobot jalur 15%.

| Jawaban | Fisik | Digital | Kesiapan |
|---|---:|---:|---:|
| Menjual melalui media sosial | 80 | 20 | 70 |
| Menjual melalui marketplace | 95 | 5 | 70 |
| Melakukan penjualan langsung | 90 | 10 | 80 |
| Menawarkan solusi kepada perusahaan | 30 | 70 | 85 |
| Membangun produk yang dapat dibeli secara online | 10 | 90 | 70 |
| Ingin mempelajari semuanya terlebih dahulu | 50 | 50 | 20 |

## 13. Apa hambatan terbesarmu untuk memulai?

Kebutuhan dukungan. Satu saran per hambatan sesuai urutan di lib/score.ts. Hambatan modal mengutamakan contoh tanpa stok. Bobot jalur 0%.

| Jawaban | Fisik | Digital | Kesiapan |
|---|---:|---:|---:|
| Belum memiliki produk | — | — | — |
| Tidak memiliki modal | — | — | — |
| Belum memahami AI | — | — | — |
| Tidak mengetahui cara menjual | — | — | — |
| Tidak memiliki pelanggan | — | — | — |
| Tidak memiliki pengalaman | — | — | — |
| Tidak percaya diri | — | — | — |
| Tidak memiliki cukup waktu | — | — | — |
| Tidak memiliki akses teknologi | — | — | — |
| Takut mengalami kerugian | — | — | — |

## 14. Apa yang ingin kamu capai dalam 90 hari ke depan?

Target 90 hari memandu evaluasi hari ketujuh. Bobot jalur 0%.

| Jawaban | Fisik | Digital | Kesiapan |
|---|---:|---:|---:|
| Menemukan bisnis yang cocok | — | — | — |
| Memiliki produk yang dapat ditawarkan | — | — | — |
| Mendapatkan pelanggan pertama | — | — | — |
| Mendapatkan transaksi pertama | — | — | — |
| Membangun pendapatan berulang | — | — | — |
| Meningkatkan penjualan bisnis yang sudah ada | — | — | — |


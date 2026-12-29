# MAXY AI OPC 2027

Situs kampanye dan pendaftaran berbahasa Indonesia dengan Next.js App Router, TypeScript, React, Tailwind CSS, React Three Fiber, Three.js, Drei, GSAP ScrollTrigger, Motion, Lucide, React Hook Form, Zod, Drizzle dan PostgreSQL.

## Buka versi lokal

Untuk Mac dengan Node.js 24 dan npm, klik dua kali **Mulai MAXY.command**. Bila skrip belum diizinkan oleh macOS, gunakan Terminal dari folder proyek. Instalasi pertama membutuhkan internet untuk paket npm. Seluruh gambar dan font disajikan secara lokal.

```sh
npm ci
npm run setup
npm run build
npm start
```

- [Beranda](http://127.0.0.1:3727/) · [Tes potensi](http://127.0.0.1:3727/assessment) · [Admin](http://127.0.0.1:3727/admin)
- Gunakan host 127.0.0.1 sesuai SITE_URL agar formulir lolos pemeriksaan origin. Server hanya mendengarkan koneksi lokal. Hentikan dengan Ctrl+C di Terminal yang menjalankan server.
- Untuk pengembangan, jalankan npm run dev setelah setup. Hentikan server sebelum migrasi, membuat akun, atau berganti ke build lain. PGlite memakai satu proses untuk satu direktori data.
- **Admin lokal.command** menawarkan penyalinan kata sandi acak ke papan klip. Gunakan email editor@localhost.test. Kata sandi dibuat oleh setup di .local/access dengan izin terbatas. Akun read@localhost.test menggunakan .local/analyst untuk pengujian akses baca. Jangan bagikan folder .local atau .env.local. ZIP distribusi tidak menyertakan keduanya.
- Mode lokal menyimpan data sungguhan di PostgreSQL tertanam PGlite, di .local/pg. Gunakan identitas contoh. Tidak ada pesan yang dikirim ke peserta atau sistem eksternal. Mengulang setup mempertahankan konten dan data yang sudah ada. Cadangkan direktori ini saat server berhenti.

## Peta produk

| Tujuan pengunjung | Halaman dan hasil |
|---|---|
| Bagaimana memulai bisnis dengan AI? | / dan /program menjelaskan latihan 32 jam, alat, peran AI, komunitas dan rencana inkubasi. |
| Apa yang cocok dengan kemampuan saya? | /assessment dan /assessment/result memandu 14 pertanyaan, profil, pilihan peluang, rencana tujuh hari dan fokus belajar. |
| Bisakah saya mulai tanpa produk? | /physical-commerce dan /digital-business membandingkan alur kerja dan model pendapatan. |
| Apa contoh usaha yang bisa diuji? | /opportunities memuat 80 ide, 21 model bisnis, pencarian serta filter omzet, industri, model, pengalaman, modal, perangkat dan pelanggan. |
| Bagaimana mengikuti program atau bermitra? | /registration, /registration/success dan /partnership menyimpan permintaan dengan persetujuan. |
| Bagaimana dengan risiko dan data pribadi? | /faq, /terms dan /privacy menjelaskan batas program dan penanganan data. |
| Siapa yang mengelola konten? | /admin menyediakan 19 bagian termasuk permintaan mitra. /admin/preview hanya untuk editor yang masuk. |

Kata kunci dan pertanyaan di atas adalah hipotesis dari brief. Tidak ada data volume pencarian, pengindeksan, atau konversi nyata. HTML utama dirender di server. URL kanonis, Open Graph, kartu Twitter, sitemap, robots, WebSite, Course dan FAQPage dikelola di app. Admin, pratinjau, konfirmasi dan laporan tidak untuk diindeks.

## Simulasi agen dan omzet

Pilih Kopi kantor, Sparepart motor, atau Logo UMKM. Pilihan yang sama mengatur peta agen AI (Muse, GPT Dots, Claude Duet) dengan delapan divisi dan 48 tugas, ruang kerja, tujuh instruksi, dan contoh latihan di delapan modul. Draf dapat disalin tanpa memanggil API atau mengirim pesan.

Katalog memuat simulasi sasaran penjualan dari usaha yang sudah berjalan dengan perangkat yang sudah dimiliki. Contoh awal membidik laba operasional di atas Rp7 juta per bulan, melampaui [UMK Kota Bekasi 2027](https://jabarprov.go.id/berita/kdm-tetapkan-umk-di-jabar-2027-kota-bekasi-terbesar-rp6-480-058-26973). Angka tersebut mengilustrasikan volume yang diperlukan, bukan prediksi permintaan atau jaminan penghasilan. Pengunjung dapat mengganti volume di setiap detail peluang. Kalkulator memakai biaya tetap dan biaya per unit yang sama dalam uji volume. Periksa kembali biaya tenaga kerja, kapasitas produksi, dan pengiriman bila volume berubah. Setiap baris di lib/finance.json berisi harga per unit (atau komisi), volume bulanan, biaya langsung per unit, biaya tetap bulanan, jumlah unit pesanan awal, dan persiapan satu kali. Harga memakai pembanding di lib/references.json termasuk penawaran sejenis. Angka lainnya adalah asumsi latihan dan perlu dikonfirmasi ke pembeli dan pemasok setempat. Sebelum memakai harga, cek lagi tanggal, spesifikasi, wilayah, dan skala pembelian.

- Omzet bulanan = harga × volume.
- Laba operasional = omzet − (volume × biaya langsung) − biaya tetap. Belum termasuk upah pemilik, pajak dan persiapan satu kali.
- Modal awal = persiapan + biaya tetap bulan pertama + biaya langsung pesanan awal. Pesanan berikutnya diasumsikan memakai penerimaan sebelumnya.
- Titik impas operasional = biaya tetap dibagi selisih harga dan biaya langsung per unit, dibulatkan ke atas.

Untuk ide baru atau judul yang berubah di CMS, tambahkan entri dengan judul yang sama di lib/finance.json dan cantumkan kunci referensinya. Jalankan npm test sebelum membangun ulang. Basis data baru memakai 80 ide saat inisialisasi. Instalasi yang sudah memiliki konten CMS mempertahankan kontennya.

## Asesmen dan privasi

Baca [pemetaan semua opsi](SCORING.md). Perhitungan lokal memakai aturan berversi. Tidak diperlukan API model AI. Akses laporan awal bebas dari isian kontak. Tombol simpan menghasilkan HTML mandiri yang bisa dibaca offline. Cetak membuka dialog cetak atau simpan PDF pada browser.

Jawaban tersimpan di sessionStorage tab. Menutup sesi dapat menghilangkan jawaban. Saat pilihan lampirkan hasil diaktifkan, server memvalidasi jawaban dan menghitung kembali profil. Hanya ID, profil, versi aturan dan jalur yang dicatat bersama relasi lead. Database tidak menyimpan jawaban modal. Izin promosi berdiri sendiri. Sistem membedakan minat individu, beasiswa, konsultasi dan dua jenis kemitraan. Satu email dan jenis permintaan memiliki satu entri. HTTP 409 mempertahankan entri lama. Kegagalan penyimpanan memberi pesan gagal, termasuk HTTP 503 ketika koneksi tidak tersedia.

## Panduan editor

1. Masuk dan pilih modul. Kolom pencarian menyaring entri. Status operasional bisa diubah ke baru, diproses atau arsip. Ekspor JSON mengikuti filter aktif, maksimal 1.000 baris operasional terbaru. Lindungi hasil ekspor seperti data aslinya.
2. Edit entri dan pilih **Simpan draf**. Struktur tetap seperti 14 pertanyaan, dua jalur, delapan modul, delapan profil dan dua studi kasus memiliki slot tetap. Daftar FAQ, peluang, beasiswa, media, mitra dan jadwal mendukung penambahan, pengurutan dan pengarsipan. Pertahankan minimal tiga peluang per jalur. Gunakan kategori contoh sampai ada bukti dan persetujuan tertulis.
3. Buka **Pratinjau**. Tampilan privat memuat gabungan draf tersimpan. Tautan biasa keluar ke versi publik. Untuk aturan skor, uji draf dari editor pertanyaan pada sesi terpisah. Periksa matriks dengan SCORING.md sebelum menerbitkan. Contoh jawaban dan teks pendamping dalam kode perlu diselaraskan jika arti opsi berubah.
4. **Terbitkan** memperbarui satu modul. Halaman baru membaca versi terbaru langsung dari basis data. Revisi yang sudah berubah menghasilkan HTTP 409. Muat ulang dan terapkan ulang perubahan bila perlu. Riwayat memuat lima versi terbit sebelumnya untuk dipulihkan ke editor, disimpan sebagai draf, lalu diterbitkan.
5. Unggah JPEG, PNG atau WebP hingga 2 MB melalui pustaka media. Gambar ditulis ulang ke WebP oleh Sharp. Isi teks alternatif dan tentukan gambar pertama untuk penutup. Gunakan alamat gambar di katalog bila perlu. Media privat memerlukan sesi sampai dirujuk konten terbit.
6. Pengaturan memuat judul dan deskripsi pencarian, nama platform opsional, serta status interest atau closed. Data harga, kuota, jadwal pasti dan ketersediaan belum diisi. Nama platform kosong secara bawaan.
7. Editor mengelola bagian terstruktur. Komposisi, teks navigasi, beberapa narasi kampanye, daftar peran, logika percabangan profil, halaman kebijakan dan ikon tetap di kode. Perubahan struktur memerlukan pengujian dan build baru.

## Akses dan penyimpanan

| Peran CLI | Lingkup |
|---|---|
| super | Semua modul |
| product | Konten, hero, jalur, pertanyaan, skor, profil, katalog, hasil, FAQ, kasus dan media |
| marketing | Konten, hero, pendaftar, beasiswa, FAQ, analitik dan media |
| partnership | Mitra, permintaan, katalog, kasus dan media |
| academic | Kurikulum, jadwal, pertanyaan, FAQ dan media |
| analyst | Hasil ringkas dan analitik, hanya baca |

Skema ada di db/001.sql. Koleksi publik disimpan sebagai dokumen JSONB berversi di opc.collections. Pertanyaan memuat pilihan, program memuat modul dan jadwal dalam koleksi masing-masing. Pengguna, peran, sesi, media, lead, persetujuan, permintaan kemitraan, hasil, peristiwa, pembatasan permintaan dan log audit memakai tabel terpisah. Seed idempoten berasal dari lib/base.json dan lib/catalog.ts. Kode server mengecek sesi dan hak setiap operasi. Sesi acak disimpan sebagai digest, cookie HttpOnly dan SameSite Strict, Secure di luar mode lokal. Password memakai scrypt dengan salt acak. Perubahan akun mencabut sesi lama.

## Konfigurasi

| Variabel | Kegunaan |
|---|---|
| SITE_URL | Origin lengkap tanpa garis miring terakhir. Gunakan HTTPS untuk deployment. |
| LOCAL_DB | 1 mengaktifkan PGlite lokal. Untuk Neon gunakan 0. PGlite tidak dipakai di Vercel. |
| DATABASE_URL | URL Neon pooled dengan TLS untuk aplikasi. Simpan sebagai rahasia server. |
| DATABASE_URL_UNPOOLED | URL direct untuk migrasi pada mesin tepercaya. |
| PUBLIC_INDEXING | 0 memblokir pengindeksan. 1 hanya berlaku di luar mode lokal dengan origin HTTPS. |
| ANALYTICS | 0 mematikan pelacakan. 1 menawarkan pilihan statistik terlebih dahulu. |
| NEXT_PUBLIC_GA_ID dan NEXT_PUBLIC_META_ID | Kait opsional untuk gtag dan fbq yang telah dipasang dan disetujui. Skrip pihak ketiga tidak dimuat otomatis. |
| NEW_ADMIN_PASSWORD | Hanya saat menjalankan npm run admin, minimal 16 karakter. Gunakan variabel sesi dari pengelola rahasia. |

Analitik internal menerima 17 nama peristiwa yang ditentukan brief dan parameter utm_source, utm_medium, utm_campaign, utm_content, utm_term yang dibatasi formatnya. Gunakan kode kampanye generik. Jangan menaruh identitas pribadi di UTM. Pemanggilan kait pihak ketiga hanya membawa nama peristiwa. Pemasangan tag dan pengujian penyedia eksternal belum dilakukan.

## Neon dan Vercel

1. Siapkan cabang Neon terpisah untuk pengujian. Gunakan URL pooled untuk runtime dan URL direct untuk migrasi. Sambungkan melalui [panduan Neon dan Drizzle](https://neon.com/docs/guides/drizzle). Gunakan pengguna runtime dengan hak minimum terpisah dari pengelola skema. Sesuaikan izin untuk skema opc, tabel dan sequence.
2. Di salinan bersih tanpa .env.local lokal, isi variabel dengan LOCAL_DB=0. Tinjau db/001.sql. Jalankan npm ci dan npm run db pada cabang target yang sudah diverifikasi. Migrasi tidak berjalan otomatis saat build.
3. Buat operator melalui npm run admin -- EMAIL super dengan NEW_ADMIN_PASSWORD dari variabel sementara. Ulangi dengan peran yang sesuai. Jangan menggunakan akun uji lokal di layanan publik.
4. Gunakan folder proyek ini sebagai root Vercel, preset Next.js, Node 24, npm ci dan npm run build. Vercel menjalankan route handler Node. Isi SITE_URL dengan origin preview yang tepat, tanpa slash akhir. Gunakan DATABASE_URL cabang uji, LOCAL_DB=0, PUBLIC_INDEXING=0 dan ANALYTICS=0. Pisahkan variabel Preview dari Production.
5. Uji ulang login, cookie HTTPS, publikasi draf, formulir, penolakan akses, media, pembatasan laju dan fallback 503 pada lingkungan terisolasi. Periksa pooling, batas request dan endpoint. Validasi aturan privasi, periode retensi, mekanisme penghapusan, akses log, cadangan, serta kontak penanggung jawab bersama MAXY.
6. Hanya setelah persetujuan pemilik, siapkan database dan domain publik, konfirmasi hak gambar, jadwal, program, kebijakan, dan data komersial. Terapkan migrasi secara terkendali. Aktifkan PUBLIC_INDEXING=1 bila publikasi disetujui. Periksa sitemap dan Search Console setelah rilis. Repo ini tidak melakukan deployment otomatis.
7. Jika rilis bermasalah, pulihkan deployment aplikasi sebelumnya dan periksa kompatibilitas migrasi. Gunakan riwayat CMS untuk rollback konten. Untuk pemulihan basis data, validasi hasil restore di cabang terpisah sebelum mengganti koneksi. Hindari menimpa lead baru.

## Aset

Logo MAXY Academy menggunakan public/academy.png dari aset yang diberikan. Cuplikan delapan modul di public/academy menampilkan materi Claude Academy dan OpenAI Academy untuk latihan, dengan judul dan navigasi portal dipangkas. Foto founder menggunakan aset kolase lokal MAXY yang sesuai referensi. Lapisan cutout, panah, paket, keycap, dan tekstur dipisahkan. Tidak ada tangkapan layar antarmuka yang dirender sebagai halaman. Foto pendukung, produk dan diorama adalah ilustrasi generatif, bukan dokumentasi peserta, mitra atau inventaris. Periksa hak dan ganti dengan materi resmi sebelum promosi nyata.

Semua aset runtime ada di public/art. Untuk mengganti langsung, pertahankan nama, rasio, transparansi dan posisi objek. scripts/art.mjs dapat mengekstrak ulang lapisan dengan input direktori berisi founder.webp 1254 × 1254 dalam susunan asal, people.png dan desks.png berupa kisi 2 × 2, serta products.png kisi 3 × 3. Sesuaikan path masker bila komposisi berubah. Jalankan node scripts/art.mjs DIREKTORI di salinan kerja lalu periksa semua ukuran. GLB memakai UV dari atlas, geometri kotak, ekstrusi keycap dan silinder. Dua adegan meja menggunakan geometri prosedural. Miniatur industri dan kisah founder memakai komposisi gambar berlapis dengan gerak gulir. Ponsel kecil dan mode gerak terbatas memakai gambar statis. Plus Jakarta Sans dilisensikan melalui public/font-license.txt.

Sumber kontak umum dan tautan LinkedIn diperiksa dari [MAXY Academy](https://maxy.academy/). Kontak tersebut bukan kanal khusus OPC yang terkonfirmasi. Tidak ada logo mitra, klaim penghasilan, kursi kelas, harga atau beasiswa yang diasumsikan tersedia.

## Pengujian

Lihat [hasil dan batas pengujian](QA.md). Jalankan npm run lint, npm run check, npm test dan npm run build. Untuk pengujian browser, gunakan salinan lokal khusus QA dengan Chrome terpasang, npm run setup, lalu npm start. Dari terminal kedua jalankan npm run verify dan npm run screens. Pengujian menulis contoh lead, penerbitan dan audit lokal, sehingga jangan arahkan ke data nyata. Untuk menguji analitik jalankan server lokal dengan ANALYTICS=1, lalu VERIFY_EVENTS=1 node scripts/extra.mjs. Folder tangkapan layar dapat ditentukan dengan SCREEN_DIR.

Referensi merek dalam simulasi lokal [Muse](https://apps.apple.com/us/app/muse-from-meta/id6760173601), [GPT Dots](https://openai.com/index/introducing-dots/) dan [Claude Duet](https://claude.com/resources/articles/claude-duet). Pilihan ini tidak menghubungkan akun atau mengirim data ke penyedia.

# MAXY AI OPC 2027 · Hasil uji lokal

Diuji pada 28 Desember 2026 dengan Node 24, Next.js 16.5.3, PostgreSQL lokal PGlite dan Google Chrome melalui Playwright di macOS. Seluruh penulisan data menggunakan lingkungan lokal terpisah. Tidak ada deployment atau perubahan produksi.

## Pemeriksaan teknis

| Pemeriksaan | Hasil |
|---|---|
| npm run build | Lulus. Build produksi lokal dengan webpack. |
| npm run check dan npm run lint | Lulus tanpa kesalahan atau peringatan pada pemeriksaan terakhir. |
| npm test | 7 dari 7 lulus. Menguji semua opsi satu per satu, dua jalur, hasil berimbang, delapan profil, pilihan ganda, keadaan tanpa perangkat atau modal, validasi konten dan izin. |
| npm audit --omit dev | 0 temuan yang dilaporkan saat pemeriksaan. Ini bukan audit keamanan independen. |
| Halaman dan tautan | 30 sasaran internal diperiksa, termasuk anchor, metadata kanonis, sitemap dan robots. URL salah memberi 404. |
| Browser | Tidak ada pengecualian JavaScript tak terduga atau kegagalan pemuatan halaman dalam rangkaian akhir. Saat pengembangan Three.js memberi peringatan bahwa Clock dalam dependensi renderer telah usang. |
| Aksesibilitas | axe pada beranda dan formulir registrasi dengan pesan validasi tidak menemukan pelanggaran pada aturan WCAG A/AA yang dijalankan. Keyboard, Escape pada dropdown, menu ponsel dan mode pengurangan gerak diuji. Pembaca layar manusia belum diuji. |
| Responsif | 12 halaman × 8 lebar, tanpa overflow horizontal dalam pengujian. Tangkapan layar utama 1440×920, 1920×1080, 1280×800, 1024×768, 768×1024, 430×932, 390×844, dan 360×800. |
| Grafis | Canvas utama, meja dua jalur dan adegan pertumbuhan berhasil dimuat. Peramban tanpa WebGL menampilkan lapisan statis. Teks utama dan tautan tes tetap tersedia dalam HTML tanpa JavaScript. Interaksi tes, editor dan formulir memerlukan JavaScript. |

## Alur pengguna

- Keenam titik awal beranda membuka pertanyaan kedua. Kondisi yang dipilih otomatis bisa direvisi. Profil mahasiswa atau lulusan baru diawali sebagai mahasiswa. Profil pemilik ide diawali sebagai persiapan bisnis, sedangkan profil tanpa produk diawali sebagai lainnya dengan hambatan belum memiliki produk.
- Tes lengkap di Chrome menghasilkan jalur digital, fisik, dan hasil berimbang. Kembali, pilihan maksimum, muat ulang tab, mulai ulang, laporan tanpa kontak serta unduhan HTML berhasil. Tombol cetak memakai dialog browser. Penyimpanan PDF melalui dialog sistem belum diuji manual.
- Filter katalog, pergantian contoh kasus bengkel, langkah berikutnya, peran AI dan pembukaan modul diperiksa. Tidak semua kombinasi keluaran, filter dan tombol diuji satu per satu.
- Formulir menampilkan kesalahan kosong, penolakan tanpa persetujuan, pengiriman registrasi dengan hasil opsional, penyimpanan tanpa persetujuan promosi, penolakan duplikat, serta penerimaan permintaan kemitraan. Submit valid diterima dengan 201, duplikat 409, validasi server 400. Server terpisah tanpa database menghasilkan 503.
- Akses anonim dan origin berbeda ditolak. Analis tidak dapat membaca lead atau menulis hasil. Super admin dapat melihat lead, mengubah status dan keluar. Pratinjau FAQ bersifat privat. Siklus penerbitan dan pemulihan FAQ, pengunggahan gambar, penolakan revisi lama, penerbitan media dan pencabutan akses publik sesudah pemulihan berhasil. Empat peran editor lain dibatasi lewat matriks server, belum diuji login satu per satu.
- Penerimaan peristiwa analitik dengan UTM serta penolakan parameter yang tidak diizinkan diuji saat fitur diaktifkan lokal. Mode akhir mematikan analitik. Database akhir sudah diinisialisasi ulang. Pemeriksaan setelah login memastikan 0 lead, 0 hasil, 0 permintaan mitra dan 0 peristiwa.

## Lighthouse 13.9.1

Beranda lokal, build produksi, emulasi seluler Chrome tanpa GPU. Ini pengukuran laboratorium untuk jalur ringan. Hasil di perangkat dan jaringan nyata bisa berbeda.

| Metrik | Hasil terakhir |
|---|---:|
| Performa | 100 |
| Aksesibilitas | 100 |
| Praktik terbaik | 100 |
| SEO | 69 |
| FCP | 0,9 detik |
| LCP | 1,7 detik |
| CLS | 0,001 |
| Total Blocking Time | 20 ms |

Uji awal mencatat LCP 3,4 detik. Varian WebP ponsel memperkecil foto utama dari sekitar 168 KiB ke 31 KiB. Pengukuran ulang dua kali mencatat 1,7 detik. TBT adalah pengukuran laboratorium terpisah dari INP. Belum ada INP lapangan. Skor SEO belum mencapai target karena noindex lokal. Pengujian tidak membuka akses crawler untuk menaikkan skor.

## Sebelum rilis

Gunakan cabang Neon dan Vercel Preview yang diotorisasi untuk menguji migrasi, izin, TLS, pembatasan akses, pencadangan, pemulihan, beban bersamaan dan URL publik. Lakukan pemeriksaan pada iPhone, Android dengan RAM terbatas, jaringan seluler dan perangkat pembaca layar. Verifikasi persetujuan hukum, hak visual dan logo, penanggung jawab data, alamat kontak program, daftar mitra, beasiswa, biaya, jadwal dan rencana inkubasi. Kelas, konsultasi dan kemitraan hanya mencatat minat. Belum ada pengiriman pesan otomatis, integrasi CRM atau validasi penyedia eksternal.

Lihat README.md untuk reproduksi, pengaturan dan langkah deployment. Bukti visual ada di folder screenshots dalam paket.

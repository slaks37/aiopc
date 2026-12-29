import { getEstimate } from "./estimates";
export const rupiah = (n: number) => "Rp" + n.toLocaleString("id-ID");
export const examples = [
  {
    title: "Kopi lokal prapesan",
    name: "Kopi kantor",
    brand: "Kopi Sela",
    photo: 2,
    item: "Kopi giling 250 g",

    ...getEstimate("Kopi lokal prapesan")!,
    buyer: "pengelola pantry kantor",
    brief:
      "Siapkan prapesan empat kantong kopi giling untuk rapat Jumat. Cek ongkir dulu sebelum mengirim penawaran.",
    headline: "Kopi segar untuk rapat Jumat.",
    tagline: "Pesan sebelum Rabu sore, kami giling sebelum kirim.",
    question: "Berapa orang yang biasanya ikut rapat Jumat?",
    qty: 4,
    note: "Ongkos kirim mengikuti alamat kantor.",
    closer: "Boleh kirim alamat kantor supaya saya cek ongkirnya?",
    actions: [
      "Menulis promosi prapesan untuk pengelola pantry kantor.",
      "Menghitung pesanan empat kantong dan menanyakan alamat kirim.",
      "Menjadwalkan penggilingan dan pengiriman sebelum rapat.",
    ],
    tasks: [
      "Konfirmasi alamat dan ongkir",
      "Giling dan segel kopi sesuai jumlah pesanan",
      "Antar ke resepsionis sebelum rapat",
    ],
    checks: "stok biji kopi dan ongkir",
    file: "Harga kopi",
    spec: "250 g",
    product: "Kopi giling",
    research:
      "kopi robusta giling 250 g untuk kantor di Jakarta, termasuk minimum pembelian dan ongkir",
    style: "krem dan cokelat tua, foto kemasan di samping cangkir",
    field: "alamat kantor dan jenis gilingan",
    scenes: ["Biji kopi", "Proses giling", "Kopi di meja rapat"],
  },
  {
    title: "Busi motor CPR9EA-9",
    ...getEstimate("Busi motor CPR9EA-9")!,
    name: "Sparepart motor",
    brand: "Titik Motor",
    photo: 0,
    item: "Busi NGK CPR9EA-9",
    product: "Busi NGK",
    spec: "CPR9EA-9",
    buyer: "pemilik bengkel",
    qty: 10,
    brief:
      "Siapkan penawaran 10 busi NGK CPR9EA-9 untuk bengkel. Pastikan kode sesuai sebelum memesan stok.",
    headline: "Stok busi tinggal sedikit?",
    tagline:
      "Kirim kode busi yang dicari. Kami cek ketersediaan dan biaya kirim ke bengkel.",
    question: "Kode busi apa yang paling sering habis dalam seminggu?",
    note: "Harga belum termasuk ongkir. Stok perlu kami cek.",
    closer: "Boleh konfirmasi kode CPR9EA-9 dan kecamatan tujuan?",
    actions: [
      "Menulis promosi isi ulang stok untuk pemilik bengkel.",
      "Menghitung harga 10 busi dan meminta konfirmasi kode.",
      "Menyiapkan pengecekan kode, jumlah, dan pengiriman.",
    ],
    tasks: [
      "Cocokkan kode dengan permintaan bengkel dan katalog pemasok",
      "Konfirmasi stok, ongkir, dan persetujuan bengkel",
      "Periksa kode pada 10 kemasan sebelum pengiriman",
    ],
    checks: "kode busi, stok, dan ongkir",
    file: "Harga busi",
    research:
      "busi NGK CPR9EA-9 di toko suku cadang Indonesia, termasuk harga satuan dan harga per dus",
    style: "biru tinta dan jingga, foto kemasan dengan kode terbaca",
    field: "kode busi dan kecamatan tujuan",
    scenes: [
      "Rak busi hampir kosong",
      "Kode CPR9EA-9 pada kemasan",
      "Sepuluh busi siap dikemas",
    ],
  },
  {
    title: "Desain logo UMKM",
    ...getEstimate("Desain logo UMKM")!,
    name: "Logo UMKM",
    brand: "Studio Pijar",
    photo: 6,
    item: "Desain logo UMKM",
    product: "Desain logo",
    spec: "1 konsep",
    buyer: "pemilik UMKM",
    qty: 1,
    brief:
      "Tawarkan paket logo untuk UMKM yang baru meluncurkan produk. Jelaskan apa saja yang diterima dan batas revisinya.",
    headline: "Logomu terbaca di stiker kecil?",
    tagline:
      "Uji satu konsep di label dan foto profil. Kirim nama usahamu untuk mulai.",
    question: "Di mana pelanggan paling sering melihat nama usahamu?",
    note: "Termasuk satu konsep, dua kali revisi, serta berkas SVG dan PNG.",
    closer: "Apa nama usahanya dan di mana logo akan dipakai?",
    actions: [
      "Membuat iklan yang menunjukkan logo di label produk.",
      "Merinci biaya satu konsep, dua revisi, dan format berkas.",
      "Menjadwalkan sketsa, persetujuan, dan penyerahan logo.",
    ],
    tasks: [
      "Sepakati nama, karakter merek, dan media pemakaian",
      "Ajukan satu konsep dan kumpulkan masukan untuk dua revisi",
      "Setelah disetujui, serahkan berkas SVG dan PNG",
    ],
    checks: "ejaan nama merek, hak pakai, dan batas revisi",
    file: "Tarif logo",
    research:
      "paket desain logo UMKM di Indonesia, termasuk jumlah konsep, revisi, lisensi, dan format berkas",
    style: "ungu tua dan krem, contoh logo Pijar pada stiker dan foto profil",
    field: "nama merek dan media pemakaian logo",
    scenes: [
      "Label polos",
      "Sketsa logo Pijar",
      "Logo pada stiker dan foto profil",
    ],
  },
];

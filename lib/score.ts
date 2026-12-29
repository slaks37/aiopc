import { seed, type Catalog } from "./catalog";
export type Answers = number[][];
export function valid(a: Answers, c: Catalog = seed) {
  return (
    Array.isArray(a) &&
    a.length === 14 &&
    a.every(
      (x, i) =>
        Array.isArray(x) &&
        x.length > 0 &&
        x.length <= c.questions[i].max &&
        new Set(x).size === x.length &&
        x.every(
          (v) =>
            Number.isInteger(v) && v >= 0 && v < c.questions[i].options.length,
        ) &&
        !(
          x.length > 1 &&
          ((i === 2 && x.includes(8)) || (i === 5 && x.includes(11)))
        ),
    )
  );
}
const mean = (v: number[]) => v.reduce((s, n) => s + n, 0) / v.length;
export function score(a: Answers, c: Catalog = seed) {
  if (!valid(a, c)) throw Error("Jawaban belum lengkap");
  const r = c.rules[0],
    at = (q: number) => a[q - 1][0],
    answer = (q: number) =>
      a[q - 1].map((i) => c.questions[q - 1].options[i]).join(", ");
  const reasons = r.questions.map((q, i) => ({
    label: answer(q),
    weight: r.weights[i],
    points: mean(a[q - 1].map((n) => r.physical[i][n])),
  }));
  const physical = Math.round(
      reasons.reduce((s, v) => s + v.points * v.weight, 0) / 100,
    ),
    digital = 100 - physical,
    both = Math.abs(physical - digital) <= r.tie,
    track = Number(digital > physical);
  const archetype =
    at(1) === 5 && at(2) === 3
      ? 6
      : both
        ? 7
        : track
          ? a[2].includes(5) && a[5].includes(5)
            ? 5
            : at(4) === 3
              ? 4
              : 3
          : at(4) === 1
            ? 2
            : at(5) === 2 || at(11) === 4
              ? 1
              : 0;
  const phone = [0, 3].includes(at(8)),
    lean = at(10) < 2 || at(10) === 6 || a[12].includes(1),
    short = at(9) < 2;
  const level = (v: number) =>
    ["Foundation", "Starter", "Emerging", "Growing"][
      r.thresholds.filter((t) => v >= t).length
    ];
  const ai = r.ai[at(7)],
    product = r.product[at(5)],
    market = r.market[at(11)],
    time = r.time[at(9)],
    commercial = mean([market, product, r.sales[at(12)]]),
    resources = mean(
      [r.equipment[at(8)], r.capital[at(10)]].filter(
        (n): n is number => n !== null,
      ),
    );
  const support = [
    "Cari produk yang bisa dicoba tanpa stok.",
    "Uji minat sebelum membayar pemasok.",
    "Mulai dari satu pertanyaan sederhana untuk AI.",
    "Latih percakapan penawaran.",
    "Mulai dari wawancara singkat.",
    "Ikuti contoh dari satu usaha sejenis.",
    "Minta masukan dari orang yang kamu percaya.",
    "Bagi kegiatan menjadi sesi singkat.",
    "Cari akses ke perangkat bersama.",
    "Tetapkan batas biaya uji yang aman.",
  ];
  const ranked = c.opportunities
    .map((o) => ({
      o,
      rank:
        (a[5].includes(o.interest) ? 8 : 0) +
        (lean && o.capital === "Tanpa stok awal" ? 4 : 0) +
        (phone && o.device === "Ponsel" ? 6 : 0) +
        (ai < 40 && o.level === "Pemula" ? 2 : 0) +
        (archetype === 5 && o.interest === 5 ? 10 : 0) +
        (at(4) === 1 && o.interest === 2 ? 5 : 0),
    }))
    .sort((a, b) => b.rank - a.rank);
  const choices = [track, both ? 1 - track : track, track].map(
    (t) =>
      ranked.splice(
        ranked.findIndex((v) => v.o.track === t),
        1,
      )[0].o,
  );
  const main = choices[0];
  return {
    version: r.version,
    physical,
    digital,
    both,
    track,
    archetype,
    choices,
    reasons,
    goal: answer(14),
    purpose: answer(2),
    strength:
      at(3) === 8
        ? "Kamu sudah bisa menyebutkan tujuan yang ingin diuji."
        : answer(3),
    support: a[12].map((i) => support[i]),
    levels: {
      AI: level(ai),
      Bisnis: level(commercial),
      Produk: level(product),
      Pasar: level(market),
      Waktu: level(time),
      "Sumber daya": level(resources),
    },
    tools: [
      phone
        ? "Mulai lewat ponsel. Untuk prototipe kompleks, cari akses laptop bersama."
        : "Gunakan laptop untuk membuat katalog atau prototipe.",
      lean
        ? "Utamakan uji minat tanpa stok awal."
        : "Batasi biaya sampai ada umpan balik.",
      short
        ? "Sisihkan 15 menit per hari."
        : "Jadwalkan satu sesi praktik setiap hari.",
    ],
    plan: [
      main.first,
      "Tanya satu " +
        main.customer.toLowerCase() +
        " tentang kendala yang paling sering muncul.",
      main.ai,
      "Buat contoh sederhana. " + main.body,
      "Tulis penawaran dengan model " + main.model.toLowerCase() + ".",
      "Tunjukkan contoh kepada calon pelanggan dan catat tanggapannya.",
      "Pilih satu perbaikan untuk mendekati targetmu. " + answer(14) + ".",
    ],
    focus:
      ai < 40 ? 0 : market < 40 ? 1 : product < 60 ? 3 : at(1) === 5 ? 6 : 5,
  };
}

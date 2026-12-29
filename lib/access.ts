import { seed, type Group, kinds } from "./catalog";
export const labels: Record<string, string> = {
  sections: "Konten website",
  hero: "Hero",
  tracks: "Jalur bisnis",
  questions: "Pertanyaan tes",
  rules: "Aturan skor",
  archetypes: "Profil founder",
  opportunities: "Katalog peluang",
  partners: "Mitra industri",
  curriculum: "Kurikulum",
  schedules: "Jadwal",
  registration_leads: "Pendaftar",
  assessment_results: "Hasil tes",
  partnership_inquiries: "Permintaan mitra",
  scholarships: "Beasiswa",
  faq: "FAQ",
  cases: "Studi kasus",
  analytics_events: "Analitik",
  media: "Pustaka media",
  settings: "Pengaturan",
};
export const rights: Record<string, string[]> = {
  super: Object.keys(labels),
  product: [
    "sections",
    "hero",
    "tracks",
    "questions",
    "rules",
    "archetypes",
    "opportunities",
    "assessment_results",
    "faq",
    "cases",
    "media",
  ],
  marketing: [
    "sections",
    "hero",
    "registration_leads",
    "scholarships",
    "faq",
    "analytics_events",
    "media",
  ],
  partnership: [
    "partners",
    "partnership_inquiries",
    "opportunities",
    "cases",
    "media",
  ],
  academic: ["curriculum", "schedules", "questions", "faq", "media"],
  analyst: ["analytics_events", "assessment_results"],
};
export const flexible = [
  "opportunities",
  "partners",
  "schedules",
  "scholarships",
  "faq",
  "media",
];
export const isGroup = (s: string): s is Group => Object.hasOwn(seed, s);
export function template(s: Group) {
  return seed[s][0] ?? { title: "Nama mitra", body: "Lingkup kemitraan" };
}
function shape(input: unknown, ref: unknown): boolean {
  if (Array.isArray(ref))
    return (
      Array.isArray(input) &&
      input.length === ref.length &&
      ref.every((v, i) => shape(input[i], v))
    );
  if (ref === null) return input === null;
  if (typeof ref === "object")
    return (
      !!input &&
      typeof input === "object" &&
      Object.keys(input).length === Object.keys(ref).length &&
      Object.entries(ref).every(([k, v]) =>
        shape((input as Record<string, unknown>)[k], v),
      )
    );
  return (
    typeof input === typeof ref &&
    (typeof input !== "string" || input.length < 2400) &&
    (typeof input !== "number" ||
      (Number.isInteger(input) && input >= 0 && input <= 10000))
  );
}
export function validContent(s: Group, items: unknown) {
  if (
    !Array.isArray(items) ||
    items.length > 150 ||
    (!flexible.includes(s) && items.length !== seed[s].length)
  )
    return false;
  if (
    !items.every(
      (item, i) =>
        shape(item, seed[s][i] || template(s)) &&
        Object.entries(item).every(
          ([k, v]) => typeof v !== "string" || k === "platforms" || !!v.trim(),
        ) &&
        (!item.image ||
          /^\/(art\/[\w-]+\.webp|api\/media\/[0-9a-f-]{36})$/.test(item.image)),
    )
  )
    return false;
  switch (s) {
    case "rules": {
      const r: (typeof seed.rules)[number] = items[0];
      return (
        r.version > 0 &&
        r.questions.join() === "4,3,5,12,6,11" &&
        r.weights.reduce((a, b) => a + b, 0) === 100 &&
        r.physical.flat().every((n) => n <= 100) &&
        r.thresholds.every((v, i, arr) => v <= 100 && (!i || v > arr[i - 1])) &&
        r.tie <= 100 &&
        [
          ...r.time,
          ...r.equipment,
          ...r.market,
          ...r.capital,
          ...r.ai,
          ...r.sales,
          ...r.product,
        ].every((n) => n === null || n <= 100)
      );
    }
    case "opportunities":
      return (
        [0, 1].every((t) => items.filter((o) => o.track === t).length >= 3) &&
        items.every(
          (o) => kinds.includes(o.kind) && o.track < 2 && o.interest < 12,
        )
      );
    case "media":
    case "schedules":
      return items.length >= 1;
    case "settings":
      return ["interest", "closed"].includes(items[0].enrollment);
    case "tracks":
      return items.every((t, i) => t.href === seed.tracks[i].href);
    case "cases":
      return items.every((t, i) => t.track === seed.cases[i].track);
    case "questions":
      return items.every(
        (q, i) =>
          q.max === seed.questions[i].max &&
          q.options.every((o: string) => o.trim()),
      );
    case "hero":
      return items[0].title.length <= 14 && items[0].line.length <= 12;
    default:
      return true;
  }
}

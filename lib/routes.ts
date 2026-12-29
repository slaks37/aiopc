export const pages: Record<string, string> = {
  "": "Beranda",
  program: "Program pelatihan AI untuk pemula",
  "physical-commerce": "AI Physical Commerce",
  "digital-business": "AI Digital Business",
  opportunities: "Peluang bisnis dengan AI",
  partnership: "Kemitraan industri dan institusi",
  registration: "Daftar minat",
  faq: "Pertanyaan umum",
  privacy: "Privasi",
  terms: "Ketentuan program",
  assessment: "Tes potensi bisnis",
  "assessment/result": "Hasil tes",
  "registration/success": "Konfirmasi",
};
export const origin = () => process.env.SITE_URL || "http://127.0.0.1:3727";
export const indexed = () =>
  process.env.PUBLIC_INDEXING === "1" &&
  process.env.LOCAL_DB !== "1" &&
  origin().startsWith("https://");
export const publicPages = Object.keys(pages).filter((k) => !k.includes("/"));

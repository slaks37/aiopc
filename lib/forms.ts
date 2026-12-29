import { z } from "zod";
const short = z
  .string()
  .trim()
  .min(2, "Minimal dua karakter.")
  .max(120, "Maksimal 120 karakter.");
export const lead = z.object({
  name: short,
  email: z.email("Periksa format email.").max(180).toLowerCase(),
  phone: z
    .string()
    .trim()
    .regex(/^(?:\+?62|0)8\d{7,12}$/, "Contoh 081234567890."),
  city: short,
  kind: z.enum(["minat", "beasiswa", "konsultasi", "industri", "institusi"]),
  status: short,
  track: short,
  format: short,
  goal: short.max(120),
  referral: short,
  privacy: z.boolean().refine(Boolean, "Persetujuan privasi diperlukan."),
  marketing: z.boolean(),
  website: z.string().max(0),
  result: z
    .object({
      id: z.uuid(),
      a: z.array(z.array(z.number().int()).max(12)).length(14),
      version: z.number().int(),
    })
    .optional(),
});
export type Lead = z.infer<typeof lead>;
export const choices = {
  status: [
    "Mencari pekerjaan",
    "Mahasiswa",
    "Fresh graduate",
    "Karyawan atau profesional",
    "Freelancer",
    "Pemilik bisnis",
    "Mempersiapkan bisnis",
    "Lainnya",
  ],
  track: ["AI Physical Commerce", "AI Digital Business", "Belum yakin"],
  referral: [
    "Media sosial",
    "Mesin pencari",
    "Teman atau komunitas",
    "Kampus atau kantor",
    "MAXY Academy",
    "Lainnya",
  ],
};

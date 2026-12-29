import { catalog } from "@/lib/db";
import { actor } from "@/lib/auth";
import { redirect } from "next/navigation";
import { Site } from "@/components/Site";
export const metadata = {
  title: "Pratinjau privat",
  robots: { index: false, follow: false },
};
export default async function Preview({
  searchParams,
}: {
  searchParams: Promise<{ page?: string }>;
}) {
  const u = await actor();
  if (!u || u.role === "analyst") redirect("/admin");
  const d = await catalog(true);
  const { page } = await searchParams;
  return (
    <>
      <div className="warm p-4 text-center">
        <strong>Pratinjau privat · Semua draf tersimpan</strong>　
        <a className="underline" href="/admin">
          Kembali ke editor
        </a>
        <br />
        {d.settings[0].title} · {d.settings[0].description}
      </div>
      <Site
        slug={
          [
            "program",
            "assessment",
            "registration",
            "opportunities",
            "faq",
          ].includes(page || "")
            ? page!
            : ""
        }
        data={d}
      />
    </>
  );
}

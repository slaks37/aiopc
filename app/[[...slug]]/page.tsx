import { notFound } from "next/navigation";
import { Site } from "@/components/Site";
import { published } from "@/lib/db";
import { pages, indexed, origin, publicPages } from "@/lib/routes";
export const dynamic = "force-dynamic";
type Props = {
  params: Promise<{ slug?: string[] }>;
  searchParams: Promise<Record<string, string>>;
};
export async function generateMetadata({ params }: Props) {
  const key = (await params).slug?.join("/") || "",
    d = await published(),
    s = d.settings[0];
  const title = key
      ? (pages[key] || "Halaman tidak ditemukan") + " | MAXY AI OPC"
      : s.title,
    description =
      d.tracks.find((t) => t.href === "/" + key)?.body ||
      (key ? pages[key] + " — " : "") + s.description,
    url = origin() + "/" + key;
  return {
    title,
    description,
    alternates: { canonical: url },
    robots: {
      index: indexed() && publicPages.includes(key),
      follow: publicPages.includes(key),
    },
    openGraph: {
      title,
      description,
      url,
      locale: "id_ID",
      images: [origin() + "/art/people3.webp"],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [origin() + "/art/people3.webp"],
    },
  };
}
export default async function Page({ params, searchParams }: Props) {
  const slug = (await params).slug?.join("/") || "";
  if (!Object.hasOwn(pages, slug)) notFound();
  const d = await published();
  const schema = {
    "@context": "https://schema.org",
    ...(slug === "program"
      ? {
          "@type": "Course",
          name: "MAXY AI OPC",
          description: d.settings[0].description,
          provider: {
            "@type": "Organization",
            name: "MAXY Academy",
            url: "https://maxy.academy/",
          },
          timeRequired: "PT32H",
        }
      : slug === "faq"
        ? {
            "@type": "FAQPage",
            mainEntity: d.faq.map((f) => ({
              "@type": "Question",
              name: f.title,
              acceptedAnswer: { "@type": "Answer", text: f.body },
            })),
          }
        : {
            "@type": slug ? "WebPage" : "WebSite",
            name: slug ? pages[slug] : d.settings[0].title,
            url: origin() + "/" + slug,
            inLanguage: "id-ID",
          }),
  };
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(schema).replace(/</g, "\\u003c"),
        }}
      />
      <Site slug={slug} data={d} params={await searchParams} />
    </>
  );
}

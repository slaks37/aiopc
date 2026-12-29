import { origin, indexed } from "@/lib/routes";
export const dynamic = "force-dynamic";
export default function robots() {
  return {
    rules: {
      userAgent: "*",
      disallow: indexed()
        ? ["/admin", "/api/", "/assessment/result", "/registration/success"]
        : ["/"],
    },
    sitemap: origin() + "/sitemap.xml",
  };
}

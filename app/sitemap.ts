import { publicPages, origin } from "@/lib/routes";
export const dynamic = "force-dynamic";
export default function sitemap() {
  return publicPages.map((k) => ({ url: origin() + "/" + k }));
}

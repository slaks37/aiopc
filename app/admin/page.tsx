import { actor } from "@/lib/auth";
import { isLocal } from "@/lib/db";
import Admin from "./Admin";
export const metadata = {
  title: "Administrasi | MAXY AI OPC",
  robots: { index: false, follow: false },
};
export default async function Page() {
  const u = await actor();
  return <Admin role={u?.role} local={isLocal()} />;
}

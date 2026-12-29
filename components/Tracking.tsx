"use client";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
const ga = process.env.NEXT_PUBLIC_GA_ID,
  meta = process.env.NEXT_PUBLIC_META_ID;
type TrackWindow = Window & {
  gtag?: (...a: unknown[]) => void;
  fbq?: (...a: unknown[]) => void;
};
let enabledHere = false;
function collectCampaign() {
  const utm = Object.fromEntries(
    Array.from(new URLSearchParams(location.search)).filter(
      ([k, v]) =>
        /^utm_(source|medium|campaign|term|content)$/.test(k) &&
        /^(?!.*[0-9]{6})[a-zA-Z][a-zA-Z0-9_ -]{0,47}$/.test(v),
    ),
  );
  if (Object.keys(utm).length)
    sessionStorage.setItem("opc.utm", JSON.stringify(utm));
}
export function event(name: string) {
  if (!enabledHere) return;
  if (localStorage.getItem("opc.tracking") !== "yes") return;
  const w = window as TrackWindow;
  if (ga) w.gtag?.("event", name);
  if (meta) w.fbq?.("trackCustom", name);
  navigator.sendBeacon(
    "/api/events",
    new Blob(
      [
        JSON.stringify({
          event: name,
          path: location.pathname,
          utm: JSON.parse(sessionStorage.getItem("opc.utm") || "{}"),
        }),
      ],
      { type: "application/json" },
    ),
  );
}
export default function Tracking({ enabled }: { enabled: boolean }) {
  const path = usePathname(),
    [ask, setAsk] = useState(false);
  useEffect(() => {
    enabledHere = enabled && !path.startsWith("/admin");
    if (!enabledHere) return;
    if (!localStorage.getItem("opc.tracking")) setAsk(true);
    if (localStorage.getItem("opc.tracking") === "yes") {
      collectCampaign();
      event("page_view");
      if (path === "/program") event("program_viewed");
    }
  }, [path, enabled]);
  if (!enabled || path.startsWith("/admin")) return null;
  return ask ? (
    <aside className="consent">
      Izinkan statistik penggunaan anonim di situs ini?{" "}
      {["yes", "no"].map((v) => (
        <button
          key={v}
          onClick={() => {
            localStorage.setItem("opc.tracking", v);
            setAsk(false);
            if (v === "yes") {
              collectCampaign();
              event("page_view");
            } else sessionStorage.removeItem("opc.utm");
          }}
        >
          {v === "yes" ? "Izinkan" : "Tolak"}
        </button>
      ))}
    </aside>
  ) : (
    <button className="wrap py-3" onClick={() => setAsk(true)}>
      Preferensi analitik
    </button>
  );
}

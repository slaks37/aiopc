"use client";
import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { Safe } from "./Hero";
const Flight = dynamic(() => import("./Flight"), { ssr: false });

export function ScrollObjects() {
  const [enabled, enable] = useState(false);
  const [live, setLive] = useState(false);
  useEffect(() => {
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    function check() {
      setLive(false);
      if (
        media.matches ||
        (navigator as Navigator & { connection?: { saveData: boolean } })
          .connection?.saveData
      ) {
        enable(false);
        return;
      }
      const ctx = document.createElement("canvas").getContext("webgl2");
      enable(Boolean(ctx));
      ctx?.getExtension("WEBGL_lose_context")?.loseContext();
    }
    check();
    media.addEventListener("change", check);
    return () => media.removeEventListener("change", check);
  }, []);
  return enabled ? (
    <div aria-hidden="true" className={"flight" + (live ? " live" : "")}>
      <Safe fail={() => enable(false)}>
        <Flight ready={setLive} />
      </Safe>
    </div>
  ) : null;
}

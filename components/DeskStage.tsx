"use client";
import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { Safe } from "./Hero";
const Studio = dynamic(() => import("./Studio"), { ssr: false });
export function DeskStage({
  level,
  track,
}: {
  level?: number;
  track?: number;
}) {
  const host = useRef<HTMLDivElement>(null);
  const [active, set] = useState(false),
    [visible, load] = useState(false),
    [failed, fail] = useState(false);
  const [stage, move] = useState(0);
  useEffect(() => {
    const mq = matchMedia("(prefers-reduced-motion: reduce)");
    const el = host.current!;
    function check() {
      if (mq.matches) {
        fail(true);
        return;
      }
      if (
        (navigator as Navigator & { connection?: { saveData?: boolean } })
          .connection?.saveData
      ) {
        fail(true);
        return;
      }
      const gl = document.createElement("canvas").getContext("webgl2");
      fail(!gl);
      gl?.getExtension("WEBGL_lose_context")?.loseContext();
    }
    const observer = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          check();
          load(true);
        }
        set(e.isIntersecting);
      },
      { rootMargin: "180px" },
    );
    observer.observe(el);
    mq.addEventListener("change", check);
    return () => {
      observer.disconnect();
      mq.removeEventListener("change", check);
    };
  }, []);
  useEffect(() => {
    if (!active || failed || level !== undefined) return;
    const el = host.current!;
    function onScroll() {
      const { top, height } = el.getBoundingClientRect();
      if (track !== undefined) {
        move(
          Math.min(
            1,
            Math.max(0, (innerHeight - top) / (innerHeight + height)),
          ),
        );
        return;
      }
      move(
        Math.max(
          0,
          Math.min(1, (innerHeight * 0.84 - top) / (innerHeight * 0.54)),
        ),
      );
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [active, failed, level, track]);
  const growth = level !== undefined;
  return (
    <div
      ref={host}
      className={
        track !== undefined
          ? "studio soloDesk"
          : growth
            ? "studio growDesk"
            : "studio"
      }
      role="img"
      aria-label={
        track !== undefined
          ? track
            ? "Meja digital dengan laptop dan grafik"
            : "Meja pengemasan produk"
          : growth
            ? "Meja usaha berkembang mengikuti pencapaian"
            : "Satu meja usaha terbagi menjadi ruang kerja produk fisik dan digital"
      }
    >
      {visible && !failed && active ? (
        <Safe fail={() => fail(true)}>
          <Studio
            track={track}
            progress={growth ? level / 6 : stage}
            growth={growth}
          />
        </Safe>
      ) : (
        <img
          className="picture blend"
          width={460}
          height={460}
          loading="lazy"
          alt=""
          src={
            "/art/" +
            (growth
              ? [
                  "desks3",
                  "products7",
                  "desks1",
                  "products2",
                  "desks0",
                  "desks2",
                  "people2",
                ][level]
              : "desks" + (track ?? 3)) +
            ".webp"
          }
        />
      )}
    </div>
  );
}

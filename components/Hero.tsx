"use client";
import { useEffect, useState, useRef, Component, type ReactNode } from "react";
import dynamic from "next/dynamic";
import {
  ArrowRight,
  CirclePlay,
  Clock3,
  Route,
  Rocket,
  Handshake,
} from "lucide-react";
import type { Catalog } from "@/lib/catalog";

import { event } from "./Tracking";
const Scene = dynamic(() => import("./Scene"), { ssr: false });
export class Safe extends Component<{ children: ReactNode; fail: () => void }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch() {
    this.props.fail();
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}
export function Artwork() {
  const art = useRef<HTMLDivElement>(null);
  const [show, setShow] = useState(false),
    [active, setActive] = useState(true),
    [ready, setReady] = useState(false);
  useEffect(() => {
    const el = art.current!,
      mq = matchMedia("(prefers-reduced-motion: reduce)");
    let timer = 0;
    function start() {
      setReady(false);
      setShow(false);
      clearTimeout(timer);
      if (
        mq.matches ||
        (navigator as Navigator & { connection?: { saveData: boolean } })
          .connection?.saveData
      )
        return;
      timer = window.setTimeout(() => {
        const ctx = document.createElement("canvas").getContext("webgl2");
        if (ctx) {
          ctx.getExtension("WEBGL_lose_context")?.loseContext();
          setShow(true);
        }
      }, 250);
    }
    function update() {
      if (mq.matches) return;
      const rect = el.getBoundingClientRect();
      const end = Math.max(
        1,
        rect.top + scrollY + rect.height * (innerWidth > 760 ? 0.62 : 0.19),
      );
      const t = Math.min(1, Math.max(0, scrollY / end));
      el.style.setProperty("--travel", String(t));
    }
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    start();
    mq.addEventListener("change", start);
    const io = new IntersectionObserver(([e]) => setActive(e.isIntersecting));
    io.observe(el);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      io.disconnect();
      clearTimeout(timer);
      mq.removeEventListener("change", start);
    };
  }, []);
  return (
    <div
      role="img"
      aria-label="Founder membawa laptop di antara paket kiriman dan tombol kode"
      className={"art " + (ready ? "ready" : "")}
      ref={art}
    >
      <div className="dots" />
      <div className="dots bottom" />
      <div className="flat disc" />
      <svg viewBox="0 0 800 800" className="inklines">
        <path
          d="M204 275l40 5 M215 236l39 21 M248 208l24 32"
          stroke="#141414"
          strokeWidth="10"
          strokeLinecap="round"
        />
      </svg>
      {["person", "parcel", "key", "arrow", "ink"].map((k, i) => (
        <img
          key={k}
          width={1254}
          height={1254}
          src={"/art/" + k + ".webp"}
          srcSet={"/art/" + k + "-sm.webp 680w, /art/" + k + ".webp 1254w"}
          sizes="(max-width: 760px) 320px, 800px"
          alt=""
          fetchPriority={i === 0 ? "high" : "auto"}
          className={(i < 3 ? "flat " : "") + k}
        />
      ))}
      {show && (
        <div className="webgl">
          <Safe fail={() => setReady(false)}>
            <Scene active={active} ready={setReady} />
          </Safe>
        </div>
      )}
    </div>
  );
}
export function Hero({
  data: h,
  count,
}: {
  data: Catalog["hero"][number];
  count?: number;
}) {
  return (
    <section className="wrap hero">
      <div className="intro">
        <h1>
          {h.title}
          <br />
          <span>
            {h.line}
            <b>.</b>
            <svg viewBox="0 0 460 33" preserveAspectRatio="none">
              <path
                fill="#ff5a1f"
                d="M3 27Q196 -11 425 7Q463 10 456 16Q344 10 284 16Q382 11 460 19Q220 10 64 30L102 23L15 32Z"
              />
            </svg>
          </span>
        </h1>
        <h2>{h.subtitle}</h2>
        <p>{h.body}</p>
        <div className="actions">
          <a
            className="btn"
            href="/assessment"
            onClick={() => event("hero_cta_click")}
          >
            Tes Potensi Gratis <ArrowRight />
          </a>
          <a className="btn outline" href="#partner">
            <CirclePlay />
            Coba Simulasi
          </a>
        </div>
        {count && (
          <a href="#peluang" className="ideaJump">
            Jelajahi {count} ide usaha <ArrowRight size={16} />
          </a>
        )}
      </div>
      <Artwork />
    </section>
  );
}
export function Strip() {
  return (
    <div className="strip">
      <div className="wrap">
        {[Clock3, Route, Rocket, Handshake].map((Icon, i) => (
          <div key={i}>
            <i>
              <Icon size={26} />
            </i>
            <div>
              <strong>
                {["32 Jam", "2 Jalur", "90 Hari", "Akses Industri"][i]}
              </strong>
              <span>
                {
                  [
                    "Pelatihan praktik",
                    "Bisnis fisik & digital",
                    "Rencana inkubasi",
                    "Jaringan mitra MAXY",
                  ][i]
                }
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

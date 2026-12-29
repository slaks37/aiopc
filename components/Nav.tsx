"use client";
import { usePathname } from "next/navigation";
import { useState, useEffect, useRef } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
export function Logo() {
  return (
    <a className="logo" href="/" aria-label="MAXY AI OPC">
      <img alt="MAXY Academy" src="/academy.png" width="339" height="122" />
      <span>AI OPC</span>
    </a>
  );
}
export default function Nav() {
  const path = usePathname(),
    [open, set] = useState(false),
    [drop, expand] = useState(false),
    [small, shrink] = useState(false),
    [hash, mark] = useState("");
  const head = useRef<HTMLElement>(null),
    trigger = useRef<HTMLButtonElement>(null),
    menu = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    function scroll() {
      shrink(scrollY > 50);
    }
    function update() {
      mark(location.hash);
    }
    function outside(e: PointerEvent) {
      if (!head.current?.contains(e.target as Node)) {
        set(false);
        expand(false);
      }
    }
    update();
    scroll();
    window.addEventListener("scroll", scroll);
    window.addEventListener("hashchange", update);
    document.addEventListener("pointerdown", outside);
    return () => {
      window.removeEventListener("scroll", scroll);
      window.removeEventListener("hashchange", update);
      document.removeEventListener("pointerdown", outside);
    };
  }, []);
  return (
    <header
      ref={head}
      className={small ? "small" : ""}
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          if (drop) {
            expand(false);
            trigger.current?.focus();
          } else {
            set(false);
            menu.current?.focus();
          }
        }
      }}
    >
      <div className="wrap bar">
        <Logo />
        <button
          className="hamb"
          ref={menu}
          onClick={() => set(!open)}
          aria-expanded={open}
          aria-label="Menu navigasi"
        >
          {open ? <X /> : <Menu />}
        </button>
        <nav
          className={open ? "opened" : ""}
          onClick={(e) => {
            if ((e.target as Element).closest("a")) {
              set(false);
              expand(false);
            }
          }}
        >
          {[
            "Beranda",
            "Program",
            "Jalur Bisnis",
            "Kurikulum",
            "AI Tools",
            "Mentoring",
            "FAQ",
          ].map((label, i) => {
            const href = [
              "/",
              "/program",
              "",
              "/#kurikulum",
              "/#tools",
              path === "/program" ? "/program#mentoring" : "/#mentoring",
              "/faq",
            ][i];
            return i === 2 ? (
              <div
                className="dropdown"
                key={label}
                onBlur={(e) => {
                  if (!e.currentTarget.contains(e.relatedTarget)) expand(false);
                }}
              >
                <button
                  className={
                    path.includes("business") || path.includes("commerce")
                      ? "active"
                      : ""
                  }
                  ref={trigger}
                  aria-expanded={drop}
                  onClick={() => expand(!drop)}
                >
                  {label}
                </button>
                {drop && (
                  <div>
                    <a href="/physical-commerce">AI Physical Commerce</a>
                    <a href="/digital-business">AI Digital Business</a>
                    <a href="/opportunities">Semua peluang</a>
                  </div>
                )}
              </div>
            ) : (
              <a
                key={label}
                className={
                  (
                    (path === "/" || path === "/program") &&
                    ["#kurikulum", "#tools", "#mentoring"].includes(hash)
                      ? href === path + hash
                      : href === path
                  )
                    ? "active"
                    : ""
                }
                href={href}
              >
                {label}
              </a>
            );
          })}
        </nav>
        <a className="btn" href="/registration">
          Daftar Minat <ArrowUpRight />
        </a>
      </div>
    </header>
  );
}

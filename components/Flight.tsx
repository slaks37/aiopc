"use client";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useRef } from "react";
import type { Group } from "three";
import { Parcel, Keycap, Bars, Workbook } from "./Props3D";

type Props = { ready: (v: boolean) => void };
const clamp = (t: number) => Math.max(0, Math.min(1, t));
function smooth(t: number) {
  t = clamp(t);
  return t * t * (3 - 2 * t);
}
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const bounds = (selector: string) =>
  document.querySelector(selector)?.getBoundingClientRect();

function Route({ ready }: Props) {
  const scene = useRef<Group>(null);
  const mouse = useRef([0, 0]);
  const { invalidate, gl } = useThree();
  useEffect(() => {
    const update = () => invalidate();
    const pointer = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || scrollY > innerHeight) return;
      mouse.current = [
        (2 * e.clientX) / innerWidth - 1,
        (2 * e.clientY) / innerHeight - 1,
      ];
      update();
    };
    const lost = () => ready(false);
    const restored = () => {
      ready(true);
      update();
    };
    const observer = new ResizeObserver(update);
    observer.observe(document.body);
    const changes = new MutationObserver(update);
    const main = document.getElementById("utama");
    if (main)
      changes.observe(main, {
        childList: true,
        subtree: true,
        attributes: true,
        attributeFilter: ["data-path", "aria-pressed", "open"],
      });
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("pointermove", pointer);
    gl.domElement.addEventListener("webglcontextlost", lost);
    gl.domElement.addEventListener("webglcontextrestored", restored);
    const id = requestAnimationFrame(restored);
    return () => {
      cancelAnimationFrame(id);
      observer.disconnect();
      changes.disconnect();
      window.removeEventListener("scroll", update);
      window.removeEventListener("pointermove", pointer);
      gl.domElement.removeEventListener("webglcontextlost", lost);
      gl.domElement.removeEventListener("webglcontextrestored", restored);
    };
  }, [invalidate, gl, ready]);
  useFrame(({ size }) => {
    const { width: w, height: h } = size;
    const children = scene.current!.children;
    for (const item of children) item.visible = false;
    function place(
      index: number,
      x: number,
      y: number,
      scale: number,
      rx: number,
      ry: number,
      rz: number,
    ) {
      if (y < -130 || y > h + 130 || scale <= 0) return;
      const obj = children[index];
      obj.visible = true;
      obj.position.set(x - w / 2, h / 2 - y, 0);
      obj.rotation.set(rx, ry, rz);
      obj.scale.setScalar(scale);
    }
    const art = bounds(".hero .art");
    const narrow = w <= 760;
    const diagram = bounds("#partner");
    const work = bounds(".workspace");
    const dest = [
      bounds(".trackgrid article:first-child .trackArt"),
      bounds(".trackgrid article:last-child .trackArt"),
    ];
    // Each object switches from the hero to the margin, then follows its own card.
    dest.forEach((card, i) => {
      if (!card || card.bottom < 0) return;
      const box = i === 0,
        sign = box ? -1 : 1;
      const stopX = card.left + card.width * (box ? 0.16 : 0.84);
      const stopY = card.top + card.height * 0.24;
      const dock = smooth((h * 0.85 - stopY) / (h * 0.37));
      const endScale = Math.min(card.width / 770, 0.68);
      const turns = scrollY / Math.max(530, h * 0.84);
      let x = stopX,
        y = stopY,
        scale = endScale,
        spin = 0;
      if (art) {
        const top = art.top + scrollY,
          unit = art.width / 800;
        const startY = art.top + unit * (box ? 155 : 553);
        const startX = art.left + unit * (box ? 133 : 688);
        const release = clamp(
          scrollY / Math.max(1, top + art.height * (narrow ? 0.28 : 0.71)),
        );
        const lift = smooth(release);
        const margin = narrow
          ? 34
          : Math.min(128, Math.max(44, (w - 1240) / 2, w * 0.069));
        let edge = box ? margin * 0.5 : w - margin * 0.5;
        let along = Math.min(0.52, margin / 226);

        const travelY =
          h * (box ? 0.42 : 0.59) +
          Math.sin(turns * 4 + i) * Math.min(44, h * 0.05);
        // Move into free space around the illustrations, clear of headlines and buttons.
        for (const selector of [
          ".torn",
          ".storyDesk .picture",
          "#jalur .studio",
        ]) {
          const anchor = bounds(selector);
          if (!anchor || (!narrow && !box && selector !== "#jalur .studio"))
            continue;
          const distance = (travelY - anchor.top) / anchor.height;
          const amplify =
            smooth(distance / 0.36) * smooth((1 - distance) / 0.36);
          if (!amplify) continue;
          const span = Math.min(103, anchor.width * 0.19);
          edge = mix(
            edge,
            box ? anchor.left + span * 0.19 : anchor.right - span * 0.19,
            amplify,
          );
          along = mix(along, span / 186, amplify);
        }
        // On desktop, cross beneath the headline, in the space above the statistics.
        const across =
          box && !narrow
            ? smooth((release - 0.49) / 0.43)
            : smooth((release - 0.12) / 0.77);
        const freeY =
          box && !narrow
            ? mix(
                mix(startY, art.bottom + 12, smooth(release / 0.49)),
                travelY,
                smooth((release - 0.92) / 0.08),
              )
            : mix(startY, travelY, lift);
        x = mix(mix(startX, edge, across), stopX, dock);
        y = mix(freeY, stopY, dock);
        scale = mix(
          mix(unit, along, smooth((release - 0.14) / 0.72)),
          endScale,
          dock,
        );
        spin = release * 3.6 + turns * 2.6;
        if (box) spin = release * 6.283 + turns * 3.7;
      }
      // Leave space for the interactive diagrams before landing on the two desks.
      if (diagram && work) {
        scale *= smooth(Math.max(diagram.top - y, y - work.bottom) / 112);
      }
      const settle = clamp((h * 0.48 - stopY) / h);
      const [mx, my] = mouse.current;
      const aim = art ? clamp(1 - scrollY / 400) : 0;
      const rest = box ? 0.61 : -0.22;
      const twist = box ? -spin : 0.85 * Math.sin(spin) * (1 - dock);
      place(
        i,
        x,
        y,
        scale,
        0.42 +
          0.08 * my * aim +
          Math.sin(spin) * 0.31 * (1 - dock) +
          settle * 0.45,
        rest + twist + 0.08 * mx * aim + settle * sign * 1.8,
        (box ? 0.13 : -0.31) +
          sign * 0.51 * Math.sin(spin * 0.76) * (1 - dock) +
          sign * settle * 0.65,
      );
    });
    // Lower illustrations have local motion, synchronized in the same camera.
    function local(
      index: number,
      selector: string,
      x: number,
      y: number,
      ratio: number,
      dx = 0,
      dy = 0,
    ) {
      const r = bounds(selector);
      if (!r || r.bottom < 0 || r.top > h) return;
      const t = clamp((h - r.top) / (h + r.height));
      const tilt = t - 0.5,
        isBox = [2, 3, 6, 9].includes(index);
      place(
        index,
        r.left + r.width * (x + dx * t),
        r.top + r.height * (y + dy * t) - Math.sin(t * Math.PI) * 14,
        Math.min(0.72, (r.width * ratio) / 180),
        0.4 + tilt * 0.81,
        (isBox ? 0.64 : -0.3) + tilt * (isBox ? 5 : 1.7),
        (isBox ? 0.15 : -0.27) + tilt * 1.7,
      );
    }
    local(
      11,
      ".trackgrid article:last-child .trackArt",
      0.11,
      0.72,
      0.19,
      0.08,
      -0.12,
    );
    const notebook = bounds(".workbook");
    const syllabus = bounds("#kurikulum");
    if (notebook && syllabus && notebook.top < h && notebook.bottom > 0) {
      const t = narrow
        ? clamp((h - notebook.top) / (h + notebook.height))
        : clamp((h - syllabus.top) / (h + syllabus.height));
      const open = smooth((t - 0.22) / 0.51);
      place(
        12,
        notebook.left + notebook.width * 0.5 + open * 32,
        notebook.top + notebook.height * 0.5,
        notebook.height / 258,
        0.35,
        -0.42 + 0.8 * t,
        -0.23 + 0.44 * t,
      );
      const cover = children[12].getObjectByName("cover");
      if (cover) cover.rotation.y = -open * 2.47;
    }
    local(2, ".town .picture", 0.09, 0.27, 0.21, 0.78, 0.51);
    local(3, '.stepSheet[data-path="0"] img', 0.79, 0.83, 0.52);
    local(4, '.stepSheet[data-path="1"] img', 0.79, 0.83, 0.52);
    local(5, ".milestones article:first-child img", 0.83, 0.31, 0.22);
    local(6, ".milestones article:nth-child(2) img", 0.19, 0.32, 0.23);
    local(7, ".milestones article:last-child img", 0.81, 0.32, 0.25);
    local(8, ".orange .picture", 0.86, 0.73, 0.23);
    local(
      9,
      '#peluang:has(.tabs button:first-child[aria-pressed="true"]) .catalog article:first-child img',
      0.17,
      0.28,
      0.24,
    );
    local(
      10,
      '#peluang:has(.tabs button:nth-child(2)[aria-pressed="true"]) .catalog article:first-child img',
      0.83,
      0.28,
      0.24,
    );
  });
  return (
    <group ref={scene}>
      {[
        Parcel,
        Keycap,
        Parcel,
        Parcel,
        Keycap,
        Keycap,
        Parcel,
        Bars,
        Keycap,
        Parcel,
        Keycap,
        Bars,
        Workbook,
      ].map((Model, i) => (
        <group key={i}>
          <Model />
        </group>
      ))}
    </group>
  );
}
export default function Flight({ ready }: Props) {
  return (
    <Canvas
      orthographic
      frameloop="demand"
      camera={{ position: [0, 0, 800], near: 1, far: 1600 }}
      dpr={[1, 1.35]}
      gl={{ alpha: true, antialias: true, powerPreference: "low-power" }}
    >
      <ambientLight intensity={1.38} />
      <directionalLight position={[-450, 680, 490]} intensity={2.1} />
      <Route ready={ready} />
    </Canvas>
  );
}

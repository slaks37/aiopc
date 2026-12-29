"use client";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useGLTF, useTexture } from "@react-three/drei";
import { useEffect, useRef, useMemo } from "react";
import * as T from "three";
function Models({ ready }: { ready: (v: boolean) => void }) {
  const { nodes } = useGLTF("/art/objects.glb");
  const [g, p] = useTexture(
    ["grain", "person"].map((s) => "/art/" + s + ".webp"),
  );
  const disc = useRef<T.Mesh>(null),
    human = useRef<T.Mesh>(null);
  const { gl, size } = useThree();
  const pos = useRef({ x: 0, y: 0, s: 0 });
  const [grain, person] = useMemo(
    () =>
      [g, p].map((source) => {
        const tex = source.clone();
        tex.colorSpace = T.SRGBColorSpace;
        if (source === g) {
          tex.wrapS = tex.wrapT = T.RepeatWrapping;
          tex.repeat.set(6, 10);
        }
        tex.needsUpdate = true;
        return tex;
      }),
    [g, p],
  );
  useEffect(
    () => () => {
      for (const tex of [grain, person]) tex.dispose();
    },
    [grain, person],
  );
  useEffect(() => {
    const el = gl.domElement;
    function move(e: PointerEvent) {
      if (e.pointerType === "mouse") {
        pos.current.x = (e.clientX / innerWidth) * 2 - 1;
        pos.current.y = (e.clientY / innerHeight) * 2 - 1;
      }
    }
    function reset() {
      pos.current.x = pos.current.y = 0;
    }
    function lost() {
      ready(false);
    }
    function scroll() {
      pos.current.s = Math.min(
        1,
        Math.max(
          0,
          window.scrollY /
            Math.max(
              1,
              el.getBoundingClientRect().top +
                window.scrollY +
                el.clientHeight * (innerWidth > 760 ? 0.62 : 0.19),
            ),
        ),
      );
    }
    scroll();
    window.addEventListener("resize", scroll);
    window.addEventListener("pointermove", move);
    window.addEventListener("scroll", scroll);
    document.addEventListener("pointerleave", reset);
    el.addEventListener("webglcontextlost", lost);
    const frame = requestAnimationFrame(() => ready(true));
    return () => {
      window.removeEventListener("resize", scroll);
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("scroll", scroll);
      document.removeEventListener("pointerleave", reset);
      el.removeEventListener("webglcontextlost", lost);
    };
  }, [gl, ready]);
  useFrame((_, dt) => {
    const { x, y, s } = pos.current;
    const ease = (v: number, n: number) => T.MathUtils.damp(v, n, 10, dt);
    disc.current!.rotation.y = ease(
      disc.current!.rotation.y,
      0.035 * x + 0.14 * s,
    );
    disc.current!.rotation.x = ease(disc.current!.rotation.x, 0.035 * (s + y));
    disc.current!.position.x = ease(
      disc.current!.position.x,
      -25 + 25 * s + x * 1.4,
    );
    disc.current!.position.y = ease(disc.current!.position.y, -20 - 46 * s);
    human.current!.position.y = ease(human.current!.position.y, -20 * s);
    human.current!.rotation.y = ease(
      human.current!.rotation.y,
      0.007 * x + 0.02 * s,
    );
  });
  return (
    <group scale={size.width / 800}>
      <mesh
        ref={disc}
        position={[-25, -20, -125]}
        geometry={(nodes.disc as T.Mesh).geometry}
      >
        <meshBasicMaterial map={grain} toneMapped={false} />
      </mesh>
      <mesh ref={human}>
        <planeGeometry args={[800, 800]} />
        <meshBasicMaterial
          map={person}
          transparent
          toneMapped={false}
          alphaTest={0.1}
        />
      </mesh>
    </group>
  );
}
export default function Scene({
  ready,
  active,
}: {
  ready: (v: boolean) => void;
  active: boolean;
}) {
  return (
    <Canvas
      frameloop={active ? "always" : "never"}
      orthographic
      camera={{ position: [0, 0, 800], near: 1, far: 1500 }}
      dpr={[1, 1.35]}
      gl={{ alpha: true, antialias: true, powerPreference: "low-power" }}
    >
      <ambientLight intensity={1.38} />
      <directionalLight position={[-450, 680, 490]} intensity={2.1} />
      <Models ready={ready} />
    </Canvas>
  );
}

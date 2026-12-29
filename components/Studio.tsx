"use client";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { RoundedBox } from "@react-three/drei";
import { useRef } from "react";
import * as T from "three";
type Vec = [number, number, number];
const steel = "#262424",
  orange = "#ff631e",
  lilac = "#bc91f0",
  wood = "#dca272";
function Block({
  p,
  d,
  c,
  r = 0.028,
}: {
  p: Vec;
  d: Vec;
  c: string;
  r?: number;
}) {
  return (
    <RoundedBox
      position={p}
      args={d}
      radius={Math.min(...d.map((n) => n / 3), r)}
      smoothness={2}
      castShadow
      receiveShadow
    >
      <meshStandardMaterial color={c} roughness={0.72} />
    </RoundedBox>
  );
}
function Parcel({ p, scale = 1 }: { p: Vec; scale?: number }) {
  return (
    <group position={p} scale={scale}>
      <Block p={[0, 0.42, 0]} d={[1.2, 0.84, 0.93]} c="#bd8050" />
      <Block p={[0, 0.422, 0]} d={[0.2, 0.855, 0.944]} c={orange} r={0.01} />
      <Block p={[0.32, 0.52, 0.47]} d={[0.35, 0.23, 0.01]} c="#fffcf2" />
      {[0, 1, 2, 3, 4].map((i) => (
        <Block
          key={i}
          p={[0.21 + i * 0.036, 0.51, 0.48]}
          d={[0.017, 0.08, 0.008]}
          c={steel}
        />
      ))}
    </group>
  );
}
function Laptop({ p }: { p: Vec }) {
  return (
    <group position={p} rotation={[0, -0.28, 0]}>
      <Block p={[0, 0.052, 0.27]} d={[1.6, 0.1, 1]} c="#999995" />
      <Block p={[0, 0.11, 0.12]} d={[1.38, 0.03, 0.49]} c={steel} />
      <Block p={[0, 0.11, 0.57]} d={[0.52, 0.02, 0.27]} c="#c7c7c7" />
      <group rotation={[-0.15, 0, 0]} position={[0, 0, -0.16]}>
        <Block p={[0, 0.58, 0]} d={[1.62, 1.11, 0.085]} c={steel} r={0.05} />
        <Block p={[0, 0.58, 0.05]} d={[1.49, 0.98, 0.02]} c="#fffaff" />
        <Block p={[-0.57, 0.58, 0.072]} d={[0.25, 0.95, 0.022]} c={lilac} />
        {[0.2, 0.41, 0.28, 0.57, 0.7].map((v, i) => (
          <Block
            key={i}
            p={[-0.28 + i * 0.21, 0.22 + v / 2, 0.08]}
            d={[0.13, v, 0.03]}
            c={i === 4 ? orange : "#8055cc"}
          />
        ))}
      </group>
    </group>
  );
}
function Bench({ digital }: { digital: boolean }) {
  return (
    <group>
      <Block
        p={[0, 0, 0]}
        d={[3, 0.2, 1.85]}
        c={digital ? "#fff8ee" : wood}
        r={0.06}
      />
      {[-1.31, 1.31].flatMap((x) =>
        [-0.74, 0.74].map((z) => (
          <Block
            key={x + "," + z}
            p={[x, -0.78, z]}
            d={[0.12, 1.5, 0.12]}
            c={steel}
          />
        )),
      )}
      {digital ? (
        <>
          <Laptop p={[-0.24, 0.1, -0.1]} />
          <group position={[1, 0.11, 0.36]} rotation={[0, -0.3, 0]}>
            <Block p={[0, 0.17, 0]} d={[0.65, 0.34, 0.63]} r={0.08} c={lilac} />
            {[-1, 1].map((i) => (
              <group
                key={i}
                position={[i * 0.12, 0.346, 0]}
                rotation={[0, 0, 0]}
              >
                {[-1, 1].map((j) => (
                  <group
                    key={j}
                    rotation={[0, -i * j * 0.73, 0]}
                    position={[0, 0, j * 0.054]}
                  >
                    <Block
                      p={[0, 0.005, 0]}
                      d={[0.035, 0.014, 0.155]}
                      c={steel}
                    />
                  </group>
                ))}
              </group>
            ))}
            <group rotation={[0, 0.24, 0]}>
              <Block p={[0, 0.35, 0]} d={[0.03, 0.015, 0.36]} c={steel} />
            </group>
          </group>
        </>
      ) : (
        <>
          <group rotation={[0, 0.32, 0]}>
            <Parcel p={[-0.54, 0.1, 0.18]} />
          </group>
          <Parcel p={[0.56, 0.1, -0.4]} scale={0.64} />
          <Block p={[0.86, 0.12, 0.39]} d={[0.8, 0.05, 0.68]} c="#fff" />
          {[0, 1, 2].map((i) => (
            <Block
              key={i}
              p={[0.8, 0.15, 0.22 + i * 0.1]}
              d={[0.5, 0.01, 0.03]}
              c="#777"
            />
          ))}
        </>
      )}
    </group>
  );
}
function Model({
  progress,
  growth,
  track,
}: {
  track?: number;
  progress: number;
  growth: boolean;
}) {
  const { size } = useThree();
  const a = useRef<T.Group>(null),
    b = useRef<T.Group>(null),
    extras = useRef<T.Group>(null),
    v = useRef(progress);
  useFrame((_, delta) => {
    const t = (v.current = T.MathUtils.damp(v.current, progress, 5, delta));
    if (track !== undefined) {
      const desk = track ? b.current! : a.current!;
      desk.rotation.y = (track ? 1 : -1) * (0.85 - 1.65 * t);
      desk.rotation.x = 0.16 - 0.28 * t;
      return;
    }
    a.current!.position.x = -1.84 - 0.18 * t;
    b.current!.position.x = 2.02 * t;
    a.current!.scale.setScalar(Math.max(0.001, Math.min(1, t * 0.98)));
    a.current!.rotation.y = 0.52 * t;
    b.current!.rotation.y = -0.34 * t + 0.18;
    extras.current!.scale.setScalar(Math.max(0.001, (t - 0.45) / 0.55));
  });
  const scale =
    track === undefined
      ? Math.min(size.width / 9.1, size.height / 4.6)
      : Math.min(size.width / 4.5, size.height / 4.4);
  return (
    <group scale={scale} rotation={[0.45, 0, 0]}>
      <group ref={a} visible={track !== 1}>
        <Bench digital={false} />
      </group>
      <group ref={b} visible={track !== 0}>
        <Bench digital />
      </group>
      <group
        ref={extras}
        visible={track === undefined}
        position={[0, -1.52, 0.48]}
      >
        {growth ? (
          <>
            <Parcel p={[-0.52, 0, 0]} scale={0.7} />
            <Parcel p={[-0.57, 0.59, 0]} scale={0.55} />
            <Parcel p={[0.33, 0, 0.42]} scale={0.72} />
          </>
        ) : (
          <Parcel p={[0, 0, 0.4]} scale={0.74} />
        )}
      </group>
      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, -1.55, 0]}
        receiveShadow
      >
        <planeGeometry args={[19, 13]} />
        <shadowMaterial opacity={0.085} />
      </mesh>
    </group>
  );
}
export default function Studio({
  progress,
  growth,
  track,
}: {
  track?: number;
  progress: number;
  growth: boolean;
}) {
  return (
    <Canvas
      shadows
      orthographic
      camera={{ position: [0, 0, 900], far: 2000 }}
      dpr={[1, 1.4]}
      gl={{ alpha: true, antialias: true }}
    >
      <ambientLight intensity={1.5} />
      <directionalLight
        position={[240, 500, 460]}
        intensity={2.4}
        castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-camera-left={-480}
        shadow-camera-right={480}
        shadow-camera-top={360}
        shadow-camera-bottom={-360}
        shadow-camera-far={1750}
        shadow-bias={-0.0005}
      />
      <Model track={track} progress={progress} growth={growth} />
    </Canvas>
  );
}

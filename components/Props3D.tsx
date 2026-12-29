import { RoundedBox, useTexture } from "@react-three/drei";
export function Parcel() {
  return (
    <>
      <RoundedBox args={[146, 105, 110]} radius={5} smoothness={2}>
        <meshStandardMaterial color="#dba575" />
      </RoundedBox>
      <RoundedBox args={[30, 107, 112]} radius={2} smoothness={2}>
        <meshStandardMaterial color="#ff600b" />
      </RoundedBox>
      {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
        <mesh key={i} position={[-56 + i * 4, -27, 55.6]}>
          <boxGeometry args={[(i % 3) + 1, 17, 1]} />
          <meshBasicMaterial color="#543324" />
        </mesh>
      ))}
      <mesh position={[0, 53.8, 0]}>
        <boxGeometry args={[142, 0.6, 1.6]} />
        <meshBasicMaterial color="#92512b" />
      </mesh>
    </>
  );
}
export function Keycap() {
  return (
    <>
      <RoundedBox args={[147, 137, 55]} radius={21} smoothness={4}>
        <meshStandardMaterial color="#c396fa" />
      </RoundedBox>
      <RoundedBox args={[135, 125, 16]} radius={7} position={[0, 0, 22]}>
        <meshStandardMaterial color="#d1acff" />
      </RoundedBox>
      {[
        [-38, 10, -0.78],
        [-38, -10, 0.78],
        [0, 0, -0.36],
        [38, 10, 0.78],
        [38, -10, -0.78],
      ].map(([x, y, r], i) => (
        <group key={i} position={[x, y, 31]} rotation={[0, 0, r]}>
          <RoundedBox args={[8, i === 2 ? 73 : 34, 5]} radius={2}>
            <meshBasicMaterial color="#18111d" />
          </RoundedBox>
        </group>
      ))}
    </>
  );
}
export function Bars() {
  return (
    <group>
      <RoundedBox args={[172, 18, 74]} radius={7} position={[0, -62, 0]}>
        <meshStandardMaterial color="#312843" />
      </RoundedBox>
      {[48, 90, 142].map((h, i) => (
        <RoundedBox
          key={i}
          args={[36, h, 48]}
          radius={6}
          position={[(i - 1) * 52, h / 2 - 53, 0]}
        >
          <meshStandardMaterial color={["#c5a0ff", "#9057ed", "#ff6016"][i]} />
        </RoundedBox>
      ))}
    </group>
  );
}

// Spiral workbook. The lid pivots at the binding as the syllabus moves past.
export function Workbook() {
  const logo = useTexture("/academy.png");
  return (
    <group>
      <RoundedBox args={[155, 181, 10]} radius={4} position={[0, 0, -10]}>
        <meshStandardMaterial color="#6b41ac" />
      </RoundedBox>
      <RoundedBox args={[148, 175, 16]} radius={4} position={[0, 0, 2]}>
        <meshStandardMaterial color="#fff9ed" />
      </RoundedBox>
      {Array.from({ length: 6 }, (_, i) => (
        <group key={i} position={[-44, 57 - i * 22, 11]}>
          <mesh>
            <boxGeometry args={[10, 10, 2]} />
            <meshStandardMaterial color={i % 2 ? "#ff5d15" : "#b291f4"} />
          </mesh>
          <mesh position={[55, 0, 0]}>
            <boxGeometry args={[80, 4, 2]} />
            <meshStandardMaterial color="#3b354b" />
          </mesh>
        </group>
      ))}
      <group name="cover" position={[-70, 0, 13]}>
        <group position={[70, 0, 0]}>
          <RoundedBox args={[154, 181, 6]} radius={2.8}>
            <meshStandardMaterial color="#c5a3ff" />
          </RoundedBox>
          <RoundedBox args={[114, 77, 3]} radius={1.4} position={[3, 24, 4]}>
            <meshStandardMaterial color="#fffaf7" />
          </RoundedBox>
          <mesh position={[-4, 39, 6]}>
            <planeGeometry args={[84, 30]} />
            <meshBasicMaterial map={logo} toneMapped={false} />
          </mesh>
          {[0, 1].map((i) => (
            <mesh key={i} position={[-9 * i, 14 - i * 12, 6]}>
              <boxGeometry args={[85 - 18 * i, 5, 2]} />
              <meshBasicMaterial color="#27232e" />
            </mesh>
          ))}
          <mesh position={[53, 0, 6]}>
            <boxGeometry args={[10, 181, 4]} />
            <meshStandardMaterial color="#ff6218" />
          </mesh>
        </group>
      </group>
      {Array.from({ length: 7 }, (_, i) => (
        <mesh
          key={i}
          position={[-72, i * 23 - 69, 2]}
          rotation={[Math.PI / 2, 0, 0]}
        >
          <torusGeometry args={[18, 3.4, 8, 24]} />
          <meshStandardMaterial color="#2d2730" />
        </mesh>
      ))}
    </group>
  );
}

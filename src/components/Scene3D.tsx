import { useEffect, useRef, useState, Suspense } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { MeshDistortMaterial, Icosahedron, Environment, Float } from "@react-three/drei";
import * as THREE from "three";

function Blob({
  size = 1.4,
  color = "#ff6a3d",
}: {
  size?: number;
  color?: string;
}) {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((state) => {
    if (!ref.current) return;
    const t = state.clock.getElapsedTime();
    ref.current.rotation.x = t * 0.12;
    ref.current.rotation.y = t * 0.18;
  });
  return (
    <Float speed={1.1} rotationIntensity={0.35} floatIntensity={0.9}>
      <Icosahedron ref={ref} args={[size, 4]}>
        <MeshDistortMaterial
          color={color}
          distort={0.5}
          speed={1.4}
          roughness={0.18}
          metalness={0.4}
          envMapIntensity={0.85}
        />
      </Icosahedron>
    </Float>
  );
}

function Pointer({
  size,
  offset,
}: {
  size: number;
  offset: [number, number, number];
}) {
  const ref = useRef<THREE.Group>(null);
  useFrame((state) => {
    if (!ref.current) return;
    const { x, y } = state.pointer;
    ref.current.rotation.y = THREE.MathUtils.lerp(ref.current.rotation.y, x * 0.3, 0.05);
    ref.current.rotation.x = THREE.MathUtils.lerp(ref.current.rotation.x, -y * 0.2, 0.05);
  });
  // Grubun KENDİSİ offset pozisyonuna taşınıyor, mesh ise grubun içinde (0,0,0)'da duruyor.
  // Böylece dönüş, topun kendi merkezinde gerçekleşiyor — sahne merkezi etrafında
  // yörüngeye girip kamera dışına kaymıyor.
  return (
    <group position={offset}>
      <group ref={ref}>
        <Blob size={size} />
      </group>
    </group>
  );
}

export function Scene3D({
  compact = false,
  distance = 6,
  overlay = "heavy",
  size = 1.3,
  offset = [1.6, 0.2, 0] as [number, number, number],
}: {
  compact?: boolean;
  distance?: number;
  overlay?: "heavy" | "light";
  size?: number;
  offset?: [number, number, number];
}) {
  const [ok, setOk] = useState(false);
  useEffect(() => setOk(true), []);
  if (!ok) return <div className="absolute inset-0" aria-hidden />;

  const gradient =
    overlay === "heavy"
      ? "linear-gradient(95deg, oklch(0.145 0.008 60) 0%, oklch(0.145 0.008 60 / 0.92) 25%, oklch(0.145 0.008 60 / 0.4) 55%, oklch(0.145 0.008 60 / 0.1) 80%, transparent 100%)"
      : "radial-gradient(ellipse at 60% 50%, transparent 0%, oklch(0.145 0.008 60 / 0.25) 55%, oklch(0.145 0.008 60 / 0.7) 100%)";

  return (
    <div className="absolute inset-0" aria-hidden>
      <Canvas
        camera={{ position: [0, 0, distance], fov: 40 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        dpr={[1, 1.75]}
        onCreated={({ gl }) => {
          const canvas = gl.domElement;
          // Tarayıcı GPU baskısı altında context'i "kaybettiğinde" (Context Lost),
          // preventDefault() çağrılmazsa tarayıcı otomatik geri yüklemeyi HİÇ denemez
          // ve sahne kalıcı olarak boş/görünmez kalır. Bu, topun "kaybolup geri gelmemesinin"
          // asıl sebebiydi.
          canvas.addEventListener("webglcontextlost", (e) => {
            e.preventDefault();
            console.warn("[Scene3D] WebGL context lost — attempting automatic restore.");
          });
          canvas.addEventListener("webglcontextrestored", () => {
            console.info("[Scene3D] WebGL context restored.");
          });
        }}
      >
        <color attach="background" args={["#0a0908"]} />
        <ambientLight intensity={0.3} />
        <directionalLight position={[5, 5, 5]} intensity={1.3} color="#ffb08a" />
        <directionalLight position={[-4, -2, -3]} intensity={0.5} color="#3b6ea5" />
        <Pointer size={size} offset={offset} />
        <Suspense fallback={null}>
          <Environment preset="sunset" />
        </Suspense>
        <fog attach="fog" args={["#0a0908", 6, 14]} />
      </Canvas>
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: gradient }}
      />
      {compact ? null : (
        <div
          className="absolute inset-0 pointer-events-none opacity-[0.06] mix-blend-overlay"
          style={{
            backgroundImage:
              "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/></filter><rect width='100%25' height='100%25' filter='url(%23n)'/></svg>\")",
          }}
        />
      )}
    </div>
  );
}

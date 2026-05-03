"use client";

import { useEffect, useState } from "react";
import { Canvas } from "@react-three/fiber";

function Robot() {
  return (
    <group position={[0, 0, 1]} scale={1.6}>
      <mesh position={[0, 0, 0]}>
        <sphereGeometry args={[0.58, 32, 32]} />
        <meshStandardMaterial color="#f5f7fa" roughness={0.35} metalness={0.08} />
      </mesh>

      <mesh position={[0, 0.9, 0]}>
        <boxGeometry args={[0.9, 0.68, 0.7]} />
        <meshStandardMaterial color="#ffffff" roughness={0.3} metalness={0.06} />
      </mesh>

      <mesh position={[0, 0.9, 0.36]}>
        <planeGeometry args={[0.58, 0.38]} />
        <meshStandardMaterial color="#0c1018" />
      </mesh>
    </group>
  );
}

export default function MascotScene() {
  // CRITICAL hydration fix: only render after client mount
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <div
      style={{
        position: "fixed",
        bottom: "20px",
        right: "20px",
        width: "220px",
        height: "220px",
        zIndex: 99999,
        background: "red",
        pointerEvents: "none",
      }}
    >
      <Canvas
        camera={{ position: [0, 0, 5], fov: 50 }}
        gl={{ alpha: true, antialias: true }}
        style={{ background: "transparent", pointerEvents: "none" }}
      >
        <ambientLight intensity={0.9} />
        <directionalLight position={[2, 2, 2]} intensity={1.2} />
        <pointLight position={[-2, 1, 3]} intensity={0.5} color="#66e0ff" />

        <Robot />

        {/* Debug guarantee: big visible yellow cube */}
        <mesh position={[0, -1.15, 1]} scale={1.2}>
          <boxGeometry args={[0.7, 0.7, 0.7]} />
          <meshBasicMaterial color="#ffeb00" />
        </mesh>
      </Canvas>
    </div>
  );
}

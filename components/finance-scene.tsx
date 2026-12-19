"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Float, MeshTransmissionMaterial, OrbitControls, Sphere, Torus } from "@react-three/drei";
import { Suspense, useRef } from "react";
import type { Group } from "three";

function OrbitalCore() {
  const group = useRef<Group>(null);
  useFrame((state, delta) => {
    if (group.current) {
      group.current.rotation.y += delta * 0.12;
      group.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.18) * 0.08;
    }
  });
  return (
    <group ref={group}>
      <Float speed={1.1} rotationIntensity={0.12} floatIntensity={0.2}>
        <Sphere args={[0.78, 64, 64]}>
          <MeshTransmissionMaterial
            backside
            samples={4}
            resolution={256}
            thickness={0.7}
            roughness={0.16}
            transmission={0.92}
            chromaticAberration={0.035}
            anisotropy={0.25}
            color="#a8f2d8"
          />
        </Sphere>
        <Torus args={[1.12, 0.012, 12, 120]} rotation={[0.9, 0.2, 0.35]}>
          <meshStandardMaterial color="#69cbb0" metalness={0.72} roughness={0.24} />
        </Torus>
        <Torus args={[1.32, 0.006, 8, 120]} rotation={[1.2, 0.8, -0.25]}>
          <meshStandardMaterial color="#a5b9e9" metalness={0.7} roughness={0.3} />
        </Torus>
      </Float>
    </group>
  );
}

function Scene() {
  return (
    <>
      <ambientLight intensity={1.2} />
      <directionalLight position={[3, 4, 5]} intensity={2.2} color="#e9fff7" />
      <pointLight position={[-3, -2, 2]} intensity={28} color="#51d8b0" />
      <pointLight position={[2, 2, -2]} intensity={16} color="#8da9ff" />
      <OrbitalCore />
    </>
  );
}

export default function FinanceScene() {
  return (
    <div className="finance-scene" aria-label="Subtle interactive three-dimensional glass financial orb">
      <Canvas camera={{ position: [0, 0, 4.2], fov: 38 }} dpr={[1, 1.5]}>
        <Suspense fallback={null}>
          <Scene />
          <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.18} />
        </Suspense>
      </Canvas>
      <span className="finance-scene-label">FINANCIAL CLARITY · IN MOTION</span>
    </div>
  );
}

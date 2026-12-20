"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Float, OrbitControls } from "@react-three/drei";
import { useMemo, useRef } from "react";
import * as THREE from "three";

function FlowRibbon({ color, points, speed = 1, width = 0.035 }: { color: string; points: [number, number, number][]; speed?: number; width?: number }) {
  const curve = useMemo(() => new THREE.CatmullRomCurve3(points.map((p) => new THREE.Vector3(...p))), [points]);
  const tube = useMemo(() => new THREE.TubeGeometry(curve, 100, width, 8, false), [curve, width]);
  const particle = useRef<THREE.Mesh>(null);
  const halo = useRef<THREE.Mesh>(null);
  useFrame(({ clock }) => {
    const t = (clock.getElapsedTime() * speed * 0.12) % 1;
    const point = curve.getPoint(t);
    if (particle.current) particle.current.position.copy(point);
    if (halo.current) halo.current.position.copy(point);
  });
  return (
    <group>
      <mesh geometry={tube}>
        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={1.7} metalness={0.45} roughness={0.24} />
      </mesh>
      <mesh ref={particle}>
        <sphereGeometry args={[0.075, 20, 20]} />
        <meshStandardMaterial color="#ffffff" emissive={color} emissiveIntensity={3} />
      </mesh>
      <mesh ref={halo}>
        <sphereGeometry args={[0.15, 16, 16]} />
        <meshBasicMaterial color={color} transparent opacity={0.12} />
      </mesh>
    </group>
  );
}

function DataBars() {
  const bars = useMemo(() => [0.55, 0.9, 0.72, 1.3, 1.05, 1.65, 1.42, 1.9, 1.58, 2.15], []);
  const refs = useRef<(THREE.Mesh | null)[]>([]);
  useFrame(({ clock }) => {
    refs.current.forEach((mesh, i) => {
      if (!mesh) return;
      const pulse = 1 + Math.sin(clock.getElapsedTime() * 1.35 + i * 0.55) * 0.045;
      mesh.scale.y = pulse;
    });
  });
  return (
    <group position={[-3.5, -0.8, -0.55]}>
      {bars.map((height, i) => (
        <mesh key={i} ref={(node) => { refs.current[i] = node; }} position={[i * 0.76, height / 2, 0]}>
          <boxGeometry args={[0.42, height, 0.48]} />
          <meshStandardMaterial color={i > 6 ? "#31cba1" : "#4b9fbd"} emissive={i > 6 ? "#0b805e" : "#1c6687"} emissiveIntensity={0.45} metalness={0.65} roughness={0.28} />
        </mesh>
      ))}
    </group>
  );
}

function SceneObjects() {
  const group = useRef<THREE.Group>(null);
  const points: [number, number, number][] = useMemo(() => [
    [-3.5, -0.15, 0.65], [-2.6, 0.35, 0.45], [-1.8, 0.05, 0.2],
    [-0.9, 0.9, 0.05], [0.1, 0.65, -0.1], [1.1, 1.45, 0.05],
    [2.1, 1.2, 0.15], [3.4, 2.05, 0.1],
  ], []);
  const expense: [number, number, number][] = useMemo(() => [
    [-3.5, -0.75, 0.15], [-2.5, -0.55, 0.1], [-1.5, -0.8, 0.1],
    [-0.5, -0.35, 0.05], [0.5, -0.5, 0.1], [1.5, -0.1, 0.15],
    [2.5, -0.2, 0.1], [3.4, 0.25, 0.1],
  ], []);
  useFrame(({ clock }) => {
    if (group.current) {
      group.current.rotation.y = Math.sin(clock.getElapsedTime() * 0.18) * 0.08;
      group.current.rotation.x = Math.sin(clock.getElapsedTime() * 0.13) * 0.025;
    }
  });
  return (
    <group ref={group}>
      <DataBars />
      <FlowRibbon color="#42e0b4" points={points} speed={1.05} width={0.045} />
      <FlowRibbon color="#e8b66d" points={expense} speed={0.72} width={0.026} />
      <mesh position={[3.4, 2.05, 0.1]}>
        <sphereGeometry args={[0.11, 24, 24]} />
        <meshStandardMaterial color="#dffff5" emissive="#3ce2b2" emissiveIntensity={2.5} />
      </mesh>
      <Float speed={1.4} rotationIntensity={0.22} floatIntensity={0.3}>
        <mesh position={[2.4, 2.25, 0.25]}>
          <octahedronGeometry args={[0.22, 0]} />
          <meshStandardMaterial color="#c5f7e8" emissive="#2ac69a" emissiveIntensity={0.8} metalness={0.7} roughness={0.2} />
        </mesh>
      </Float>
      <gridHelper args={[10, 22, "#176a93", "#12345b"]} position={[0, -0.92, 0]} />
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.94, 0]}>
        <planeGeometry args={[11, 5]} />
        <meshStandardMaterial color="#0b2444" transparent opacity={0.34} metalness={0.15} roughness={0.8} />
      </mesh>
    </group>
  );
}

export default function Cashflow3DScene() {
  return (
    <div className="cashflow-3d-canvas" role="img" aria-label="Interactive animated three-dimensional cashflow chart showing income and expense streams, data bars and moving forecast particles">
      <div className="cashflow-3d-hud"><span>INTERACTIVE 3D CASHFLOW</span><b>● ANIMATED</b></div>
      <Canvas dpr={[1, 1.7]} camera={{ position: [0, 3.2, 8.6], fov: 39 }} gl={{ alpha: true, antialias: true }}>
        <color attach="background" args={["#06132b"]} />
        <fog attach="fog" args={["#06132b", 9, 17]} />
        <ambientLight intensity={1.45} />
        <directionalLight position={[4, 7, 5]} intensity={2.3} color="#ffffff" />
        <pointLight position={[-3, 3, 3]} intensity={24} color="#42dcb2" distance={9} />
        <pointLight position={[3, 2, -2]} intensity={18} color="#5b9bc7" distance={8} />
        <SceneObjects />
        <OrbitControls enablePan={false} enableZoom={false} minPolarAngle={Math.PI / 2.8} maxPolarAngle={Math.PI / 2.05} autoRotate autoRotateSpeed={0.35} />
      </Canvas>
      <div className="cashflow-3d-caption"><span>INCOME STREAM</span><i /><span>EXPENSE STREAM</span><i /><span>PROJECTED MOMENTUM</span></div>
    </div>
  );
}

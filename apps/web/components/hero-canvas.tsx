"use client";

import { Float, MeshDistortMaterial, Sphere, Stars } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";

function Orb({
  position,
  color
}: {
  position: [number, number, number];
  color: string;
}) {
  return (
    <Float speed={1.4} rotationIntensity={0.8} floatIntensity={1.4}>
      <Sphere args={[1, 64, 64]} position={position} scale={1.4}>
        <MeshDistortMaterial color={color} distort={0.38} speed={2.2} roughness={0.05} metalness={0.25} />
      </Sphere>
    </Float>
  );
}

export function HeroCanvas() {
  return (
    <div className="absolute inset-0">
      <Canvas camera={{ position: [0, 0, 8], fov: 50 }}>
        <ambientLight intensity={0.8} />
        <directionalLight position={[4, 4, 3]} intensity={2.4} />
        <Stars radius={80} depth={30} count={1800} factor={3} fade speed={0.7} />
        <Orb position={[-2.4, 0.5, 0]} color="#39c5bb" />
        <Orb position={[2.1, -0.6, -0.8]} color="#7266ff" />
        <Orb position={[0.1, 1.8, -1.2]} color="#f49a62" />
      </Canvas>
    </div>
  );
}

"use client";

import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  OrbitControls,
  MeshDistortMaterial,
  Sparkles,
  Float,
  Environment,
} from "@react-three/drei";
import * as THREE from "three";

function OrbitalRing({
  radius,
  tubeRadius,
  color,
  opacity,
  rotationX,
  rotationY,
  rotationZ,
  speed,
}: {
  radius: number;
  tubeRadius: number;
  color: string;
  opacity: number;
  rotationX: number;
  rotationY: number;
  rotationZ: number;
  speed: number;
}) {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.z = state.clock.elapsedTime * speed;
    }
  });
  return (
    <mesh ref={ref} rotation={[rotationX, rotationY, rotationZ]}>
      <torusGeometry args={[radius, tubeRadius, 2, 120]} />
      <meshBasicMaterial color={color} transparent opacity={opacity} />
    </mesh>
  );
}

function FloatingDots() {
  const ref = useRef<THREE.Points>(null);
  const positions = useMemo(() => {
    const arr = new Float32Array(600);
    for (let i = 0; i < 200; i++) {
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      const r = 2.2 + Math.random() * 1.8;
      arr[i * 3]     = r * Math.sin(phi) * Math.cos(theta);
      arr[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      arr[i * 3 + 2] = r * Math.cos(phi);
    }
    return arr;
  }, []);

  useFrame((_, delta) => {
    if (ref.current) {
      ref.current.rotation.y -= delta * 0.04;
      ref.current.rotation.x -= delta * 0.01;
    }
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.022}
        color="#a78bfa"
        transparent
        opacity={0.7}
        sizeAttenuation
      />
    </points>
  );
}

function CoreSphere() {
  const glowRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (glowRef.current) {
      glowRef.current.rotation.y = state.clock.elapsedTime * 0.08;
      glowRef.current.rotation.z = state.clock.elapsedTime * 0.04;
    }
  });

  return (
    <Float speed={1.2} rotationIntensity={0.2} floatIntensity={0.4}>
      {/* Main distorted orb */}
      <mesh>
        <sphereGeometry args={[1.35, 128, 128]} />
        <MeshDistortMaterial
          color="#5b5bd6"
          distort={0.28}
          speed={1.8}
          roughness={0.05}
          metalness={0.9}
          transparent
          opacity={0.92}
          envMapIntensity={1.2}
        />
      </mesh>

      {/* Inner glow */}
      <mesh>
        <sphereGeometry args={[1.3, 32, 32]} />
        <meshBasicMaterial color="#6366f1" transparent opacity={0.12} side={THREE.BackSide} />
      </mesh>

      {/* Outer wireframe halo */}
      <mesh ref={glowRef}>
        <sphereGeometry args={[1.55, 32, 32]} />
        <meshBasicMaterial color="#4f46e5" transparent opacity={0.06} side={THREE.BackSide} wireframe />
      </mesh>

      <Sparkles count={60} scale={3.8} size={1.2} speed={0.4} opacity={0.5} color="#c4b5fd" />

      <OrbitalRing radius={1.9}  tubeRadius={0.007} color="#6366f1" opacity={0.55} rotationX={Math.PI / 2}  rotationY={0}           rotationZ={0} speed={0.18}  />
      <OrbitalRing radius={2.1}  tubeRadius={0.005} color="#8b5cf6" opacity={0.35} rotationX={Math.PI / 3}  rotationY={0.4}         rotationZ={0} speed={-0.12} />
      <OrbitalRing radius={2.35} tubeRadius={0.004} color="#3b82f6" opacity={0.25} rotationX={-Math.PI / 4} rotationY={Math.PI / 5} rotationZ={0} speed={0.08}  />
    </Float>
  );
}

export function AnimatedSphere() {
  return (
    <Canvas
      camera={{ position: [0, 0, 5], fov: 42 }}
      gl={{ antialias: true, alpha: true }}
      dpr={[1, 2]}
    >
      <ambientLight intensity={0.4} />
      <pointLight position={[ 4,  4,  4]} intensity={2.5} color="#6366f1" />
      <pointLight position={[-4, -3,  4]} intensity={1.5} color="#0052ff" />
      <pointLight position={[ 0,  4, -4]} intensity={1.0} color="#8b5cf6" />
      <pointLight position={[ 4, -4,  0]} intensity={0.8} color="#06b6d4" />

      <Environment preset="city" />
      <CoreSphere />
      <FloatingDots />

      <OrbitControls
        enableZoom={false}
        enablePan={false}
        autoRotate
        autoRotateSpeed={1.2}
        enableDamping
        dampingFactor={0.06}
        minPolarAngle={Math.PI / 4}
        maxPolarAngle={(3 * Math.PI) / 4}
      />
    </Canvas>
  );
}

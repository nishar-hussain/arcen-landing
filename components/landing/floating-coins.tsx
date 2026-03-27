"use client";

import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  OrbitControls,
  Float,
  Environment,
  Text,
  MeshTransmissionMaterial,
  MeshDistortMaterial,
} from "@react-three/drei";
import * as THREE from "three";

// Reusable 3D Text that pops slightly to look stamped/embossed
function EmbossedText({ text, color, scale = 1, yOffset = 0.16 }: { text: string; color: string; scale?: number; yOffset?: number }) {
  return (
    <group position={[0, yOffset, 0]} rotation={[-Math.PI / 2, 0, 0]} scale={scale}>
      <Text
        fontSize={0.65}
        color={color}
        font="https://fonts.gstatic.com/s/inter/v12/UcCO3FwrK3iLTeHuS_fvQtMwCp50KnMw2boKoduKmMEVuLyfMZhrib2Bg-4.ttf"
        anchorX="center"
        anchorY="middle"
        fontWeight={900}
        outlineWidth={0.02}
        outlineColor={color}
      >
        {text}
      </Text>
    </group>
  );
}

// 3D Ethereum Diamond
function EthLogo() {
  return (
    <group position={[0, 0, 0]}>
      {/* Top half */}
      <mesh position={[0, 0.45, 0]} rotation={[0, Math.PI / 4, 0]} castShadow>
        <coneGeometry args={[0.5, 0.7, 4]} />
        <meshStandardMaterial color="#3b82f6" metalness={0.8} roughness={0.2} />
      </mesh>
      {/* Bottom half */}
      <mesh position={[0, -0.15, 0]} rotation={[Math.PI, Math.PI / 4, 0]} castShadow>
        <coneGeometry args={[0.5, 0.5, 4]} />
        <meshStandardMaterial color="#1e3a8a" metalness={0.8} roughness={0.2} />
      </mesh>
    </group>
  );
}

// 3D USDC Logo (Ring + Dollar)
function UsdcLogo() {
  return (
    <group position={[0, 0.16, 0]} rotation={[-Math.PI / 2, 0, 0]}>
      <mesh castShadow>
        <torusGeometry args={[0.45, 0.12, 16, 32]} />
        <meshStandardMaterial color="white" metalness={0.2} roughness={0.1} />
      </mesh>
      <Text
        position={[0, 0, 0]}
        fontSize={0.8}
        color="white"
        font="https://fonts.gstatic.com/s/inter/v12/UcCO3FwrK3iLTeHuS_fvQtMwCp50KnMw2boKoduKmMEVuLyfMZhrib2Bg-4.ttf"
        anchorX="center"
        anchorY="middle"
        fontWeight={900}
      >
        $
      </Text>
    </group>
  );
}

// 3D Star for Uniswap
function UnicornStar() {
  return (
    <group position={[0, 0.2, 0]} rotation={[-Math.PI / 2, 0, 0]}>
      <mesh castShadow rotation={[0, 0, Math.PI / 4]}>
        <boxGeometry args={[0.8, 0.2, 0.1]} />
        <meshStandardMaterial color="#fdf2f8" emissive="#fbcfe8" metalness={0.5} roughness={0.2} />
      </mesh>
      <mesh castShadow rotation={[0, 0, -Math.PI / 4]}>
        <boxGeometry args={[0.8, 0.2, 0.1]} />
        <meshStandardMaterial color="#fdf2f8" emissive="#fbcfe8" metalness={0.5} roughness={0.2} />
      </mesh>
      <Text
        position={[0, -0.5, 0]}
        fontSize={0.3}
        color="white"
        font="https://fonts.gstatic.com/s/inter/v12/UcCO3FwrK3iLTeHuS_fvQtMwCp50KnMw2boKoduKmMEVuLyfMZhrib2Bg-4.ttf"
        anchorX="center"
        anchorY="middle"
        fontWeight={900}
      >
        UNI
      </Text>
    </group>
  );
}

function Coin({
  type,
  color,
  position,
  rotation,
  floatSpeed = 2,
}: {
  type: "ETH" | "OP" | "USDC" | "UNI";
  color: string;
  position: [number, number, number];
  rotation: [number, number, number];
  floatSpeed?: number;
}) {
  return (
    <Float speed={floatSpeed} rotationIntensity={0.8} floatIntensity={1.2} floatingRange={[-0.2, 0.2]}>
      <group position={position} rotation={rotation}>
        {/* Base Coin */}
        <mesh castShadow receiveShadow>
          <cylinderGeometry args={[1, 1, 0.3, 32]} />
          <meshPhysicalMaterial
            color={color}
            metalness={0.7}
            roughness={0.15}
            clearcoat={1}
            clearcoatRoughness={0.05}
          />
        </mesh>
        
        {/* Front Logo / Decal */}
        {type === "ETH" && <EthLogo />}
        {type === "USDC" && <UsdcLogo />}
        {type === "OP" && <EmbossedText text="OP" color="white" scale={1.2} />}
        {type === "UNI" && <UnicornStar />}
        
        {/* Back Face Logo for when it rotates around */}
        {type === "ETH" && (
          <group position={[0, 0, 0]} rotation={[Math.PI, 0, 0]}>
            <EthLogo />
          </group>
        )}
        {type === "USDC" && (
          <group position={[0, 0, 0]} rotation={[Math.PI, 0, 0]}>
            <UsdcLogo />
          </group>
        )}
        {type === "OP" && <EmbossedText text="OP" color="white" scale={1.2} yOffset={-0.16} />}
        {type === "UNI" && (
          <group position={[0, 0, 0]} rotation={[Math.PI, 0, 0]}>
            <UnicornStar />
          </group>
        )}
      </group>
    </Float>
  );
}

function LiquidSplash() {
  return (
    <Float speed={1.5} rotationIntensity={1.5} floatIntensity={0.5}>
      <mesh position={[0, 0, -0.5]}>
        <sphereGeometry args={[1.8, 64, 64]} />
        <MeshDistortMaterial
          color="#10b981" // Emerald green liquid
          envMapIntensity={0.4}
          clearcoat={0.5}
          clearcoatRoughness={0.3}
          metalness={0.1}
          roughness={0.3}
          distort={0.7}
          speed={3}
          transmission={0.8}
          thickness={1.5}
        />
      </mesh>
    </Float>
  );
}

function FloatingScene() {
  const groupRef = useRef<THREE.Group>(null);
  
  useFrame((state) => {
    if (groupRef.current) {
        groupRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.2) * 0.15;
        groupRef.current.rotation.x = Math.cos(state.clock.elapsedTime * 0.15) * 0.1;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Liquid Core */}
      <LiquidSplash />

      {/* Coins */}
      {/* Top: Ethereum (Silver coin, blue diamond) */}
      <Coin
        type="ETH"
        color="#e2e8f0" // Silver
        position={[0, 1.8, 0.5]}
        rotation={[Math.PI / 5, 0, Math.PI / 10]}
        floatSpeed={2.2}
      />
      {/* Left: Optimism (Red coin, white OP) */}
      <Coin
        type="OP"
        color="#ef4444" // OP Red
        position={[-1.7, 0.3, 0.9]}
        rotation={[Math.PI / 4, Math.PI / 6, -Math.PI / 6]}
        floatSpeed={1.8}
      />
      {/* Right: USDC (Blue coin, white logo) */}
      <Coin
        type="USDC"
        color="#0ea5e9" // USDC Blue
        position={[1.5, 0.6, 0.3]}
        rotation={[-Math.PI / 6, -Math.PI / 5, Math.PI / 8]}
        floatSpeed={2.5}
      />
      {/* Bottom: Uniswap (Magenta coin, white star/text) */}
      <Coin
        type="UNI"
        color="#ec4899" // UNI Pink
        position={[0.3, -1.8, 0.7]}
        rotation={[-Math.PI / 5, Math.PI / 12, -Math.PI / 12]}
        floatSpeed={2.0}
      />
    </group>
  );
}

export function FloatingCoins() {
  return (
    <Canvas
      camera={{ position: [0, 0, 7.5], fov: 42 }}
      gl={{ antialias: true, alpha: true }}
    >
      <ambientLight intensity={0.6} />
      <directionalLight position={[10, 15, 10]} intensity={2} color="#ffffff" castShadow />
      <directionalLight position={[-10, -10, -10]} intensity={1} color="#10b981" />
      <pointLight position={[0, 0, 5]} intensity={1} color="#ffffff" />
      
      <Environment preset="studio" />
      
      <FloatingScene />
      
      <OrbitControls
        enableZoom={false}
        enablePan={false}
        autoRotate={false}
        enableDamping
        dampingFactor={0.05}
      />
    </Canvas>
  );
}

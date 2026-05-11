"use client";

import { useRef, useMemo, useEffect, useState } from "react";

// Lazy-load Three.js only after the component is visible to avoid blocking LCP
let threeLoaded = false;
let CanvasComponent: any = null;
let useFrameHook: any = null;
let OrbitControlsComp: any = null;
let MeshDistortMaterialComp: any = null;
let SparklesComp: any = null;
let FloatComp: any = null;
let EnvironmentComp: any = null;
let THREELib: any = null;

async function loadThree() {
  if (threeLoaded) return;
  const [fiber, drei, three] = await Promise.all([
    import("@react-three/fiber"),
    import("@react-three/drei"),
    import("three"),
  ]);
  CanvasComponent = fiber.Canvas;
  useFrameHook = fiber.useFrame;
  OrbitControlsComp = drei.OrbitControls;
  MeshDistortMaterialComp = drei.MeshDistortMaterial;
  SparklesComp = drei.Sparkles;
  FloatComp = drei.Float;
  EnvironmentComp = drei.Environment;
  THREELib = three;
  threeLoaded = true;
}

// --- Inner scene components (only rendered after Three.js is loaded) ---

function OrbitalRing({ radius, tubeRadius, color, opacity, rotationX, rotationY, rotationZ, speed }: {
  radius: number; tubeRadius: number; color: string; opacity: number;
  rotationX: number; rotationY: number; rotationZ: number; speed: number;
}) {
  const ref = useRef<any>(null);
  useFrameHook?.((state: any) => {
    if (ref.current) ref.current.rotation.z = state.clock.elapsedTime * speed;
  });
  return (
    <mesh ref={ref} rotation={[rotationX, rotationY, rotationZ]}>
      <torusGeometry args={[radius, tubeRadius, 2, 80]} />
      <meshBasicMaterial color={color} transparent opacity={opacity} />
    </mesh>
  );
}

function FloatingDots() {
  const ref = useRef<any>(null);
  const positions = useMemo(() => {
    const arr = new Float32Array(450); // reduced from 600
    for (let i = 0; i < 150; i++) { // reduced from 200
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      const r = 2.2 + Math.random() * 1.8;
      arr[i * 3]     = r * Math.sin(phi) * Math.cos(theta);
      arr[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      arr[i * 3 + 2] = r * Math.cos(phi);
    }
    return arr;
  }, []);

  useFrameHook?.((_: any, delta: number) => {
    if (ref.current) {
      ref.current.rotation.y -= delta * 0.04;
      ref.current.rotation.x -= delta * 0.01;
    }
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.022} color="#a78bfa" transparent opacity={0.7} sizeAttenuation />
    </points>
  );
}

function CoreSphere() {
  const glowRef = useRef<any>(null);
  useFrameHook?.((state: any) => {
    if (glowRef.current) {
      glowRef.current.rotation.y = state.clock.elapsedTime * 0.08;
      glowRef.current.rotation.z = state.clock.elapsedTime * 0.04;
    }
  });

  return (
    <FloatComp speed={1.2} rotationIntensity={0.2} floatIntensity={0.4}>
      <mesh>
        <sphereGeometry args={[1.35, 64, 64]} /> {/* reduced from 128,128 */}
        <MeshDistortMaterialComp
          color="#5b5bd6" distort={0.28} speed={1.8}
          roughness={0.05} metalness={0.9} transparent opacity={0.92} envMapIntensity={1.2}
        />
      </mesh>
      <mesh>
        <sphereGeometry args={[1.3, 24, 24]} />
        <meshBasicMaterial color="#6366f1" transparent opacity={0.12} side={THREELib?.BackSide} />
      </mesh>
      <mesh ref={glowRef}>
        <sphereGeometry args={[1.55, 24, 24]} />
        <meshBasicMaterial color="#4f46e5" transparent opacity={0.06} side={THREELib?.BackSide} wireframe />
      </mesh>
      <SparklesComp count={40} scale={3.8} size={1.2} speed={0.4} opacity={0.5} color="#c4b5fd" />
      <OrbitalRing radius={1.9}  tubeRadius={0.007} color="#6366f1" opacity={0.55} rotationX={Math.PI / 2}  rotationY={0}           rotationZ={0} speed={0.18}  />
      <OrbitalRing radius={2.1}  tubeRadius={0.005} color="#8b5cf6" opacity={0.35} rotationX={Math.PI / 3}  rotationY={0.4}         rotationZ={0} speed={-0.12} />
      <OrbitalRing radius={2.35} tubeRadius={0.004} color="#3b82f6" opacity={0.25} rotationX={-Math.PI / 4} rotationY={Math.PI / 5} rotationZ={0} speed={0.08}  />
    </FloatComp>
  );
}

function Scene() {
  return (
    <>
      <ambientLight intensity={0.4} />
      <pointLight position={[ 4,  4,  4]} intensity={2.5} color="#6366f1" />
      <pointLight position={[-4, -3,  4]} intensity={1.5} color="#0052ff" />
      <pointLight position={[ 0,  4, -4]} intensity={1.0} color="#8b5cf6" />
      <pointLight position={[ 4, -4,  0]} intensity={0.8} color="#06b6d4" />
      <EnvironmentComp preset="city" />
      <CoreSphere />
      <FloatingDots />
      <OrbitControlsComp
        enableZoom={false} enablePan={false}
        autoRotate autoRotateSpeed={1.2}
        enableDamping dampingFactor={0.06}
        minPolarAngle={Math.PI / 4} maxPolarAngle={(3 * Math.PI) / 4}
      />
    </>
  );
}

export function AnimatedSphere() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);
  const [Canvas, setCanvas] = useState<any>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          observer.disconnect();
          loadThree().then(() => {
            setCanvas(() => CanvasComponent);
            setReady(true);
          });
        }
      },
      { rootMargin: "200px" } // start loading 200px before visible
    );
    if (containerRef.current) observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={containerRef} style={{ width: "100%", height: "100%" }}>
      {ready && Canvas ? (
        <Canvas
          camera={{ position: [0, 0, 5], fov: 42 }}
          gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
          dpr={[1, 1.5]} // reduced from [1,2] — saves GPU memory on retina
        >
          <Scene />
        </Canvas>
      ) : (
        // Placeholder glow while Three.js loads — no layout shift
        <div
          className="w-full h-full flex items-center justify-center"
          aria-hidden="true"
        >
          <div
            className="w-[400px] h-[400px] rounded-full opacity-20 animate-pulse"
            style={{ background: "radial-gradient(circle, #6366f1 0%, #1a1a2e 70%)" }}
          />
        </div>
      )}
    </div>
  );
}

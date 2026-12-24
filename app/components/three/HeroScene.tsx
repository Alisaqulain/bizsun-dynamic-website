"use client";

import { Suspense, useRef, useState, useEffect } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Float, Sparkles, Torus, RoundedBox, PerformanceMonitor } from "@react-three/drei";
import * as THREE from "three";

/**
 * Performance notes:
 * - Uses meshPhysicalMaterial instead of MeshTransmissionMaterial (which re-renders the scene every frame).
 * - No <Environment> (it downloaded a large HDR from a CDN); lights are tuned to compensate.
 * - Rendering pauses when the tab is hidden; resolution adapts via PerformanceMonitor.
 */
function BackgroundSceneContent() {
  const group = useRef<THREE.Group>(null);
  const { pointer } = useThree();

  useFrame(() => {
    if (!group.current) return;
    group.current.rotation.y = THREE.MathUtils.lerp(group.current.rotation.y, pointer.x * 0.08, 0.03);
    group.current.rotation.x = THREE.MathUtils.lerp(group.current.rotation.x, -pointer.y * 0.05, 0.03);
  });

  return (
    <group ref={group}>
      <Float speed={1.2} floatIntensity={0.5}>
        <mesh position={[2.5, 0.5, -1]}>
          <sphereGeometry args={[0.9, 32, 32]} />
          <meshPhysicalMaterial
            color="#64CB71"
            roughness={0.1}
            metalness={0.1}
            clearcoat={1}
            clearcoatRoughness={0.1}
            transparent
            opacity={0.55}
            emissive="#1f5a27"
            emissiveIntensity={0.25}
          />
        </mesh>
      </Float>
      <Float speed={1.5} floatIntensity={0.4}>
        <mesh position={[-2.8, -0.8, -0.5]}>
          <sphereGeometry args={[0.5, 24, 24]} />
          <meshPhysicalMaterial color="#E8F5E9" roughness={0.12} clearcoat={1} transparent opacity={0.45} />
        </mesh>
      </Float>
      <Float speed={2} floatIntensity={0.35}>
        <Torus args={[1.4, 0.025, 12, 64]} position={[-1.5, 1.2, -2]} rotation={[Math.PI / 3, 0.5, 0]}>
          <meshStandardMaterial color="#FF9000" metalness={0.5} roughness={0.25} emissive="#FF9000" emissiveIntensity={0.35} />
        </Torus>
      </Float>
      <Float speed={1.8} floatIntensity={0.3}>
        <Torus args={[0.8, 0.02, 12, 48]} position={[3, -1, -1.5]} rotation={[0, Math.PI / 4, Math.PI / 6]}>
          <meshStandardMaterial color="#C0C0C0" metalness={0.5} roughness={0.3} emissive="#666666" emissiveIntensity={0.3} />
        </Torus>
      </Float>
      <Float speed={1} floatIntensity={0.25}>
        <group position={[1, -1.5, -0.8]}>
          {[0, 1, 2, 3].map((i) => (
            <RoundedBox key={i} args={[1.2 - i * 0.2, 0.1, 1.2 - i * 0.2]} radius={0.02} smoothness={2} position={[0, i * 0.15, 0]}>
              <meshStandardMaterial color={i % 2 ? "#64CB71" : "#FAFAF8"} metalness={0.3} roughness={0.4} transparent opacity={0.7} />
            </RoundedBox>
          ))}
        </group>
      </Float>
      <Sparkles count={60} scale={12} size={1.2} speed={0.15} color="#64CB71" opacity={0.35} />
      <Sparkles count={24} scale={10} size={2} speed={0.1} color="#FF9000" opacity={0.2} />
    </group>
  );
}

export default function HeroScene() {
  // This component is loaded with ssr:false, so `window` is always available here.
  const [maxDpr] = useState(() => Math.min(window.devicePixelRatio || 1, 1.5));
  const [dpr, setDpr] = useState(maxDpr);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const onVis = () => setVisible(document.visibilityState === "visible");
    document.addEventListener("visibilitychange", onVis);
    return () => document.removeEventListener("visibilitychange", onVis);
  }, []);

  return (
    <Canvas
      dpr={dpr}
      frameloop={visible ? "always" : "never"}
      camera={{ position: [0, 0, 6], fov: 50 }}
      gl={{ antialias: false, alpha: true, powerPreference: "high-performance", stencil: false }}
      style={{ background: "transparent" }}
    >
      <PerformanceMonitor
        onDecline={() => setDpr(1)}
        onIncline={() => setDpr(maxDpr)}
        flipflops={3}
        onFallback={() => setDpr(0.75)}
      />
      <ambientLight intensity={0.6} />
      <hemisphereLight args={["#ffffff", "#0b1a10", 0.5]} />
      <directionalLight position={[5, 5, 5]} intensity={1.1} color="#FF9000" />
      <pointLight position={[-4, 2, 3]} intensity={0.8} color="#64CB71" />
      <pointLight position={[4, -2, 2]} intensity={0.5} color="#0054A6" />
      <Suspense fallback={null}>
        <BackgroundSceneContent />
      </Suspense>
    </Canvas>
  );
}

"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface KatanaModelProps {
  scrollProgress?: number; // 0 to 1
  rotationX?: number;
  rotationY?: number;
  rotationZ?: number;
  scale?: number;
}

export default function KatanaModel({
  scrollProgress = 0,
  rotationX = 0,
  rotationY = 0,
  rotationZ = 0,
  scale = 1,
}: KatanaModelProps) {
  const groupRef = useRef<THREE.Group>(null);

  // Animate slightly each frame for dynamic floating idle effect
  useFrame((state) => {
    if (!groupRef.current) return;
    const time = state.clock.getElapsedTime();
    // Idle gentle bobbing
    groupRef.current.position.y = Math.sin(time * 1.5) * 0.08;
  });

  return (
    <group
      ref={groupRef}
      rotation={[rotationX, rotationY, rotationZ]}
      scale={[scale, scale, scale]}
    >
      {/* --- 1. KATANA BLADE (Polished Metallic Steel) --- */}
      {/* Curved main blade */}
      <mesh position={[0, 1.8, 0]}>
        <boxGeometry args={[0.06, 3.2, 0.22]} />
        <meshStandardMaterial
          color="#e6e8eb"
          metalness={0.95}
          roughness={0.12}
          envMapIntensity={1.5}
        />
      </mesh>

      {/* Cutting Edge (Sharp polished steel bevel) */}
      <mesh position={[0, 1.8, 0.1]}>
        <boxGeometry args={[0.02, 3.2, 0.04]} />
        <meshStandardMaterial
          color="#ffffff"
          metalness={1.0}
          roughness={0.05}
          emissive="#ffffff"
          emissiveIntensity={0.08}
        />
      </mesh>

      {/* Blade Tip (Kissaki / Point) */}
      <mesh position={[0, 3.48, 0.02]} rotation={[0.4, 0, 0]}>
        <coneGeometry args={[0.08, 0.35, 4]} />
        <meshStandardMaterial color="#ededf0" metalness={0.95} roughness={0.1} />
      </mesh>

      {/* --- 2. HABAKI (Blade Collar - Gold Brass) --- */}
      <mesh position={[0, 0.15, 0]}>
        <boxGeometry args={[0.09, 0.14, 0.26]} />
        <meshStandardMaterial color="#d4af37" metalness={0.9} roughness={0.25} />
      </mesh>

      {/* --- 3. TSUBA (Hand Guard - Dark Bronze / Gold Trim) --- */}
      {/* Outer Tsuba Plate */}
      <mesh position={[0, 0.06, 0]}>
        <cylinderGeometry args={[0.42, 0.42, 0.05, 32]} />
        <meshStandardMaterial color="#1a1a1a" metalness={0.8} roughness={0.4} />
      </mesh>
      {/* Tsuba Gold Rim Accent */}
      <mesh position={[0, 0.06, 0]}>
        <torusGeometry args={[0.41, 0.02, 16, 32]} />
        <meshStandardMaterial color="#bc1a1a" metalness={0.9} roughness={0.3} />
      </mesh>

      {/* --- 4. TSUKA (Handle - Ray Skin + Dark Cord Wrapping) --- */}
      {/* Inner Ray Skin (Same / White base) */}
      <mesh position={[0, -0.65, 0]}>
        <cylinderGeometry args={[0.1, 0.09, 1.3, 16]} />
        <meshStandardMaterial color="#f4f1ea" roughness={0.8} />
      </mesh>

      {/* Tsukaito Cord Wrapping (Diamond pattern rings) */}
      {[...Array(9)].map((_, i) => (
        <mesh key={i} position={[0, -0.15 - i * 0.12, 0]} rotation={[0.2, i * 0.5, 0]}>
          <torusGeometry args={[0.105, 0.025, 8, 16]} />
          <meshStandardMaterial color="#0c0c0c" roughness={0.6} />
        </mesh>
      ))}

      {/* Menuki Ornament (Gold Accent in handle) */}
      <mesh position={[0, -0.6, 0.1]}>
        <sphereGeometry args={[0.035, 12, 12]} />
        <meshStandardMaterial color="#d4af37" metalness={0.95} roughness={0.2} />
      </mesh>

      {/* --- 5. KASHIRA (Pommel / End Cap - Dark Metallic) --- */}
      <mesh position={[0, -1.33, 0]}>
        <cylinderGeometry args={[0.095, 0.08, 0.08, 16]} />
        <meshStandardMaterial color="#1f1f1f" metalness={0.85} roughness={0.35} />
      </mesh>
    </group>
  );
}

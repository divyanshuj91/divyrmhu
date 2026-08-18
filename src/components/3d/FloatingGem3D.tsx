"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

export default function FloatingGem3D() {
  const meshRef = useRef<THREE.Mesh>(null);
  const wireframeRef = useRef<THREE.LineSegments>(null);

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    if (meshRef.current) {
      meshRef.current.rotation.x = time * 0.6;
      meshRef.current.rotation.y = time * 0.9;
      meshRef.current.position.y = Math.sin(time * 2) * 0.1;
    }
    if (wireframeRef.current) {
      wireframeRef.current.rotation.x = time * 0.6;
      wireframeRef.current.rotation.y = time * 0.9;
      wireframeRef.current.position.y = Math.sin(time * 2) * 0.1;
    }
  });

  return (
    <group scale={[1.2, 1.2, 1.2]}>
      {/* Central Red Octahedron Gem */}
      <mesh ref={meshRef}>
        <octahedronGeometry args={[0.9, 0]} />
        <meshStandardMaterial
          color="#bc1a1a"
          metalness={0.7}
          roughness={0.2}
          emissive="#a81d1d"
          emissiveIntensity={0.35}
        />
      </mesh>

      {/* Outer Wireframe Cage */}
      <lineSegments ref={wireframeRef}>
        <wireframeGeometry args={[new THREE.OctahedronGeometry(1.15, 0)]} />
        <lineBasicMaterial color="#d4af37" linewidth={1.5} transparent opacity={0.6} />
      </lineSegments>

      {/* Point lights for gem shine */}
      <pointLight position={[2, 2, 2]} color="#ffffff" intensity={2} />
      <pointLight position={[-2, -2, -2]} color="#bc1a1a" intensity={3} />
    </group>
  );
}

"use client";

import { useState, useEffect, useRef } from "react";
import { Canvas } from "@react-three/fiber";
import Navbar from "./Navbar";
import KatanaModel from "./3d/KatanaModel";
import VoxelParticleCanvas from "./3d/VoxelParticleCanvas";
import PrinciplesSection from "./PrinciplesSection";
import BentoGrid from "./BentoGrid";
import styles from "./StringTuneExperience.module.css";

interface StringTuneExperienceProps {
  onSkillHubClick?: () => void;
}

export default function StringTuneExperience({ onSkillHubClick }: StringTuneExperienceProps) {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isLightMode, setIsLightMode] = useState(false);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  // Scroll listener tracking scroll progress from 0 to 1 across the experience range
  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight <= 0) return;
      const currentScroll = window.scrollY;
      const progress = Math.min(1, Math.max(0, currentScroll / totalHeight));

      setScrollProgress(progress);

      // Light mode triggers around 55% scroll when reaching Principles
      setIsLightMode(progress >= 0.52);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll(); // Initial check

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Calculate 3D Katana Scroll Transformations (0 to 30% scroll range)
  // Katana rotates on X, Y, Z, tilts forward and scales up smoothly
  const katanaScrollRatio = Math.min(1, scrollProgress / 0.28);
  const rotX = 0.2 + katanaScrollRatio * Math.PI * 1.25;
  const rotY = katanaScrollRatio * Math.PI * 2.5;
  const rotZ = 0.1 + katanaScrollRatio * 0.8;
  const scale = 1.1 + katanaScrollRatio * 0.7;

  return (
    <div
      ref={scrollContainerRef}
      className={`${styles.container} ${isLightMode ? styles.lightTheme : styles.darkTheme}`}
    >
      {/* 1. Global Navigation Bar */}
      <Navbar isLightMode={isLightMode} onSkillHubClick={onSkillHubClick} />

      {/* 2. Hero Section (Dark Mode & 3D Katana Object) */}
      <section className={styles.heroSection} id="hero">
        <div className={styles.heroHeader}>
          <span className={styles.heroKicker}>Mastering The Blade & Code</span>
          <h1 className={styles.heroTitle}>StringTune</h1>
          <p className={styles.heroSubtitle}>
            Scroll down to rotate the 3D Katana and witness the particle dispersion
          </p>

          <div className={styles.scrollBadge}>
            <span className={styles.scrollText}>SCROLL TO EXPLORE</span>
            <div className={styles.scrollLine} />
          </div>
        </div>

        {/* 3D Katana Canvas (Visible in Hero & transition phase) */}
        <div
          className={styles.katanaCanvasContainer}
          style={{
            opacity: Math.max(0, 1 - (scrollProgress - 0.2) / 0.15),
            transform: `scale(${1 - Math.max(0, (scrollProgress - 0.2) * 1.5)})`,
          }}
        >
          <Canvas camera={{ position: [0, 0, 7], fov: 45 }}>
            <ambientLight intensity={0.6} />
            <directionalLight position={[5, 10, 5]} intensity={1.8} color="#ffffff" />
            <directionalLight position={[-5, -5, -5]} intensity={0.8} color="#bc1a1a" />
            <pointLight position={[0, 0, 5]} intensity={1.2} color="#d4af37" />

            <KatanaModel
              rotationX={rotX}
              rotationY={rotY}
              rotationZ={rotZ}
              scale={scale}
            />
          </Canvas>
        </div>
      </section>

      {/* 3. Particle / Glitch Voxel Dispersion Canvas Overlay */}
      <VoxelParticleCanvas scrollProgress={scrollProgress} />

      {/* Spacer to allow scroll-jacking transition room */}
      <div className={styles.scrollSpacer} />

      {/* 4. Principles Section (Stark White Light Mode) */}
      <PrinciplesSection />

      {/* 5. Bento Box Features Grid */}
      <BentoGrid />
    </div>
  );
}

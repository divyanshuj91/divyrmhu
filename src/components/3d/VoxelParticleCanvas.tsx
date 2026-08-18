"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./VoxelParticleCanvas.module.css";

interface VoxelParticleCanvasProps {
  scrollProgress: number; // 0 to 1
  landscapeImageSrc?: string;
}

interface VoxelParticle {
  // Katana shape origin
  katanaX: number;
  katanaY: number;
  katanaZ: number;

  // Scattered state
  scatterX: number;
  scatterY: number;
  scatterZ: number;

  // 2D Landscape target state
  targetX: number;
  targetY: number;

  // Render properties
  color: string;
  size: number;
  spin: number;
  phaseOffset: number;
}

const COLORS = ["#bc1a1a", "#ffffff", "#121212", "#8a8882", "#d4af37"];

export default function VoxelParticleCanvas({
  scrollProgress,
  landscapeImageSrc = "/images/wind.png",
}: VoxelParticleCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const particlesRef = useRef<VoxelParticle[]>([]);
  const [activeTextIndex, setActiveTextIndex] = useState<number>(-1);

  // Initialize Voxel Particles
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const width = (canvas.width = window.innerWidth);
    const height = (canvas.height = window.innerHeight);

    const particleCount = 450;
    const particles: VoxelParticle[] = [];

    const centerX = width / 2;
    const centerY = height / 2;

    for (let i = 0; i < particleCount; i++) {
      // Katana vertical/diagonal blade shape
      const progressRatio = (i / particleCount) * 2 - 1; // -1 to 1
      const katanaX = centerX + progressRatio * 180 + (Math.random() - 0.5) * 15;
      const katanaY = centerY - progressRatio * 320 + (Math.random() - 0.5) * 15;
      const katanaZ = (Math.random() - 0.5) * 60;

      // Random 3D explosion scatter coordinates
      const angle = Math.random() * Math.PI * 2;
      const radius = 250 + Math.random() * 450;
      const scatterX = centerX + Math.cos(angle) * radius;
      const scatterY = centerY + Math.sin(angle) * radius;
      const scatterZ = (Math.random() - 0.5) * 400;

      // 2D Landscape grid target points
      const gridCols = 30;
      const col = i % gridCols;
      const row = Math.floor(i / gridCols);
      const landscapeWidth = Math.min(650, width * 0.85);
      const landscapeHeight = Math.min(450, height * 0.65);

      const targetX = centerX - landscapeWidth / 2 + (col / gridCols) * landscapeWidth;
      const targetY = centerY - landscapeHeight / 2 + (row / (particleCount / gridCols)) * landscapeHeight;

      // Assign colors: red (#bc1a1a), white (#ffffff), black (#121212), gray (#8a8882)
      const color = COLORS[i % COLORS.length];
      const size = Math.floor(Math.random() * 6) + 4; // 4px to 10px voxels

      particles.push({
        katanaX,
        katanaY,
        katanaZ,
        scatterX,
        scatterY,
        scatterZ,
        targetX,
        targetY,
        color,
        size,
        spin: (Math.random() - 0.5) * 0.05,
        phaseOffset: Math.random() * 0.2,
      });
    }

    particlesRef.current = particles;
  }, []);

  // Update sequential floating typography based on scroll phase
  useEffect(() => {
    // Scroll ranges for floating text overlays
    if (scrollProgress >= 0.22 && scrollProgress < 0.35) {
      setActiveTextIndex(0); // 'Keep Scrolling...'
    } else if (scrollProgress >= 0.35 && scrollProgress < 0.48) {
      setActiveTextIndex(1); // 'Take a breath...'
    } else if (scrollProgress >= 0.48 && scrollProgress < 0.62) {
      setActiveTextIndex(2); // 'Listen...'
    } else {
      setActiveTextIndex(-1);
    }
  }, [scrollProgress]);

  // Main Render Loop
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId: number;
    const width = canvas.width;
    const height = canvas.height;

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // Interpolation phases:
      // 0.00 -> 0.22: 3D Katana phase (particles hidden)
      // 0.22 -> 0.38: Katana dissolves into scattered 3D voxels
      // 0.38 -> 0.58: Particles coalesce into 2D scenic landscape grid
      // 0.58 -> 1.00: Transition to Light Mode Principles

      if (scrollProgress < 0.18) {
        // Invisible before dispersion starts
        animId = requestAnimationFrame(render);
        return;
      }

      // Calculate dispersion normalized progress (0 to 1) between 0.20 and 0.58
      const p = Math.min(1, Math.max(0, (scrollProgress - 0.2) / 0.38));

      // Sub-phase 1: 0 to 0.4 (Exploding voxels)
      // Sub-phase 2: 0.4 to 1.0 (Coalescing to 2D landscape)

      particlesRef.current.forEach((pt) => {
        let currentX = pt.katanaX;
        let currentY = pt.katanaY;
        let scale = 1;
        let opacity = 1;

        if (p < 0.45) {
          // Explode out
          const factor = p / 0.45;
          // Ease Out Quad
          const ease = 1 - (1 - factor) * (1 - factor);
          currentX = pt.katanaX + (pt.scatterX - pt.katanaX) * ease;
          currentY = pt.katanaY + (pt.scatterY - pt.katanaY) * ease;
          opacity = 0.3 + factor * 0.7;
          scale = 1 + factor * 0.5;
        } else {
          // Coalesce into 2D landscape
          const factor = (p - 0.45) / 0.55;
          // Ease In Out Cubic
          const ease =
            factor < 0.5 ? 4 * factor * factor * factor : 1 - Math.pow(-2 * factor + 2, 3) / 2;
          currentX = pt.scatterX + (pt.targetX - pt.scatterX) * ease;
          currentY = pt.scatterY + (pt.targetY - pt.scatterY) * ease;
          opacity = 1;
          scale = 1.5 - factor * 0.5;
        }

        // Draw Square Voxel Block
        ctx.save();
        ctx.translate(currentX, currentY);

        ctx.globalAlpha = opacity * Math.min(1, Math.max(0, (0.75 - scrollProgress) / 0.15));
        ctx.fillStyle = pt.color;
        ctx.fillRect(-pt.size / 2, -pt.size / 2, pt.size * scale, pt.size * scale);

        // Subtle highlight stroke around square voxel
        ctx.strokeStyle = "rgba(255, 255, 255, 0.25)";
        ctx.lineWidth = 0.5;
        ctx.strokeRect(-pt.size / 2, -pt.size / 2, pt.size * scale, pt.size * scale);

        ctx.restore();
      });

      animId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animId);
    };
  }, [scrollProgress]);

  return (
    <div className={styles.wrapper}>
      <canvas ref={canvasRef} className={styles.canvas} />

      {/* Floating Sequential Typography Overlay */}
      <div className={styles.typographyOverlay}>
        <div
          className={`${styles.textStep} ${
            activeTextIndex === 0 ? styles.textActive : ""
          }`}
        >
          <span className={styles.textKicker}>I. DISPERSION</span>
          <h2 className={styles.textHeading}>Keep Scrolling...</h2>
        </div>

        <div
          className={`${styles.textStep} ${
            activeTextIndex === 1 ? styles.textActive : ""
          }`}
        >
          <span className={styles.textKicker}>II. STILLNESS</span>
          <h2 className={styles.textHeading}>Take a breath...</h2>
        </div>

        <div
          className={`${styles.textStep} ${
            activeTextIndex === 2 ? styles.textActive : ""
          }`}
        >
          <span className={styles.textKicker}>III. HARMONY</span>
          <h2 className={styles.textHeading}>Listen...</h2>
        </div>
      </div>
    </div>
  );
}

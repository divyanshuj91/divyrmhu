"use client";

import { useEffect, useRef } from "react";

interface LeafParticlesProps {
  activeStance: "stone" | "water" | "wind" | "moon";
}

class Particle {
  x: number = 0;
  y: number = 0;
  z: number = 0;
  size: number = 0;
  angle: number = 0;
  spin: number = 0;
  speedX: number = 0;
  speedY: number = 0;
  colorType: "gold" | "red" | "silver" | "blue" = "gold";
  opacity: number = 0;

  constructor(width: number, height: number, stance: string) {
    this.reset(width, height, stance, true);
  }

  reset(width: number, height: number, stance: string, initial: boolean = false) {
    this.x = Math.random() * width;
    // If initial, scatter across screen, otherwise spawn above or from the left
    this.y = initial ? Math.random() * height : -20 - Math.random() * 50;
    this.z = Math.random() * 0.8 + 0.2; // depth
    this.size = (Math.random() * 12 + 6) * this.z;
    this.angle = Math.random() * Math.PI * 2;
    this.spin = (Math.random() * 0.04 - 0.02) * this.z;
    
    // Wind pushes down and to the left (similar to Tsushima's wind direction)
    this.speedY = (Math.random() * 1.5 + 1.0) * this.z;
    this.speedX = -(Math.random() * 2.0 + 1.5) * this.z; // blow to the left
    this.opacity = Math.random() * 0.5 + 0.4;
    
    // Determine colors based on active stance
    const rand = Math.random();
    if (stance === "stone") {
      // Gray flakes and rare white blossoms
      this.colorType = rand > 0.85 ? "silver" : "silver";
    } else if (stance === "water") {
      // Soft blue / teal petals
      this.colorType = rand > 0.7 ? "blue" : "silver";
    } else if (stance === "wind") {
      // Golden ginkgo leaves
      this.colorType = rand > 0.25 ? "gold" : "red";
    } else if (stance === "moon") {
      // Blood red maple leaves
      this.colorType = rand > 0.25 ? "red" : "gold";
    }
  }

  update(width: number, height: number, stance: string, mouseX: number, mouseY: number) {
    // Basic movement
    this.y += this.speedY;
    this.x += this.speedX;
    this.angle += this.spin;

    // React to mouse cursor (slight displacement)
    const dx = this.x - mouseX;
    const dy = this.y - mouseY;
    const dist = Math.sqrt(dx * dx + dy * dy);
    if (dist < 120) {
      const force = (120 - dist) / 120;
      this.x += (dx / dist) * force * 4;
      this.y += (dy / dist) * force * 4;
    }

    // Boundary checks
    if (this.y > height + 20 || this.x < -20 || this.x > width + 20) {
      this.reset(width, height, stance);
    }
  }

  draw(ctx: CanvasRenderingContext2D) {
    ctx.save();
    ctx.translate(this.x, this.y);
    ctx.rotate(this.angle);
    ctx.scale(this.z, this.z * Math.cos(this.angle * 0.5)); // 3D flipping effect

    // Color definitions
    let mainColor = "rgba(212, 175, 55, " + this.opacity + ")"; // gold
    let shadowColor = "rgba(160, 120, 20, " + this.opacity + ")";

    if (this.colorType === "red") {
      mainColor = `rgba(188, 26, 26, ${this.opacity})`;
      shadowColor = `rgba(120, 10, 10, ${this.opacity})`;
    } else if (this.colorType === "silver") {
      mainColor = `rgba(210, 210, 210, ${this.opacity})`;
      shadowColor = `rgba(140, 140, 140, ${this.opacity})`;
    } else if (this.colorType === "blue") {
      mainColor = `rgba(74, 163, 223, ${this.opacity})`;
      shadowColor = `rgba(30, 90, 140, ${this.opacity})`;
    }

    ctx.fillStyle = mainColor;
    ctx.strokeStyle = shadowColor;
    ctx.lineWidth = 1;

    // Draw stylized leaf shapes
    ctx.beginPath();
    if (this.colorType === "gold") {
      // Ginkgo fan shape
      ctx.moveTo(0, 0);
      ctx.bezierCurveTo(-this.size, -this.size / 2, -this.size / 2, -this.size, 0, -this.size * 0.8);
      ctx.bezierCurveTo(this.size / 2, -this.size, this.size, -this.size / 2, 0, 0);
      // Ginkgo notch in center
      ctx.moveTo(0, -this.size * 0.8);
      ctx.lineTo(0, -this.size * 0.4);
    } else if (this.colorType === "red") {
      // Maple leaf (multi-pointed star style)
      ctx.moveTo(0, 0); // stem base
      ctx.lineTo(0, -this.size * 0.3); // stem
      
      // Central lobes
      ctx.lineTo(-this.size * 0.4, -this.size * 0.3);
      ctx.lineTo(-this.size * 0.6, -this.size * 0.6);
      ctx.lineTo(-this.size * 0.3, -this.size * 0.5);
      
      ctx.lineTo(-this.size * 0.1, -this.size * 0.9);
      ctx.lineTo(0, -this.size); // top tip
      ctx.lineTo(this.size * 0.1, -this.size * 0.9);
      
      ctx.lineTo(this.size * 0.3, -this.size * 0.5);
      ctx.lineTo(this.size * 0.6, -this.size * 0.6);
      ctx.lineTo(this.size * 0.4, -this.size * 0.3);
      ctx.closePath();
    } else {
      // Simple organic leaf/petal shape (Cherry Blossom / Willow style)
      ctx.moveTo(0, 0);
      ctx.quadraticCurveTo(-this.size * 0.4, -this.size * 0.5, 0, -this.size);
      ctx.quadraticCurveTo(this.size * 0.4, -this.size * 0.5, 0, 0);
    }

    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }
}

export default function LeafParticles({ activeStance }: LeafParticlesProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const mouseRef = useRef<{ x: number; y: number }>({ x: -1000, y: -1000 });
  const particlesRef = useRef<Particle[]>([]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    // Initialize particles
    const particleCount = Math.min(100, Math.floor((width * height) / 12000));
    particlesRef.current = [];
    for (let i = 0; i < particleCount; i++) {
      particlesRef.current.push(new Particle(width, height, activeStance));
    }

    // Resize handler
    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      
      // Re-initialize particles to match screen size density
      const newCount = Math.min(100, Math.floor((width * height) / 12000));
      particlesRef.current = [];
      for (let i = 0; i < newCount; i++) {
        particlesRef.current.push(new Particle(width, height, activeStance));
      }
    };

    // Mouse movement tracker
    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current.x = e.clientX;
      mouseRef.current.y = e.clientY;
    };

    const handleMouseLeave = () => {
      mouseRef.current.x = -1000;
      mouseRef.current.y = -1000;
    };

    window.addEventListener("resize", handleResize);
    window.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseleave", handleMouseLeave);

    // Main animation loop
    const render = () => {
      ctx.clearRect(0, 0, width, height);

      particlesRef.current.forEach((particle) => {
        particle.update(width, height, activeStance, mouseRef.current.x, mouseRef.current.y);
        particle.draw(ctx);
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
      cancelAnimationFrame(animationFrameId);
    };
  }, [activeStance]);

  return <canvas ref={canvasRef} className="particles-canvas" />;
}

"use client";

import { useState } from "react";
import styles from "./ShowcaseGrid.module.css";
import { StanceType } from "./StanceSelector";

interface Project {
  title: string;
  subtitle: string;
  description: string;
  tags: string[];
  link: string;
  stats?: { label: string; value: string }[];
}

interface ShowcaseGridProps {
  activeStance: StanceType;
  onHoverCard?: () => void;
}

const PROJECTS_BY_STANCE: Record<StanceType, Project[]> = {
  stone: [
    {
      title: "Katana Engine",
      subtitle: "Robust C++ Game Physics Engine",
      description:
        "A rigid body physics simulator built from scratch using C++20. Designed with zero heap allocations in the hot path, featuring high-fidelity collision detection and solver constraints.",
      tags: ["C++20", "OpenGL", "SIMD", "Linear Algebra"],
      link: "#",
      stats: [
        { label: "Collision Resolves", value: "60k/sec" },
        { label: "Allocations", value: "0 in Loop" },
      ],
    },
    {
      title: "Tsushima Sync",
      subtitle: "High-Throughput Distributed DB",
      description:
        "A highly available distributed transactional database utilizing Raft consensus protocol. Guaranteed strict linearizability and zero data loss under simulated network partitions.",
      tags: ["Go", "Raft Consensus", "gRPC", "Docker"],
      link: "#",
      stats: [
        { label: "Throughput", value: "85k TPS" },
        { label: "Latency (p99)", value: "4.2ms" },
      ],
    },
  ],
  water: [
    {
      title: "Ink Flow Design System",
      subtitle: "Fluid Glassmorphic UI Library",
      description:
        "A gorgeous React component library based on calligraphic ink splatters and parchment textures. Fully responsive, highly accessible, and embedded with micro-interactions.",
      tags: ["React", "CSS Modules", "HTML5 Canvas", "Framer Motion"],
      link: "#",
      stats: [
        { label: "Accessibility Score", value: "100%" },
        { label: "Component Count", value: "32 Premium" },
      ],
    },
    {
      title: "Sakai Studio",
      subtitle: "Interactive Vector Canvas Editor",
      description:
        "A fluid design editor built on custom canvas nodes. Enables users to sketch vectors, paint with brush-stroke physics, and export vector SVG files directly.",
      tags: ["TypeScript", "Canvas 2D", "SVG Editor", "Vite"],
      link: "#",
      stats: [
        { label: "FPS Rendered", value: "60+ (locked)" },
        { label: "Vector Export", value: "SVG/XML" },
      ],
    },
  ],
  wind: [
    {
      title: "Storm CDN",
      subtitle: "Edge Performance Optimizer",
      description:
        "A lightning-fast rust-based static content delivery proxy. Leverages multi-threading and optimized connection-pooling to shave time-to-first-byte globally.",
      tags: ["Rust", "Tokio", "HTTP/3", "Cloudflare Workers"],
      link: "#",
      stats: [
        { label: "TTFB Reduction", value: "42%" },
        { label: "Memory Footprint", value: "8.4 MB" },
      ],
    },
    {
      title: "Sakai Deploy",
      subtitle: "Serverless Deployment CLI",
      description:
        "A CLI engine that packages applications into isolated WASM runtimes and deploys them to global edge networks in under 500 milliseconds.",
      tags: ["Go", "WASM", "AWS Lambda", "CLI Shell"],
      link: "#",
      stats: [
        { label: "Deployment Speed", value: "450ms" },
        { label: "Cold Starts", value: "0ms" },
      ],
    },
  ],
  moon: [
    {
      title: "Shakuhachi AI",
      subtitle: "Generative Zen Music Synthesis",
      description:
        "An AI model that generates meditative Shakuhachi flute melodies on the fly. Fits musical notes dynamically to the user's local weather patterns and cursor velocities.",
      tags: ["Python", "TensorFlow", "Web Audio", "Generative Art"],
      link: "#",
      stats: [
        { label: "Melody Generation", value: "Realtime" },
        { label: "Model Parameters", value: "12M" },
      ],
    },
    {
      title: "Haiku Agent",
      subtitle: "LLM Poetry Writer & Editor",
      description:
        "A micro-LLM fine-tuned specifically on ancient Japanese poetry. Combines structural syllable counts (5-7-5) with natural imagery to generate customized zen haikus.",
      tags: ["Next.js", "HuggingFace", "Python", "NLP"],
      link: "#",
      stats: [
        { label: "Syllable Accuracy", value: "100%" },
        { label: "Inference Time", value: "0.2s" },
      ],
    },
  ],
};

export default function ShowcaseGrid({ activeStance, onHoverCard }: ShowcaseGridProps) {
  const projects = PROJECTS_BY_STANCE[activeStance];
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <div className={styles.container}>
      <div className={styles.sectionHeader}>
        <span className={styles.stanceBadge}>Active Stance</span>
        <h2 className={styles.title}>Legendary Deeds</h2>
        <p className={styles.subtitle}>Projects forged in the crucible of code</p>
      </div>

      <div className={styles.grid}>
        {projects.map((project, index) => {
          const isHovered = hoveredIndex === index;
          return (
            <div
              key={project.title}
              className={`${styles.card} ${isHovered ? styles.cardHovered : ""}`}
              onMouseEnter={() => {
                setHoveredIndex(index);
                onHoverCard?.(); // Trigger sword slash sound on hover
              }}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              {/* Dynamic Sword Slash effect on card hover */}
              <div className={`${styles.slashLine} ${isHovered ? styles.slashActive : ""}`} />

              <div className={styles.cardHeader}>
                <span className={styles.projectSubtitle}>{project.subtitle}</span>
                <h3 className={styles.projectTitle}>{project.title}</h3>
              </div>

              <p className={styles.projectDescription}>{project.description}</p>

              {/* Showcase stats if available */}
              {project.stats && (
                <div className={styles.statsGrid}>
                  {project.stats.map((stat) => (
                    <div key={stat.label} className={styles.statBox}>
                      <span className={styles.statValue}>{stat.value}</span>
                      <span className={styles.statLabel}>{stat.label}</span>
                    </div>
                  ))}
                </div>
              )}

              <div className={styles.cardFooter}>
                <div className={styles.tagsContainer}>
                  {project.tags.map((tag) => (
                    <span key={tag} className={styles.tag}>
                      {tag}
                    </span>
                  ))}
                </div>

                <a href={project.link} className={styles.actionBtn}>
                  Inspect Code
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className={styles.btnIcon}
                  >
                    <path d="M5 12h14" />
                    <path d="m12 5 7 7-7 7" />
                  </svg>
                </a>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

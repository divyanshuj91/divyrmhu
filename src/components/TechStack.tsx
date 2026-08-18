"use client";

import { useState } from "react";
import styles from "./TechStack.module.css";

interface Skill {
  name: string;
  level: 1 | 2 | 3 | 4 | 5; // Mastery points (1-5 diamonds)
  iconText: string;
  description: string;
}

interface SkillCategory {
  title: string;
  kanji: string;
  subtitle: string;
  skills: Skill[];
}

const SKILL_TREES: SkillCategory[] = [
  {
    title: "The Blade",
    kanji: "刃",
    subtitle: "Frontend Arts",
    skills: [
      {
        name: "React / Next.js",
        level: 5,
        iconText: "RC",
        description: "Mastery of component lifecycles, Server Components, suspense architectures, and performance tuning.",
      },
      {
        name: "TypeScript",
        level: 5,
        iconText: "TS",
        description: "Strict typing patterns, custom utility types, and advanced generics for highly reliable codebases.",
      },
      {
        name: "CSS & Canvas",
        level: 4,
        iconText: "CS",
        description: "Fluid layout compositions, modular CSS scopes, raw Canvas 2D render loops, and WebGL integrations.",
      },
      {
        name: "Web Audio API",
        level: 4,
        iconText: "WA",
        description: "Procedural sound synthesis, audio analysis, gain controls, and real-time audio wave shaping.",
      },
    ],
  },
  {
    title: "The Armor",
    kanji: "鎧",
    subtitle: "Backend & Systems",
    skills: [
      {
        name: "Node.js / Express",
        level: 5,
        iconText: "JS",
        description: "Scalable REST APIs, event-driven socket pipelines, and robust middleware architectures.",
      },
      {
        name: "Go (Golang)",
        level: 4,
        iconText: "GO",
        description: "Concurrent systems design using goroutines, distributed Raft consensus nodes, and fast gRPC channels.",
      },
      {
        name: "Rust",
        level: 3,
        iconText: "RS",
        description: "Memory safety, strict compiler rules, custom game physics engines, and WebAssembly bindings.",
      },
      {
        name: "PostgreSQL & Redis",
        level: 4,
        iconText: "DB",
        description: "Complex transactional queries, database optimization, indexing strategies, and caching layers.",
      },
    ],
  },
  {
    title: "The Ghost",
    kanji: "鬼",
    subtitle: "AI & Innovation",
    skills: [
      {
        name: "Python / AI Models",
        level: 4,
        iconText: "PY",
        description: "Model fine-tuning, natural language processing, generative art, and regression algorithms.",
      },
      {
        name: "LLM Orchestration",
        level: 4,
        iconText: "AI",
        description: "Prompt engineering, agentic workflow chains, semantic vector embeddings, and RAG pipelines.",
      },
    ],
  },
];

interface TechStackProps {
  onHoverNode?: () => void;
}

export default function TechStack({ onHoverNode }: TechStackProps) {
  const [selectedSkill, setSelectedSkill] = useState<Skill | null>(SKILL_TREES[0].skills[0]);

  return (
    <div className={styles.container}>
      <div className={styles.sectionHeader}>
        <span className={styles.badge}>Combat Techniques</span>
        <h2 className={styles.title}>Technique Trees</h2>
        <p className={styles.subtitle}>Disciplines unlocked through battles of development</p>
      </div>

      <div className={styles.layoutGrid}>
        {/* Left Side: Skill Category branches */}
        <div className={styles.treesColumn}>
          {SKILL_TREES.map((tree) => (
            <div key={tree.title} className={styles.treeCategory}>
              <div className={styles.categoryHeader}>
                <span className={styles.categoryKanji}>{tree.kanji}</span>
                <div className={styles.categoryTitles}>
                  <h3 className={styles.categoryTitle}>{tree.title}</h3>
                  <span className={styles.categorySubtitle}>{tree.subtitle}</span>
                </div>
              </div>

              {/* Skill Nodes (Circles arranged in rows) */}
              <div className={styles.nodesList}>
                {tree.skills.map((skill) => {
                  const isSelected = selectedSkill?.name === skill.name;
                  return (
                    <div key={skill.name} className={styles.nodeContainer}>
                      <button
                        onClick={() => {
                          setSelectedSkill(skill);
                          onHoverNode?.();
                        }}
                        onMouseEnter={() => {
                          setSelectedSkill(skill);
                          onHoverNode?.();
                        }}
                        className={`${styles.nodeButton} ${isSelected ? styles.nodeSelected : ""}`}
                        aria-label={skill.name}
                      >
                        <div className={styles.nodeIcon}>{skill.iconText}</div>
                        {/* Connecting branch line animation inside the circle */}
                        <div className={styles.innerCrest} />
                      </button>
                      
                      <div className={styles.nodeLabelBlock}>
                        <span className={styles.nodeName}>{skill.name}</span>
                        {/* Diamond mastery indicators */}
                        <div className={styles.masteryDots}>
                          {[...Array(5)].map((_, i) => (
                            <span
                              key={i}
                              className={`${styles.diamondDot} ${
                                i < skill.level ? styles.dotFilled : ""
                              }`}
                            />
                          ))}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {/* Right Side: Skill detail / description panel (styled like rounded scroll) */}
        <div className={styles.detailColumn}>
          <div className={styles.detailCard}>
            {selectedSkill ? (
              <>
                <div className={styles.cardHeader}>
                  <span className={styles.cardKanji}>術</span>
                  <div className={styles.cardTitles}>
                    <span className={styles.cardBadge}>Technique Detail</span>
                    <h4 className={styles.cardTitle}>{selectedSkill.name}</h4>
                  </div>
                </div>

                <div className={styles.masterySection}>
                  <span className={styles.masteryLabel}>Mastery Level:</span>
                  <div className={styles.masteryDiamonds}>
                    {[...Array(5)].map((_, i) => (
                      <span
                        key={i}
                        className={`${styles.bigDiamond} ${
                          i < selectedSkill.level ? styles.bigDiamondFilled : ""
                        }`}
                      />
                    ))}
                  </div>
                  <span className={styles.masteryLevelText}>
                    {selectedSkill.level === 5
                      ? "Legendary Mastery"
                      : selectedSkill.level === 4
                      ? "High Mastery"
                      : "Competent Stance"}
                  </span>
                </div>

                <p className={styles.cardDesc}>{selectedSkill.description}</p>

                <div className={styles.cardFooter}>
                  <div className={styles.inkSplat} />
                  <span className={styles.footerStamp}>境 印</span>
                </div>
              </>
            ) : (
              <div className={styles.emptyDetail}>
                <p>Hover over a technique node to inspect its combat applications.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

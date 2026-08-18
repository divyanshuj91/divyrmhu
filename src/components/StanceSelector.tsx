"use client";

import { useState } from "react";
import styles from "./StanceSelector.module.css";

export type StanceType = "stone" | "water" | "wind" | "moon";

interface StanceSelectorProps {
  activeStance: StanceType;
  onChangeStance: (stance: StanceType, index: number) => void;
}

interface StanceItem {
  id: StanceType;
  name: string;
  kanji: string;
  label: string;
  description: string;
}

const STANCES: StanceItem[] = [
  {
    id: "stone",
    name: "Stone",
    kanji: "磐",
    label: "Stone Stance",
    description: "Solid, heavy strikes. Ideal for robust software engineering & systems architecture.",
  },
  {
    id: "water",
    name: "Water",
    kanji: "流",
    label: "Water Stance",
    description: "Fluid, rapid strikes. Masterful user interfaces & responsive motion design.",
  },
  {
    id: "wind",
    name: "Wind",
    kanji: "風",
    label: "Wind Stance",
    description: "Sweeping, swift attacks. Highly optimized performance, speed & cloud scaling.",
  },
  {
    id: "moon",
    name: "Moon",
    kanji: "月",
    label: "Moon Stance",
    description: "Mystical, heavy strikes. Creative R&D, artificial intelligence & experimental code.",
  },
];

export default function StanceSelector({ activeStance, onChangeStance }: StanceSelectorProps) {
  const [isHovered, setIsHovered] = useState(false);

  const activeItem = STANCES.find((s) => s.id === activeStance);

  return (
    <div
      className={`${styles.hudContainer} ${isHovered ? styles.expanded : styles.collapsed}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className={styles.wheel}>
        {/* Central Core (Always visible, serves as the trigger) */}
        <div className={styles.core}>
          <span className={styles.coreLabel}>STANCE</span>
          <span className={styles.activeKanji}>{activeItem?.kanji}</span>
          {!isHovered && <span className={styles.coreHint}>HOVER</span>}
        </div>

        {/* Stance buttons (Expand outwards on hover) */}
        {STANCES.map((stance, index) => {
          const isActive = stance.id === activeStance;
          return (
            <button
              key={stance.id}
              onClick={() => {
                onChangeStance(stance.id, index);
                // Temporarily collapse after clicking on mobile
                setIsHovered(false);
              }}
              className={`${styles.stanceBtn} ${styles[stance.id]} ${
                isActive ? styles.active : ""
              }`}
              aria-label={stance.label}
            >
              <span className={styles.kanji}>{stance.kanji}</span>
              <span className={styles.stanceLabel}>{stance.name}</span>
            </button>
          );
        })}

        {/* Circular borders */}
        <div className={styles.outerRing} />
        <div className={styles.innerRing} />
      </div>

      {/* Description Panel (Reveals on hover) */}
      <div className={styles.descriptionPanel}>
        <h3 className={styles.stanceTitle}>{activeItem?.name} Stance</h3>
        <p className={styles.stanceDesc}>{activeItem?.description}</p>
      </div>
    </div>
  );
}

"use client";

import { useState } from "react";
import styles from "./AboutMe.module.css";

interface AboutCard {
  id: number;
  title: string;
  subtitle: string;
  image: string;
  rotation: number;
  caption: string;
  description: string;
}

const CARDS: AboutCard[] = [
  {
    id: 0,
    title: "The Code",
    subtitle: "Software Craftsmanship",
    image: "/images/about_dev.png",
    rotation: -5,
    caption: "Forging systems that stand the test of time.",
    description:
      "Deeply obsessed with low-level execution paths, clean abstractions, and robust engineering. Forging software is like calligraphy: every stroke, every line of code must serve a purpose, leaving no ink wasted.",
  },
  {
    id: 1,
    title: "The Craft",
    subtitle: "Fluid Integration",
    image: "/images/about_forge.png",
    rotation: 3,
    caption: "Tempering pixels in the fire of detail.",
    description:
      "Bridging logic and visual aesthetics. Just as steel is heated and hammered, complex layouts and fluid designs must be iterated and refined until they respond with natural, organic ease.",
  },
  {
    id: 2,
    title: "The Path",
    subtitle: "Constant Discovery",
    image: "/images/about_journey.png",
    rotation: 6,
    caption: "Seeking horizons beyond the known woods.",
    description:
      "Committed to lifelong learning and experimental projects. Exploring artificial intelligence, generative graphics, and serverless edge technologies to discover new solutions on the horizon.",
  },
];

interface AboutMeProps {
  onHoverCard?: () => void;
}

export default function AboutMe({ onHoverCard }: AboutMeProps) {
  const [activeCard, setActiveCard] = useState<number>(2); // Top card is active by default
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);

  const currentDisplayCard = CARDS[hoveredCard !== null ? hoveredCard : activeCard];

  return (
    <div className={styles.container}>
      <div className={styles.aboutGrid}>
        {/* Left Side: Story text */}
        <div className={styles.storyColumn}>
          <span className={styles.badge}>The Legend of Divyansh</span>
          <h2 className={styles.title}>The Samurai Coder</h2>
          <p className={styles.leadText}>
            A developer who walks the path of engineering discipline, tempering code with performance and styling details.
          </p>
          <div className={styles.divider} />
          
          {/* Dynamic description changing based on the active card */}
          <div className={styles.dynamicDescription}>
            <span className={styles.verseBadge}>{currentDisplayCard.subtitle}</span>
            <h4 className={styles.verseTitle}>{currentDisplayCard.title}</h4>
            <p className={styles.verseText}>{currentDisplayCard.description}</p>
          </div>
        </div>

        {/* Right Side: Interactive stacked photo deck */}
        <div className={styles.deckColumn}>
          <div className={styles.deckWrapper}>
            {CARDS.map((card) => {
              const isTop = activeCard === card.id;
              const isHovered = hoveredCard === card.id;
              
              // Calculate custom z-index and styles based on state
              let zIndex = card.id;
              if (isTop) zIndex = 10;
              if (isHovered) zIndex = 11; // Hovered is always on top

              // Translation shift when hovered or active
              let transformStyle = `rotate(${card.rotation}deg)`;
              if (isHovered) {
                // Pop out from stack slightly and straighten
                transformStyle = `translateY(-30px) rotate(${card.rotation * 0.3}deg) scale(1.05)`;
              } else if (isTop) {
                transformStyle = `rotate(${card.rotation * 0.5}deg) scale(1.02)`;
              }

              return (
                <div
                  key={card.id}
                  className={`${styles.photoCard} parchment-texture ${
                    isTop ? styles.topCard : ""
                  } ${isHovered ? styles.hoveredCard : ""}`}
                  style={{
                    zIndex,
                    transform: transformStyle,
                  }}
                  onMouseEnter={() => {
                    setHoveredCard(card.id);
                    onHoverCard?.(); // Sword slash audio cue
                  }}
                  onMouseLeave={() => setHoveredCard(null)}
                  onClick={() => {
                    setActiveCard(card.id);
                    onHoverCard?.();
                  }}
                >
                  <div className={styles.photoWrapper}>
                    <div
                      className={styles.photo}
                      style={{ backgroundImage: `url(${card.image})` }}
                    />
                    <div className={styles.photoVignette} />
                  </div>
                  <div className={styles.polaroidFooter}>
                    <span className={styles.stampMark}>印</span>
                    <p className={styles.caption}>{card.caption}</p>
                    <span className={styles.cardNumber}>0{card.id + 1}</span>
                  </div>
                </div>
              );
            })}
          </div>
          <span className={styles.deckHint}>Click or Hover to reveal cards</span>
        </div>
      </div>
    </div>
  );
}

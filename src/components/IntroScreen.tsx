"use client";

import { useState, useEffect } from "react";
import styles from "./IntroScreen.module.css";

interface IntroScreenProps {
  onEnter: (enableAudio: boolean) => void;
}

const BG_IMAGES = [
  "/images/wind.png",
  "/images/stone.png",
  "/images/water.png",
  "/images/moon.png",
];

export default function IntroScreen({ onEnter }: IntroScreenProps) {
  const [slashed, setSlashed] = useState(false);
  const [audioChecked, setAudioChecked] = useState(true);
  const [bgIndex, setBgIndex] = useState(0);

  // Background slideshow timer
  useEffect(() => {
    const interval = setInterval(() => {
      setBgIndex((prev) => (prev + 1) % BG_IMAGES.length);
    }, 6000); // Shift every 6 seconds
    return () => clearInterval(interval);
  }, []);

  const handleEnter = () => {
    setSlashed(true);
    setTimeout(() => {
      onEnter(audioChecked);
    }, 450);
  };

  return (
    <div className={`${styles.overlay} ${slashed ? styles.slashedOverlay : ""}`}>
      {/* Slideshow Background Artworks */}
      <div className={styles.slideshow}>
        {BG_IMAGES.map((src, idx) => (
          <div
            key={src}
            className={`${styles.slide} ${idx === bgIndex ? styles.slideActive : ""}`}
            style={{ backgroundImage: `url(${src})` }}
          />
        ))}
        {/* Cinematic dark vignette wash to blend text */}
        <div className={styles.vignette} />
      </div>

      {/* Cinematic widescreen top and bottom bars */}
      <div className={styles.letterboxTop} />
      <div className={styles.letterboxBottom} />

      <div className={`${styles.content} ${slashed ? "slashed-shake" : ""}`}>
        <p className={styles.tagline}>A Cinematic Portfolio</p>
        
        <h1 className={styles.title}>
          <span>DIVYANSH</span>
          <small className={styles.subTitle}>Software Craftsman & Samurai Coder</small>
        </h1>

        <div className={styles.divider}>
          <span className={styles.dividerDot} />
        </div>

        <p className={styles.quote}>
          &ldquo;Honor is not in how you fight, but in what you protect.&rdquo;
        </p>

        {/* Audio Toggle Option */}
        <div className={styles.audioToggle}>
          <label className={styles.checkboxContainer}>
            <input
              type="checkbox"
              checked={audioChecked}
              onChange={(e) => setAudioChecked(e.target.checked)}
            />
            <span className={styles.checkmark} />
            <span className={styles.audioLabel}>
              Enable Cinematic Soundscape (Wind & Sword Effects)
            </span>
          </label>
        </div>

        {/* Cinematic Button with Sword Slash Overlay */}
        <button
          onClick={handleEnter}
          className={`${styles.enterBtn} ${slashed ? "slashed" : ""}`}
          disabled={slashed}
        >
          <span className={styles.btnText}>Enter the Path</span>
          <span className="sword-slash-line" />
        </button>
      </div>

      {/* Footnote */}
      <div className={styles.footer}>
        <p>Forge your legend</p>
      </div>
    </div>
  );
}

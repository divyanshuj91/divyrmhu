"use client";

import { Canvas } from "@react-three/fiber";
import FloatingGem3D from "./3d/FloatingGem3D";
import styles from "./PrinciplesSection.module.css";

export default function PrinciplesSection() {
  return (
    <section className={styles.section} id="principles">
      {/* 3D Canvas for Top Center Spinning Red Gem */}
      <div className={styles.gemCanvasWrapper}>
        <Canvas camera={{ position: [0, 0, 4.5], fov: 45 }}>
          <ambientLight intensity={0.8} />
          <FloatingGem3D />
        </Canvas>
      </div>

      <div className={styles.contentContainer}>
        {/* Subtitle / Kicker */}
        <span className={styles.kicker}>The Philosophy</span>

        {/* Large Elegant High-Contrast Headline */}
        <h2 className={styles.headline}>
          StringTune <br className={styles.brDesktop} />
          <span className={styles.headlineAccent}>Principles</span>
        </h2>

        {/* Modern Thin Font Subtext */}
        <p className={styles.subtext}>
          &ldquo;To master the String... is to master the code.&rdquo;
        </p>

        {/* Core Principles Grid Preview */}
        <div className={styles.principlesGrid}>
          <div className={styles.principleCard}>
            <span className={styles.numBadge}>01</span>
            <h4 className={styles.cardTitle}>Zero Frictions</h4>
            <p className={styles.cardBody}>
              Code should flow seamlessly without unnecessary runtime overhead or complex bottlenecks.
            </p>
          </div>

          <div className={styles.principleCard}>
            <span className={styles.numBadge}>02</span>
            <h4 className={styles.cardTitle}>Absolute Precision</h4>
            <p className={styles.cardBody}>
              Every stroke of logic must serve a purpose. Ironclad types guarantee execution safety.
            </p>
          </div>

          <div className={styles.principleCard}>
            <span className={styles.numBadge}>03</span>
            <h4 className={styles.cardTitle}>Harmonic Structure</h4>
            <p className={styles.cardBody}>
              Architecture tuned like a fine string instrument—dynamic, resilient, and responsive.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

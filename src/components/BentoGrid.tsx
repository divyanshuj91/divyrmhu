"use client";

import styles from "./BentoGrid.module.css";

export default function BentoGrid() {
  return (
    <section className={styles.section} id="features">
      <div className={styles.container}>
        {/* Section Header */}
        <div className={styles.header}>
          <span className={styles.kicker}>Developer Experience</span>
          <h2 className={styles.headline}>Code With Clarity</h2>
          <p className={styles.subtitle}>
            A modern developer framework engineered for raw speed, zero boilerplate, and pure elegance.
          </p>
        </div>

        {/* Bento Box Layout Grid */}
        <div className={styles.bentoGrid}>
          {/* Card 1: Large Featured Card (Native Performance) */}
          <div className={`${styles.bentoCard} ${styles.cardLarge}`}>
            <div className={styles.cardHeader}>
              <span className={styles.cardTag}>Engine</span>
              <h3 className={styles.cardTitle}>Native Performance</h3>
            </div>
            <p className={styles.cardDesc}>
              Compiled directly down to WebAssembly & native C++ SIMD routines. Instantaneous execution with zero runtime overhead or garbage collection pauses.
            </p>

            {/* Visual Micro-illustration */}
            <div className={styles.codeSnippetBox}>
              <div className={styles.codeHeader}>
                <span className={styles.codeDot} />
                <span className={styles.codeDot} />
                <span className={styles.codeDot} />
                <span className={styles.codeTitle}>katana_core.rs</span>
              </div>
              <pre className={styles.codeContent}>
                <code>{`fn solve_physics_constraints(particles: &mut VoxelGrid) {
    particles.par_iter_mut().for_each(|p| {
        p.apply_velocity(0.016);
        p.resolve_collisions();
    });
}`}</code>
              </pre>
            </div>
          </div>

          {/* Card 2: Medium Card (Harmonic Tuning) */}
          <div className={`${styles.bentoCard} ${styles.cardMedium}`}>
            <div className={styles.cardHeader}>
              <span className={styles.cardTag}>Architecture</span>
              <h3 className={styles.cardTitle}>Harmonic Tuning</h3>
            </div>
            <p className={styles.cardDesc}>
              Decoupled state management aligned like strings on an instrument. Predictable reactive flow across every layer.
            </p>
            <div className={styles.metricBadge}>
              <span className={styles.metricValue}>100%</span>
              <span className={styles.metricLabel}>Type Safety</span>
            </div>
          </div>

          {/* Card 3: Medium Card (Voxel Dispenser) */}
          <div className={`${styles.bentoCard} ${styles.cardMedium}`}>
            <div className={styles.cardHeader}>
              <span className={styles.cardTag}>GPU Canvas</span>
              <h3 className={styles.cardTitle}>Voxel Engine</h3>
            </div>
            <p className={styles.cardDesc}>
              Real-time WebGL particle dispersion and 3D mesh rendering running smoothly at locked 60+ FPS.
            </p>
            <div className={styles.fpsGraphic}>
              <div className={styles.fpsBar} style={{ height: "40%" }} />
              <div className={styles.fpsBar} style={{ height: "65%" }} />
              <div className={styles.fpsBar} style={{ height: "85%" }} />
              <div className={styles.fpsBar} style={{ height: "100%" }} />
              <div className={styles.fpsBar} style={{ height: "95%" }} />
              <span className={styles.fpsLabel}>60 FPS Locked</span>
            </div>
          </div>

          {/* Card 4: Small Card (Zero Boilerplate) */}
          <div className={`${styles.bentoCard} ${styles.cardSmall}`}>
            <div className={styles.cardHeader}>
              <span className={styles.cardTag}>DX</span>
              <h3 className={styles.cardTitle}>Zero Boilerplate</h3>
            </div>
            <p className={styles.cardDesc}>
              Pre-tuned hooks, type-safe routes, and single-command deployment routines out of the box.
            </p>
          </div>

          {/* Card 5: Small Card (Precision Shield) */}
          <div className={`${styles.bentoCard} ${styles.cardSmall}`}>
            <div className={styles.cardHeader}>
              <span className={styles.cardTag}>Security</span>
              <h3 className={styles.cardTitle}>Precision Shield</h3>
            </div>
            <p className={styles.cardDesc}>
              Ironclad end-to-end encryption, automated audit checks, and zero-trust security architecture.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

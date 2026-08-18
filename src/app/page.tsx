"use client";

import { useState, useEffect } from "react";
import styles from "./Home.module.css";
import IntroScreen from "../components/IntroScreen";
import LeafParticles from "../components/LeafParticles";
import StanceSelector, { StanceType } from "../components/StanceSelector";
import ShowcaseGrid from "../components/ShowcaseGrid";
import HaikuContact from "../components/HaikuContact";
import AudioToggle from "../components/AudioToggle";
import AboutMe from "../components/AboutMe";
import TechStack from "../components/TechStack";
import Socials from "../components/Socials";
import Chronicle from "../components/Chronicle";
import { useSoundscape } from "../hooks/useSoundscape";

export default function Home() {
  const [hasEntered, setHasEntered] = useState(false);
  const [activeStance, setActiveStance] = useState<StanceType>("wind");
  const [inkBleeding, setInkBleeding] = useState(false);
  const [cinematicMode, setCinematicMode] = useState(true);

  // Hook for Web Audio API synthesis
  const { audioEnabled, toggleAudio, playSlash, playStanceSwitch, playGong } = useSoundscape();

  const handleEnter = (enableAudio: boolean) => {
    setHasEntered(true);
    if (enableAudio) {
      setTimeout(() => {
        toggleAudio();
      }, 100);
    }
  };

  const handleChangeStance = (stance: StanceType, index: number) => {
    if (stance === activeStance) return;
    
    playStanceSwitch(index);
    setInkBleeding(true);
    setTimeout(() => {
      setActiveStance(stance);
      setInkBleeding(false);
    }, 400);
  };

  // Content for dynamic stance hero text
  const STANCE_HERO_CONTENT: Record<StanceType, { title: string; subtitle: string; description: string }> = {
    stone: {
      title: "STONE STANCE",
      subtitle: "Unbreakable Foundation & Core Systems",
      description: "Heavy strikes against solid architecture. Master of data structures, Go, and low-level algorithms.",
    },
    water: {
      title: "WATER STANCE",
      subtitle: "Fluid UI & Adaptive Interfaces",
      description: "Flowing like a mountain stream. Expert in dynamic React layouts, responsive web design, and smooth user flows.",
    },
    wind: {
      title: "WIND STANCE",
      subtitle: "Swift Performance & Web Motion",
      description: "Sweeping away latency with rapid particle canvases, Web Audio soundscapes, and high tracking typography.",
    },
    moon: {
      title: "MOON STANCE",
      subtitle: "Relentless Power & AI Innovation",
      description: "Overwhelming complexity with raw strength. Crafting LLM chains, agentic workflows, and creative R&D.",
    },
  };

  const hero = STANCE_HERO_CONTENT[activeStance];

  // Keyboard shortcut listener ('C' toggles letterbox cinematic mode)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "c" || e.key === "C") {
        setCinematicMode((prev) => !prev);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <>
      {/* Background Interactive Leaves Particle System */}
      <LeafParticles activeStance={activeStance} />

      {/* Dynamic Stance Backdrop Image Layers */}
      <div className={styles.backgroundStack}>
        <div className={`${styles.bgLayer} ${activeStance === "stone" ? styles.activeBg : ""}`} style={{ backgroundImage: "url('/images/stone.png')" }} />
        <div className={`${styles.bgLayer} ${activeStance === "water" ? styles.activeBg : ""}`} style={{ backgroundImage: "url('/images/water.png')" }} />
        <div className={`${styles.bgLayer} ${activeStance === "wind" ? styles.activeBg : ""}`} style={{ backgroundImage: "url('/images/wind.png')" }} />
        <div className={`${styles.bgLayer} ${activeStance === "moon" ? styles.activeBg : ""}`} style={{ backgroundImage: "url('/images/moon.png')" }} />
        <div className={styles.vignetteOverlay} />
      </div>

      <div className={`${styles.container} ${cinematicMode ? "cinematic-letterbox" : ""}`}>
        {/* Intro Screen */}
        {!hasEntered && <IntroScreen onEnter={handleEnter} />}

        {/* Global Widescreen Cinema Letterbox */}
        <div className="letterbox-top" />
        <div className="letterbox-bottom" />

        {/* Ink bleed transition overlay */}
        <div className={`ink-overlay ${inkBleeding ? "bleeding" : ""}`} />

        {hasEntered && (
          <>
            {/* Header Navigation */}
            <header className={styles.header}>
              <div className={styles.navBrand}>
                <span className={styles.brandCrest}>境</span>
                <span className={styles.brandText}>DIVYANSH</span>
              </div>
              <nav className={styles.navMenu}>
                <a href="#about" className={styles.navLink} onClick={playSlash}>
                  About
                </a>
                <a href="#deeds" className={styles.navLink} onClick={playSlash}>
                  Deeds
                </a>
                <a href="#chronicle" className={styles.navLink} onClick={playSlash}>
                  Chronicle
                </a>
                <a href="#techniques" className={styles.navLink} onClick={playSlash}>
                  Techniques
                </a>
                <a href="#shrine" className={styles.navLink} onClick={playSlash}>
                  Shrine
                </a>
                <button
                  onClick={() => {
                    setCinematicMode(!cinematicMode);
                    playSlash();
                  }}
                  className={styles.cinematicToggle}
                  title="Toggle Letterbox (Press 'C')"
                >
                  {cinematicMode ? "Cinematic: On" : "Cinematic: Off"}
                </button>
              </nav>
            </header>

            <main className={styles.main}>
              {/* Hero Section */}
              <section className={styles.section} id="hero">
                <div className={styles.heroContent}>
                  <span className={styles.heroDescription}>{hero.description}</span>
                  <h1 className={styles.heroTitle}>{hero.title}</h1>
                  <p className={styles.heroSubtitle}>{hero.subtitle}</p>
                  
                  <div className={styles.scrollIndicator}>
                    <span className={styles.scrollText}>Scroll Down to Journey</span>
                    <span className={styles.scrollArrow}>↓</span>
                  </div>
                </div>
              </section>

              {/* About Me Section */}
              <section className={styles.section} id="about">
                <AboutMe onHoverCard={playSlash} />
              </section>

              {/* Showcase Grid Section */}
              <section className={styles.section} id="deeds">
                <ShowcaseGrid activeStance={activeStance} onHoverCard={playSlash} />
              </section>

              {/* Career Chronicle Section */}
              <section className={styles.section} id="chronicle">
                <Chronicle onHoverEvent={playSlash} />
              </section>

              {/* Tech Stack Section */}
              <section className={styles.section} id="techniques">
                <TechStack onHoverNode={playSlash} />
              </section>

              {/* Haiku Contact Section */}
              <section className={styles.section} id="shrine">
                <div className={styles.shrineHeader}>
                  <h2 className={styles.shrineTitle}>The Golden Shrine</h2>
                  <p className={styles.shrineSubtitle}>Send a message to seal a blood covenant or trade scrolls</p>
                </div>
                <HaikuContact onSubmitMessage={playGong} />
              </section>

              {/* Socials & Copyright Footer */}
              <Socials onHover={playSlash} />
            </main>

            {/* Bottom HUD Controls */}
            <AudioToggle audioEnabled={audioEnabled} onToggle={toggleAudio} />
            <StanceSelector activeStance={activeStance} onChangeStance={handleChangeStance} />
          </>
        )}
      </div>
    </>
  );
}

"use client";

import { useState, useEffect } from "react";
import styles from "./Navbar.module.css";

interface NavbarProps {
  isLightMode?: boolean;
  onSkillHubClick?: () => void;
}

export default function Navbar({ isLightMode = false, onSkillHubClick }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`${styles.navbar} ${isLightMode ? styles.lightNavbar : styles.darkNavbar} ${
        scrolled ? styles.scrolledNavbar : ""
      }`}
    >
      <div className={styles.navContainer}>
        {/* Brand Logo */}
        <a href="#hero" className={styles.brand}>
          <div className={styles.brandIcon}>
            <span className={styles.stringWave} />
          </div>
          <span className={styles.brandName}>StringTune</span>
        </a>

        {/* Right Action Button */}
        <div className={styles.actions}>
          <button
            onClick={onSkillHubClick}
            className={styles.skillHubBtn}
            aria-label="Open Skill Hub"
          >
            <span className={styles.btnDot} />
            <span className={styles.btnText}>Skill Hub</span>
          </button>
        </div>
      </div>
    </header>
  );
}

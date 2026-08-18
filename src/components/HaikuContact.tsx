"use client";

import { useState } from "react";
import styles from "./HaikuContact.module.css";

interface HaikuContactProps {
  onSubmitMessage: () => void; // To play gong sound in parent
}

export default function HaikuContact({ onSubmitMessage }: HaikuContactProps) {
  const [formData, setFormData] = useState({
    name: "",
    message: "",
    email: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [animating, setAnimating] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.message || !formData.email) return;

    setAnimating(true);
    onSubmitMessage(); // Trigger gong/drum sound

    setTimeout(() => {
      setSubmitted(true);
      setAnimating(false);
      // Reset form after delay
      setTimeout(() => {
        setSubmitted(false);
        setFormData({ name: "", message: "", email: "" });
      }, 5000);
    }, 1500);
  };

  return (
    <div className={styles.container}>
      <div className={styles.scrollWrapper}>
        <div className={`${styles.parchment} parchment-texture ${submitted ? styles.stamped : ""} ${animating ? styles.sealing : ""}`}>
          <div className={styles.innerBorder}>
            <div className={styles.scrollHeader}>
              <span className={styles.kanjiStamp}>印</span>
              <h3 className={styles.title}>Compose a Scroll</h3>
              <p className={styles.subtitle}>Three verses to signal the Ghost</p>
            </div>

            {submitted ? (
              <div className={styles.successScreen}>
                <div className={styles.sealStamp}>
                  <span>DIV</span>
                  <span>印</span>
                </div>
                <h4 className={styles.successTitle}>Scroll Sent</h4>
                <p className={styles.successMsg}>
                  Your message has been carried on the wind. <br /> Expect a response at dawn.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className={styles.form}>
                {/* Verse 1: Name */}
                <div className={styles.verseGroup}>
                  <label className={styles.verseLabel} htmlFor="name">
                    Verse I: The Caller (Name / Clan)
                  </label>
                  <input
                    type="text"
                    id="name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className={styles.verseInput}
                    placeholder="Enter your name..."
                    required
                    disabled={animating}
                  />
                  <span className={styles.syllableGuide}>Identify yourself</span>
                </div>

                {/* Verse 2: Message */}
                <div className={styles.verseGroup}>
                  <label className={styles.verseLabel} htmlFor="message">
                    Verse II: The Purpose (Quest / Details)
                  </label>
                  <textarea
                    id="message"
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className={styles.verseArea}
                    placeholder="Describe your project or message..."
                    required
                    rows={4}
                    disabled={animating}
                  />
                  <span className={styles.syllableGuide}>Seek counsel on these deeds</span>
                </div>

                {/* Verse 3: Contact */}
                <div className={styles.verseGroup}>
                  <label className={styles.verseLabel} htmlFor="email">
                    Verse III: The Beacon (Email / Connection)
                  </label>
                  <input
                    type="email"
                    id="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className={styles.verseInput}
                    placeholder="Enter your email address..."
                    required
                    disabled={animating}
                  />
                  <span className={styles.syllableGuide}>Leave a sign in the mist</span>
                </div>

                <div className={styles.formFooter}>
                  <button
                    type="submit"
                    className={`${styles.submitBtn} ${animating ? styles.btnLoading : ""}`}
                    disabled={animating}
                  >
                    {animating ? "Forging Seal..." : "Strike the Gong (Send)"}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

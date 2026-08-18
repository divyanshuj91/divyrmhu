"use client";

import styles from "./AudioToggle.module.css";

interface AudioToggleProps {
  audioEnabled: boolean;
  onToggle: () => void;
}

export default function AudioToggle({ audioEnabled, onToggle }: AudioToggleProps) {
  return (
    <button
      onClick={onToggle}
      className={styles.toggleBtn}
      aria-label={audioEnabled ? "Mute soundscape" : "Unmute soundscape"}
      title={audioEnabled ? "Silence Soundscape" : "Awaken Soundscape"}
    >
      <div className={styles.iconContainer}>
        {audioEnabled ? (
          /* Wind / Audio waves playing */
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className={styles.playingIcon}
          >
            <path d="M12 2v20M17 5v14M22 9v6M7 8v8M2 10v4" />
          </svg>
        ) : (
          /* Muted wind icon */
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className={styles.mutedIcon}
          >
            <path d="M11 5L6 9H2v6h4l5 4V5zM23 9l-6 6M17 9l6 6" />
          </svg>
        )}
      </div>
      <span className={styles.labelText}>
        {audioEnabled ? "SOUNDSCAPE: ON" : "SOUNDSCAPE: OFF"}
      </span>
    </button>
  );
}

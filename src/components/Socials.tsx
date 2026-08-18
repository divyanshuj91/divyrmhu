"use client";

import styles from "./Socials.module.css";

interface SocialLink {
  name: string;
  url: string;
  subtitle: string;
  handle: string;
  icon: React.ReactNode;
}

export default function Socials({ onHover }: { onHover?: () => void }) {
  const SOCIALS: SocialLink[] = [
    {
      name: "GitHub",
      url: "#",
      subtitle: "The Code Keep",
      handle: "@divyansh-dev",
      icon: (
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
          <path d="M9 18c-4.51 2-5-2-7-2" />
        </svg>
      ),
    },
    {
      name: "LinkedIn",
      url: "#",
      subtitle: "Professional Alliance",
      handle: "divyansh-profile",
      icon: (
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
          <rect width="4" height="12" x="2" y="9" />
          <circle cx="4" cy="4" r="2" />
        </svg>
      ),
    },
    {
      name: "X / Twitter",
      url: "#",
      subtitle: "The Signal Mist",
      handle: "@divyansh_tweets",
      icon: (
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M4 4l11.733 16h4.267l-11.733 -16z" />
          <path d="M4 20l6.768 -6.768m2.46 -2.46l6.772 -6.772" />
        </svg>
      ),
    },
    {
      name: "Instagram",
      url: "#",
      subtitle: "The Scenic Scroll",
      handle: "@divyansh.art",
      icon: (
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
          <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
        </svg>
      ),
    },
    {
      name: "Email",
      url: "mailto:divyansh@example.com",
      subtitle: "Carrier Pigeon",
      handle: "divyansh@example.com",
      icon: (
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <rect width="20" height="16" x="2" y="4" rx="2" />
          <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
        </svg>
      ),
    },
  ];

  return (
    <div className={styles.container}>
      <div className={styles.dividerLine} />
      
      <div className={styles.socialsList}>
        {SOCIALS.map((social) => (
          <a
            key={social.name}
            href={social.url}
            onMouseEnter={onHover}
            className={styles.socialNode}
            target="_blank"
            rel="noopener noreferrer"
            title={`${social.name} - ${social.subtitle}`}
          >
            <div className={styles.crestCircle}>
              {social.icon}
              {/* Floating Japanese kanji watermark inside crest */}
              <span className={styles.kanjiBg}>盟</span>
              {/* Thin dash ring inside */}
              <div className={styles.innerRing} />
            </div>

            <div className={styles.socialText}>
              <h4 className={styles.socialName}>{social.name}</h4>
              <span className={styles.socialHandle}>{social.handle}</span>
            </div>
          </a>
        ))}
      </div>

      <div className={styles.footerBrand}>
        <p className={styles.copyright}>
          © 2026 DIVYANSH. All rights protected under the code of honor.
        </p>
      </div>
    </div>
  );
}

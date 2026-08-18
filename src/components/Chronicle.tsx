"use client";

import styles from "./Chronicle.module.css";

interface TimelineEvent {
  role: string;
  company: string;
  period: string;
  title: string; // Ghost of Tsushima "Tale" style title
  description: string;
  achievements: string[];
}

const TIMELINE_EVENTS: TimelineEvent[] = [
  {
    role: "Senior Software Engineer",
    company: "Sakai Tech Clan",
    period: "2025 - Present",
    title: "The Tale of the Master Architect",
    description: "Spearheaded distributed system design and performance optimizations for large-scale microservice grids.",
    achievements: [
      "Optimized Raft DB consensus execution path, improving transaction throughput by 42%.",
      "Mentored 6 junior engineers in strict TypeScript design patterns and core systems logic.",
      "Designed serverless WASM deployment routers, reducing cold starts to 0ms."
    ],
  },
  {
    role: "Founding Engineer",
    company: "Edo Startup Syndicate",
    period: "2024 - 2025",
    title: "The Tale of the Quick Forge",
    description: "Bootstrapped fluid frontend applications and vector-based interactive canvas interfaces.",
    achievements: [
      "Created a web-based vector canvas editor supporting real-time SVG rendering at locked 60+ FPS.",
      "Wrote and published a modular glassmorphic component library styled with ink-brush aesthetics.",
      "Integrated TensorFlow agent pipelines for generative audio synthesis models."
    ],
  },
  {
    role: "Software Developer",
    company: "Shogun Systems Corp",
    period: "2022 - 2024",
    title: "The Tale of the Unyielding Shield",
    description: "Developed robust backend databases, socket pipelines, and transactional database schemas.",
    achievements: [
      "Redesigned high-throughput Postgres indexing pipelines, shaving database latencies by 35%.",
      "Built resilient socket-based real-time data sync networks using Go and gRPC protocols.",
      "Established strict CI/CD linting configurations, ensuring 100% test coverage benchmarks."
    ],
  },
  {
    role: "Apprentice Coder",
    company: "Tsushima Tech Academy",
    period: "2018 - 2022",
    title: "The Tale of the Early Path",
    description: "Completed rigorous studies in computational algorithms, SIMD architectures, and physics modeling.",
    achievements: [
      "Graduated with Highest Honors in Computer Science & Applied Physics.",
      "Coded a rigid-body physics solver simulator from scratch using raw C++ and OpenGL pipelines.",
      "Represented the academy in national algorithmic chess and pathfinding tournaments."
    ],
  },
];

export default function Chronicle({ onHoverEvent }: { onHoverEvent?: () => void }) {
  return (
    <div className={styles.container}>
      <div className={styles.sectionHeader}>
        <span className={styles.badge}>Tales of Legend</span>
        <h2 className={styles.title}>The Chronicle</h2>
        <p className={styles.subtitle}>A timeline of deeds and career milestones achieved along the path</p>
      </div>

      <div className={styles.timelineContainer}>
        {/* The central timeline line */}
        <div className={styles.timelineLine} />

        <div className={styles.eventsList}>
          {TIMELINE_EVENTS.map((event, index) => {
            const isLeft = index % 2 === 0;
            return (
              <div
                key={event.title}
                className={`${styles.timelineItem} ${isLeft ? styles.itemLeft : styles.itemRight}`}
                onMouseEnter={onHoverEvent}
              >
                {/* Timeline node marker */}
                <div className={styles.nodeMarker}>
                  <span className={styles.nodeKnot}>印</span>
                </div>

                {/* Event Card Content */}
                <div className={styles.cardContent}>
                  <span className={styles.periodBadge}>{event.period}</span>
                  
                  <div className={styles.cardHeader}>
                    <span className={styles.roleText}>{event.role}</span>
                    <h3 className={styles.taleTitle}>{event.title}</h3>
                    <span className={styles.companyText}>@ {event.company}</span>
                  </div>

                  <p className={styles.description}>{event.description}</p>

                  <ul className={styles.achievementsList}>
                    {event.achievements.map((ach, i) => (
                      <li key={i} className={styles.achItem}>
                        <span className={styles.achBullet}>✦</span>
                        <span className={styles.achText}>{ach}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

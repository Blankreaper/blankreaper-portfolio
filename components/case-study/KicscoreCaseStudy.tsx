import Image from "next/image";
import styles from "./kicscore-case-study.module.css";

type Slice = {
  src: string;
  width: number;
  height: number;
  id?: string;
  priority?: boolean;
  className?: string;
};

const slices: Slice[] = [
  { src: "/case-studies/kicscore/01-hero.png", width: 1800, height: 1005, id: "kicscore-top", priority: true },
  { src: "/case-studies/kicscore/02-overview.png", width: 1800, height: 1090, id: "overview", className: styles.overviewSlice },
  { src: "/case-studies/kicscore/03-brand-rework.png", width: 1800, height: 1115, id: "brand-rework" },
  { src: "/case-studies/kicscore/04-brand-showcase.png", width: 1800, height: 1038 },
  { src: "/case-studies/kicscore/05-visual-identity.png", width: 1800, height: 1524, id: "visual-identity" },
  { src: "/case-studies/kicscore/06-league-showcase.png", width: 1800, height: 1064 },
  { src: "/case-studies/kicscore/07-thumbnail-design.png", width: 1800, height: 4048, id: "thumbnail-design" },
  { src: "/case-studies/kicscore/08-product-and-summary-start.png", width: 1800, height: 1115 },
  { src: "/case-studies/kicscore/09-summary-and-closing-start.png", width: 1800, height: 584, id: "project-summary" },
  { src: "/case-studies/kicscore/10-closing.png", width: 1800, height: 701 },
];

export default function KicscoreCaseStudy() {
  return (
    <article className={styles.page} aria-labelledby="kicscore-title">
      {/* Accessible/SEO copy. The visible artwork remains pixel-identical to the Figma export. */}
      <div className={styles.srOnly}>
        <h1 id="kicscore-title">KICScore — Visual Identity &amp; Content Design</h1>
        <p>
          KICScore is a sports-focused digital brand built around engaging visual content.
          The project focused on refreshing its visual identity and creating a stronger,
          more consistent visual direction across its logo, thumbnails, and branded mockups.
        </p>

        <h2>Brand Rework</h2>
        <p>
          Before: generic visual language, limited brand personality, and weak sports presence.
          After: a sharper recognizable mark, stronger visual presence, and a premium sports aesthetic.
        </p>

        <h2>Visual Identity</h2>
        <p>
          The system includes a logo mark, primary logo, wordmark, a green and black palette,
          and display typography.
        </p>

        <h2>Thumbnail Design</h2>
        <p>
          Translating the KICScore visual identity into engaging, high-impact digital content
          through a sports and gaming aesthetic, bold typography, dynamic composition, and a dark tonal system.
        </p>

        <h2>Project Summary</h2>
        <p>
          Reworking the original materials into a cohesive visual system was challenging yet rewarding.
          The sports × gaming direction gave me room to explore creatively while balancing colour,
          contrast, depth, and visual hierarchy.
        </p>
      </div>

      <div className={styles.canvas}>
        {slices.map((slice) => (
          <section
            key={slice.src}
            id={slice.id}
            className={`${styles.slice} ${slice.className ?? ""}`}
          >
            <Image
              src={slice.src}
              alt=""
              aria-hidden="true"
              width={slice.width}
              height={slice.height}
              priority={slice.priority}
              unoptimized
              sizes="(max-width: 1200px) 100vw, 1200px"
              className={styles.image}
              draggable={false}
            />

            {slice.id === "overview" && (
              <nav className={styles.hotspots} aria-label="Jump to KICScore case-study sections">
                <a className={`${styles.hotspot} ${styles.brandHotspot}`} href="#brand-rework">
                  <span className={styles.srOnly}>Brand Rework</span>
                </a>
                <a className={`${styles.hotspot} ${styles.identityHotspot}`} href="#visual-identity">
                  <span className={styles.srOnly}>Visual Identity</span>
                </a>
                <a className={`${styles.hotspot} ${styles.thumbnailHotspot}`} href="#thumbnail-design">
                  <span className={styles.srOnly}>Thumbnail Design</span>
                </a>
              </nav>
            )}
          </section>
        ))}
      </div>
    </article>
  );
}

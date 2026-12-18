"use client";

import { useContactLink } from "../../lib/use-contact-link";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";

type Category = "uiux" | "graphics";

type ProjectItem = {
  id: string;
  name: string;
  category: string;
};

const projectSequence: Record<Category, readonly ProjectItem[]> = {
  uiux: [
    { id: "project-01", name: "Transcend", category: "Real-Life Leveling System UI/UX Design" },
    { id: "project-02", name: "kirk", category: "Social Media App UI/UX Design" },
    { id: "project-03", name: "tootsy", category: "Footwear E-Commerce UI/UX Design" },
  ],
  graphics: [
    { id: "kicscore", name: "KICSCORE", category: "Visual Identity & Content Design" },
    { id: "fastgo-travel", name: "FastGo Travel", category: "Promotional Design & Marketing Visuals" },
    { id: "landguru", name: "LandGuru", category: "Promotional Design & Marketing Visuals" },
  ],
};

function ArrowIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path d="M7 17 17 7" />
      <path d="M9 7h8v8" />
    </svg>
  );
}

function PointerIcon() {
  return (
    <svg
      className="case-contact-pointer"
      viewBox="0 0 72 92"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M12 7 61 44 39 49 51 76 39 82 27 55 12 72Z"
        fill="var(--panel)"
        stroke="var(--text)"
        strokeWidth="4"
        strokeLinejoin="round"
      />
      <path
        d="m31 58 9 20"
        fill="none"
        stroke="var(--muted)"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

export default function CaseStudyOutro({
  category,
  currentId,
}: {
  category: Category;
  currentId: string;
}) {
  const contactLink = useContactLink();
  const router = useRouter();
  const navigationTimer = useRef<number | undefined>(undefined);
  const contactRef = useRef<HTMLElement>(null);
  const [isLeaving, setIsLeaving] = useState(false);

  const nextProject = useMemo(() => {
    const projects = projectSequence[category];
    const currentIndex = projects.findIndex((project) => project.id === currentId);
    const safeIndex = currentIndex >= 0 ? currentIndex : 0;
    return projects[(safeIndex + 1) % projects.length];
  }, [category, currentId]);

  const nextHref = `/case-study/${category}/${nextProject.id}`;

  useEffect(() => {
    const contact = contactRef.current;
    if (!contact) return;
    const observer = new IntersectionObserver(([entry]) => {
      contact.classList.toggle("is-offscreen", !entry.isIntersecting);
    }, { rootMargin: "100px" });
    observer.observe(contact);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    router.prefetch(nextHref);
    setIsLeaving(false);
    return () => window.clearTimeout(navigationTimer.current);
  }, [nextHref, router]);

  const handleNextWork = () => {
    if (isLeaving) return;

    setIsLeaving(true);
    navigationTimer.current = window.setTimeout(() => {
      router.push(nextHref);
    }, 460);
  };

  return (
    <footer className="case-study-outro" aria-label="Continue through the portfolio">
      <section className="case-next-work-section" aria-labelledby="case-next-work-heading">
        <button
          className={`case-next-work-button ${isLeaving ? "is-leaving" : ""}`}
          type="button"
          data-cursor={`Next · ${nextProject.name}`}
          onClick={handleNextWork}
          disabled={isLeaving}
          aria-label={`View next ${category === "uiux" ? "UI/UX" : "graphics"} project: ${nextProject.name}`}
        >
          <span className="case-next-work-topline">
            <span className="case-next-work-kicker" id="case-next-work-heading">
              VIEW NEXT WORK
            </span>
          </span>

          <span className="case-next-work-main">
            <span className="case-next-work-title">{nextProject.name}</span>
            <span className="case-next-work-arrow" aria-hidden="true">
              <ArrowIcon />
            </span>
          </span>

          <span className="case-next-work-category">{nextProject.category}</span>
          <span className="case-next-work-sweep" aria-hidden="true" />
        </button>
      </section>

      <section ref={contactRef} className="case-contact-section" aria-labelledby="case-contact-heading">
        <div className="case-contact-grid" aria-hidden="true" />
        <span className="case-contact-orbit case-contact-orbit-one" aria-hidden="true">LET&apos;S TALK</span>
        <span className="case-contact-orbit case-contact-orbit-two" aria-hidden="true">COLLABORATE</span>

        <div className="case-contact-copy">
          <p className="case-contact-kicker">
            <span className="case-contact-mail-icon" aria-hidden="true">✉</span>
            GOT SOMETHING IN MIND?
          </p>
          <h2 id="case-contact-heading">
            LET&apos;S TURN THE IDEA<br />
            <span>INTO SOMETHING REAL.</span>
          </h2>
          <p className="case-contact-body">
            Need a product interface, a visual direction, or just a second pair of eyes?
            Send the idea my way and let&apos;s see where it can go.
          </p>
        </div>

        <div className="case-contact-action">
          <p className="case-contact-side-note">
            A short brief is enough.<br />
            We can figure out the rest together.
          </p>

          <div className="case-contact-button-wrap">
            <span className="contact-button-shell case-contact-button-shell">
              <span className="contact-border-glow" aria-hidden="true">
                <svg viewBox="0 0 100 40" preserveAspectRatio="none">
                  <defs>
                    <linearGradient id="case-contact-spectrum" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#2868ff" />
                      <stop offset="100%" stopColor="#9d42ff" />
                    </linearGradient>
                  </defs>
                  <rect
                    x="1.5"
                    y="1.5"
                    width="97"
                    height="37"
                    rx="12"
                    fill="none"
                    stroke="url(#case-contact-spectrum)"
                    strokeWidth="8"
                    strokeLinecap="round"
                    strokeDasharray="26 220"
                    strokeDashoffset="0"
                  />
                </svg>
              </span>
              <a
                className="contact-button case-contact-button magnetic-target"
                {...contactLink}
              >
                <span className="contact-label">DROP A MESSAGE</span>
                <ArrowIcon />
              </a>
            </span>

            <PointerIcon />
            <span className="case-contact-ping case-contact-ping-one" aria-hidden="true" />
            <span className="case-contact-ping case-contact-ping-two" aria-hidden="true" />
          </div>
        </div>
      </section>

      <div className={`case-route-dissolve ${isLeaving ? "is-active" : ""}`} aria-hidden="true" />
    </footer>
  );
}

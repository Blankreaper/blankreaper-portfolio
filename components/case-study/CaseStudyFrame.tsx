"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type ReactNode } from "react";
import ThemeSync from "../../app/theme-sync";
import Cursor from "../../app/cursor";
import SideNav from "../../app/side-nav";
import CustomScrollbar from "../../app/custom-scrollbar";

type FrameProps = {
  sections: readonly { id: string; label: string }[];
  label: string;
  offsetHeader?: boolean;
  children: ReactNode;
};

export default function CaseStudyFrame({ sections, label, offsetHeader, children }: FrameProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [activeSection, setActiveSection] = useState(0);
  const [showTopButton, setShowTopButton] = useState(false);

  useEffect(() => {
    const container = scrollRef.current;
    if (!container) return;

    const targets = sections.map(({ id }) => document.getElementById(id));
    let tops: number[] = [];
    let active = -1;
    let visible = false;

    const updateActiveSection = () => {
      const scroll = container.scrollTop;
      const marker = scroll + container.clientHeight * 0.3;
      let next = 0;
      tops.forEach((top, index) => {
        if (top <= marker) next = index;
      });
      if (next !== active) {
        active = next;
        setActiveSection(next);
      }
      if (visible !== (scroll > 220)) {
        visible = scroll > 220;
        setShowTopButton(visible);
      }
    };

    // Font loading, image decoding and responsive reflow can move the markers.
    // Scrolling alone doesn't change their positions within the content.
    const measure = () => {
      const origin = container.getBoundingClientRect().top - container.scrollTop;
      tops = targets.map(el => el ? el.getBoundingClientRect().top - origin : Infinity);
      updateActiveSection();
    };
    const observer = new ResizeObserver(measure);
    observer.observe(container);
    const article = container.querySelector("article");
    if (article) observer.observe(article);
    targets.forEach(el => { if (el) observer.observe(el); });
    measure();
    container.addEventListener("scroll", updateActiveSection, { passive: true });
    return () => {
      observer.disconnect();
      container.removeEventListener("scroll", updateActiveSection);
    };
  }, [sections]);

  const scrollBehavior = () =>
    offsetHeader && window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";

  const jumpTo = (id: string) => {
    const container = scrollRef.current;
    const section = document.getElementById(id);
    if (!container || !section) return;

    const containerRect = container.getBoundingClientRect();
    const sectionRect = section.getBoundingClientRect();
    const header = offsetHeader ? container.querySelector<HTMLElement>(".case-study-frame-top") : null;
    const top = Math.max(0, sectionRect.top - containerRect.top + container.scrollTop - (header?.offsetHeight ?? 0));

    container.scrollTo({
      top,
      behavior: scrollBehavior(),
    });
  };

  return (
    <main className="site-shell case-study-shell">
      <section className="hero case-study-hero">
        <ThemeSync />
        <Cursor />

        <div ref={scrollRef} className="main-content case-study-content case-route-enter">
          <div className="case-study-frame-top">
            <Link className="case-return-button" href="/">
              ← RETURN
            </Link>
          </div>

          <div className="case-section-dots" aria-label={label}>
            {sections.map((section, index) => (
              <button
                key={section.id}
                type="button"
                className={`case-section-dot ${
                  activeSection === index ? "active" : ""
                }`}
                aria-label={`Jump to ${section.label}`}
                aria-current={activeSection === index ? "true" : undefined}
                onClick={() => jumpTo(section.id)}
              />
            ))}
          </div>

          {children}

          <button
            className={`case-top-button ${
              showTopButton ? "is-visible" : ""
            }`}
            type="button"
            onClick={() =>
              scrollRef.current?.scrollTo({
                top: 0,
                behavior: scrollBehavior(),
              })
            }
            aria-label="Back to top"
          >
            ↑
          </button>
        </div>

        <CustomScrollbar scrollRef={scrollRef} />
        <SideNav />
      </section>
    </main>
  );
}

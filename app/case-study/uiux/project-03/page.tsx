"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import ThemeSync from "../../../theme-sync";
import Cursor from "../../../cursor";
import SideNav from "../../../side-nav";
import CustomScrollbar from "../../../custom-scrollbar";
import TootsyCaseStudy from "../../../../components/case-study/TootsyCaseStudy";
import CaseStudyOutro from "../../../../components/case-study/CaseStudyOutro";

const sections = [
  { id: "tootsy-overview", label: "OVERVIEW" },
  { id: "tootsy-discovery", label: "DISCOVERY" },
  { id: "tootsy-products", label: "PRODUCT EXPERIENCE" },
  { id: "tootsy-themes", label: "LIGHT & DARK" },
  { id: "tootsy-identity", label: "VISUAL LANGUAGE" },
  { id: "tootsy-summary", label: "PROJECT SUMMARY" },
] as const;

export default function TootsyCaseStudyPage() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [activeSection, setActiveSection] = useState(0);
  const [showTopButton, setShowTopButton] = useState(false);

  useEffect(() => {
    const container = scrollRef.current;
    if (!container) return;

    const getSectionTop = (id: string) => {
      const section = document.getElementById(id);
      if (!section) return null;

      const containerRect = container.getBoundingClientRect();
      const sectionRect = section.getBoundingClientRect();

      return sectionRect.top - containerRect.top + container.scrollTop;
    };

    const updateActiveSection = () => {
      const marker = container.scrollTop + container.clientHeight * 0.3;
      let active = 0;

      sections.forEach((section, index) => {
        const top = getSectionTop(section.id);
        if (top !== null && top <= marker) active = index;
      });

      setActiveSection(active);
      setShowTopButton(container.scrollTop > 220);
    };

    updateActiveSection();
    container.addEventListener("scroll", updateActiveSection, { passive: true });
    window.addEventListener("resize", updateActiveSection);

    return () => {
      container.removeEventListener("scroll", updateActiveSection);
      window.removeEventListener("resize", updateActiveSection);
    };
  }, []);

  const jumpTo = (id: string) => {
    const container = scrollRef.current;
    const section = document.getElementById(id);
    if (!container || !section) return;

    const containerRect = container.getBoundingClientRect();
    const sectionRect = section.getBoundingClientRect();
    const header = container.querySelector<HTMLElement>(".case-study-frame-top");
    const top = Math.max(0, sectionRect.top - containerRect.top + container.scrollTop - (header?.offsetHeight ?? 0));

    container.scrollTo({
      top,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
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

          <div className="case-section-dots" aria-label="tootsy case study sections">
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

          <TootsyCaseStudy />

          <CaseStudyOutro category="uiux" currentId="project-03" />

          <button
            className={`case-top-button ${
              showTopButton ? "is-visible" : ""
            }`}
            type="button"
            onClick={() =>
              scrollRef.current?.scrollTo({
                top: 0,
                behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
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

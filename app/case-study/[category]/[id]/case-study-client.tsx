"use client";

import Link from "next/link";
import { use, useEffect, useMemo, useRef, useState } from "react";
import ThemeSync from "../../../theme-sync";
import Cursor from "../../../cursor";
import SideNav from "../../../side-nav";
import CustomScrollbar from "../../../custom-scrollbar";
import CaseStudyOutro from "../../../../components/case-study/CaseStudyOutro";

const projectData = {
  uiux: {
    "project-01": { number: "01", name: "Transcend", category: "Real-Life Leveling System UI/UX Design" },
    "project-02": { number: "02", name: "kirk", category: "Social Media App UI/UX Design" },
    "project-03": { number: "03", name: "tootsy", category: "Footwear E-Commerce UI/UX Design" },
  },
  graphics: {
    kicscore: { number: "01", name: "KICSCORE", category: "Visual Identity & Content Design" },
    "fastgo-travel": { number: "02", name: "FastGo Travel", category: "Promotional Design & Marketing Visuals" },
    "landguru": { number: "03", name: "LandGuru", category: "Promotional Design & Marketing Visuals" },
  },
} as const;

type Category = keyof typeof projectData;

const defaultSections = ["OVERVIEW", "PROCESS", "OUTCOME", "NEXT"];

export default function CaseStudyPage({
  params,
  images = [],
}: {
  params: Promise<{ category: string; id: string }>;
  images?: string[];
}) {
  const { category: rawCategory, id } = use(params);
  const category = rawCategory as Category;
  const project = useMemo(() => {
    if (!projectData[category]) return null;
    return (projectData[category] as Record<string, { number: string; name: string; category: string }>)[id] ?? null;
  }, [category, id]);

  const sections = images.length ? ["OVERVIEW", ...images.map((_, i) => `VISUAL ${i + 1}`)] : defaultSections;
  const scrollRef = useRef<HTMLDivElement>(null);
  const sectionRefs = useRef<(HTMLElement | null)[]>([]);
  const [activeSection, setActiveSection] = useState(0);
  const [showTopButton, setShowTopButton] = useState(false);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;

    const updateActive = () => {
      const offset = el.scrollTop + el.clientHeight * 0.3;
      let active = 0;
      sectionRefs.current.forEach((section, index) => {
        if (section && section.offsetTop <= offset) active = index;
      });
      setActiveSection(active);
      setShowTopButton(el.scrollTop > 220);
    };

    updateActive();
    el.addEventListener("scroll", updateActive, { passive: true });
    return () => el.removeEventListener("scroll", updateActive);
  }, [category, id]);

  const jumpTo = (index: number) => {
    sectionRefs.current[index]?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  if (!project) {
    return (
      <main className="site-shell">
        <section className="hero case-study-hero">
          <ThemeSync />
          <Cursor />
          <div className="case-not-found">
            <Link className="case-return-button" href="/">← RETURN</Link>
            <div>
              <p className="case-eyebrow">404</p>
              <h1>CASE STUDY NOT FOUND</h1>
            </div>
          </div>
          <SideNav />
        </section>
      </main>
    );
  }

  const workNumber = category === "graphics" ? "02" : "01";

  return (
    <main className="site-shell case-study-shell">
      <section className="hero case-study-hero">
        <ThemeSync />
        <Cursor />

        <div key={`${category}-${id}`} ref={scrollRef} className="main-content case-study-content case-route-enter">
          <div className="case-study-frame-top">
            <Link className="case-return-button" href="/">← RETURN</Link>
          </div>

          <div className="case-section-dots" aria-label="Case study sections">
            {sections.map((label, index) => (
              <button
                key={label}
                type="button"
                className={`case-section-dot ${activeSection === index ? "active" : ""}`}
                aria-label={`Jump to ${label}`}
                aria-current={activeSection === index ? "true" : undefined}
                onClick={() => jumpTo(index)}
              />
            ))}
          </div>

          {images.length ? <>
            <section ref={(node) => { sectionRefs.current[0] = node; }} className="case-section case-overview">
              <div className="case-title-block"><p className="case-eyebrow">Works / {workNumber}</p><h1>{project.name}</h1><p className="case-category">{project.category}</p></div>
            </section>
            {images.map((src, index) => <section key={src} ref={(node) => { sectionRefs.current[index + 1] = node; }}><img src={src} alt={`${project.name} case study visual ${index + 1}`} style={{ width: "100%", height: "auto", display: "block" }} /></section>)}
          </> : <>
          <section
            ref={(node) => { sectionRefs.current[0] = node; }}
            className="case-section case-overview"
          >
            <div className="case-title-block">
              <p className="case-eyebrow">Works / {workNumber}</p>
              <h1>{project.name}</h1>
              <p className="case-category">{project.category}</p>
            </div>

            <div className="case-content-panel">
              <div className="case-panel-heading">
                <span>01</span>
                <span>PROJECT OVERVIEW</span>
              </div>
              <div className="case-overview-grid">
                <h2>A focused case study for <em>{project.name}</em>.</h2>
                <p>
                  This dedicated project page is designed around the portfolio frame:
                  clear sections, strong visual hierarchy, and room for the project's
                  real imagery, decisions, process, and final outcome.
                </p>
              </div>
            </div>
          </section>

          <section
            ref={(node) => { sectionRefs.current[1] = node; }}
            className="case-section case-detail-section"
          >
            <div className="case-section-heading">
              <span>02</span>
              <h2>PROCESS</h2>
            </div>
            <div className="case-process-grid">
              <article><span>01</span><h3>DISCOVER</h3><p>Research, direction, references and the problem being solved.</p></article>
              <article><span>02</span><h3>DEFINE</h3><p>Visual language, structure, hierarchy and interaction decisions.</p></article>
              <article><span>03</span><h3>DESIGN</h3><p>Exploration, refinement and the final visual system.</p></article>
            </div>
          </section>

          <section
            ref={(node) => { sectionRefs.current[2] = node; }}
            className="case-section case-detail-section"
          >
            <div className="case-section-heading">
              <span>03</span>
              <h2>OUTCOME</h2>
            </div>
            <div className="case-content-panel case-outcome-panel">
              <div className="case-panel-heading">
                <span>03</span>
                <span>FINAL DIRECTION</span>
              </div>
              <h2>Built to communicate clearly, look refined, and feel intentional.</h2>
              <div className="case-visual-grid">
                <div>VISUAL 01</div>
                <div>VISUAL 02</div>
                <div>VISUAL 03</div>
              </div>
            </div>
          </section>

          <section
            ref={(node) => { sectionRefs.current[3] = node; }}
            className="case-section case-detail-section case-next-section"
          >
            <div className="case-section-heading">
              <span>04</span>
              <h2>NEXT</h2>
            </div>
            <p className="case-next-copy">
              More project-specific imagery and detailed case-study content can be placed
              here while keeping the same frame and navigation system.
            </p>
          </section>

          </>}
          <CaseStudyOutro category={category} currentId={id} />

          <button
            className={`case-top-button ${showTopButton ? "is-visible" : ""}`}
            type="button"
            onClick={() => scrollRef.current?.scrollTo({ top: 0, behavior: "smooth" })}
            aria-label="Back to top"
          >
            ↑
          </button>
        </div>

        <CustomScrollbar key={`${category}-${id}`} scrollRef={scrollRef} />
        <SideNav />
      </section>
    </main>
  );
}

"use client";

import { useContactLink } from "../lib/use-contact-link";

import Link from "next/link";
import type { ProjectAssets } from "../lib/project-assets";
import { useEffect, useLayoutEffect, useRef, useState, type MouseEvent as ReactMouseEvent, type PointerEvent as ReactPointerEvent, type ReactNode } from "react";

const works = [
  { id: "uiux", label: "UI / UX", preview: "VIEW UI/UX" },
  { id: "graphics", label: "GRAPHICS\nDESIGN", preview: "VIEW GRAPHICS" },
];

const projects = {
  uiux: [
    { id: "project-01", number: "01", name: "Transcend", category: "Real-Life Leveling System UI/UX Design", demo: "https://www.figma.com/proto/3uozYgurZF2U6K9MI3mnCQ/Transcend-%C2%A9-Blankreaper" },
    { id: "project-02", number: "02", name: "kirk", category: "Social Media App UI/UX Design", demo: "https://xd.adobe.com/view/21fbd46a-beae-45d2-a8da-5ee2963e8e6f-74a8/" },
    { id: "project-03", number: "03", name: "tootsy", category: "Footwear E-Commerce UI/UX Design", demo: "https://xd.adobe.com/view/d8e27aef-5673-4e96-a113-436c2de65952-8db1/" },
  ],
  graphics: [
    { id: "kicscore", number: "01", name: "KICSCORE", category: "Visual Identity & Content Design" },
    { id: "fastgo-travel", number: "02", name: "FastGo Travel", category: "Promotional Design & Marketing Visuals" },
    { id: "landguru", number: "03", name: "LandGuru", category: "Promotional Design & Marketing Visuals" },
  ],
};

const fillCardImageStyle = {
  position: "absolute" as const,
  inset: 0,
  width: "100%",
  height: "100%",
  objectFit: "cover" as const,
  display: "block",
};

const RETURN_PROJECT_FILTER_KEY = "blankreaper-return-project-filter";

type LightboxRect = {
  left: number;
  top: number;
  width: number;
  height: number;
};

type LightboxImageState = {
  src: string;
  alt: string;
  source: LightboxRect;
  target: LightboxRect;
};

function Icon({ children }: { children: ReactNode }) {
  return <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">{children}</svg>;
}

function HomeIcon() { return <Icon><path d="M3.5 10.5 12 3.5l8.5 7"/><path d="M5.5 9.5V20h13V9.5"/><path d="M9.5 20v-6h5v6"/></Icon>; }
function CVIcon() { return <svg viewBox="0 0 40 40" aria-hidden="true" focusable="false"><text x="20" y="25" fill="currentColor" stroke="none" fontFamily="Arial, sans-serif" fontWeight="600" fontSize="22" textAnchor="middle">CV</text></svg>; }
function GithubIcon() { return <Icon><path d="M8.5 19.7c-3.8.9-4-1.8-5.5-2.3M15.5 21v-3.2c0-.9.1-1.5-.4-2 2.7-.3 5.5-1.4 5.5-5.9 0-1.3-.5-2.4-1.2-3.2.1-.3.5-1.6-.1-3.2 0 0-1-.3-3.3 1.2a11.3 11.3 0 0 0-6 0C7.7 7.2 6.7 7.5 6.7 7.5c-.6 1.6-.2 2.9-.1 3.2-.8.8-1.2 1.9-1.2 3.2 0 4.5 2.8 5.6 5.5 5.9-.5.4-.5 1.1-.4 2.2"/></Icon>; }
function LinkedInIcon() { return <Icon><rect x="4" y="4" width="16" height="16" rx="2"/><path d="M8 10v6M8 7.6v.1M11 16v-3.1a2.7 2.7 0 0 1 5.4 0V16M11 10v6"/></Icon>; }
function BehanceIcon() { return <Icon><path d="M4 6.5h5.1c2.4 0 3.8 1.1 3.8 3 0 1.2-.6 2.1-1.7 2.5 1.5.4 2.3 1.4 2.3 2.9 0 2.1-1.7 3.1-4.2 3.1H4V6.5Z"/><path d="M4 11.5h4.5c1.2 0 1.8-.5 1.8-1.5s-.6-1.4-1.8-1.4H4M4 16.3h4.9c1.3 0 2-.5 2-1.5s-.7-1.5-2-1.5H4M16 10.2h4.7M15.5 13.5c.2 2.9 4.6 3.4 5.4.7M15.5 13.5c0-2 1.2-3.5 3-3.5s3 1.5 3 3.5v.5h-6M17 7.5h3"/></Icon>; }
function DribbbleIcon() { return <Icon><circle cx="12" cy="12" r="9"/><path d="M5 7.4c3.8 2.7 8.5 3.6 14.3 2.4M7 18c2.4-3.2 5.8-5.1 10.3-5.7M8 4.2c2.9 2.7 4.7 5.9 5.5 9.9M4 13.5c3.7-.3 7.6-.1 11.8 1.1"/></Icon>; }
function ThemeIcon() { return <Icon><circle cx="12" cy="12" r="8.5"/><path d="M12 3.5a8.5 8.5 0 0 1 0 17Z"/></Icon>; }
function ArrowIcon() { return <Icon><path d="M5 19 19 5M8 5h11v11"/></Icon>; }

export default function Home({ assets }: { assets: Record<string, ProjectAssets> }) {
  const contactLink = useContactLink();
  const [splash, setSplash] = useState(true);
  const [theme, setTheme] = useState<"light" | "dark">("dark");
  const [themeReady, setThemeReady] = useState(false);
  const [cursor, setCursor] = useState({ x: 0, y: 0 });
  const [cursorVisible, setCursorVisible] = useState(false);
  const [preview, setPreview] = useState<string | null>(null);
  const [projectFilter, setProjectFilter] = useState<"uiux" | "graphics">("uiux");
  const [lightboxImage, setLightboxImage] = useState<LightboxImageState | null>(null);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const lightboxStageRef = useRef<HTMLDivElement>(null);
  const lightboxSourceRef = useRef<HTMLButtonElement | null>(null);
  const lightboxAnimationRef = useRef<Animation | null>(null);
  const lightboxClosingRef = useRef(false);
  const roleText = "UI/UX & Graphics Designer";
  const [typedRole, setTypedRole] = useState("");
  const [scrollThumb, setScrollThumb] = useState({ top: 0, height: 0 });
  const [scrollDragging, setScrollDragging] = useState(false);
  const mainContentRef = useRef<HTMLDivElement>(null);
  const scrollbarTrackRef = useRef<HTMLDivElement>(null);
  const dragStateRef = useRef({ startY: 0, startThumbTop: 0 });
  const blankreaperCardRef = useRef<HTMLSpanElement>(null);

  useLayoutEffect(() => {
    const returnFilter = window.sessionStorage.getItem(RETURN_PROJECT_FILTER_KEY);

    if (returnFilter === "uiux" || returnFilter === "graphics") {
      setProjectFilter(returnFilter);
    }

    window.sessionStorage.removeItem(RETURN_PROJECT_FILTER_KEY);
  }, []);

  useEffect(() => {
    const saved = window.localStorage.getItem("blankreaper-theme") as "light" | "dark" | null;
    if (saved === "light" || saved === "dark") setTheme(saved);
    setThemeReady(true);
    const timer = window.setTimeout(() => setSplash(false), 1150);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!themeReady) return;
    document.documentElement.dataset.theme = theme;
    window.localStorage.setItem("blankreaper-theme", theme);
  }, [theme, themeReady]);

  useEffect(() => {
    let cancelled = false;
    let timeoutId: number | undefined;

    const wait = (ms: number) => new Promise<void>((resolve) => {
      timeoutId = window.setTimeout(resolve, ms);
    });

    const typeLoop = async () => {
      await wait(1250);

      while (!cancelled) {
        for (let index = 1; index <= roleText.length && !cancelled; index += 1) {
          setTypedRole(roleText.slice(0, index));
          await wait(58);
        }

        if (cancelled) break;
        await wait(1800);

        for (let index = roleText.length - 1; index >= 0 && !cancelled; index -= 1) {
          setTypedRole(roleText.slice(0, index));
          await wait(38);
        }

        if (cancelled) break;
        await wait(550);
      }
    };

    typeLoop();

    return () => {
      cancelled = true;
      if (timeoutId !== undefined) window.clearTimeout(timeoutId);
    };
  }, []);

  const getLightboxTransform = (source: LightboxRect, target: LightboxRect) => {
    const sourceCenterX = source.left + source.width / 2;
    const sourceCenterY = source.top + source.height / 2;
    const targetCenterX = target.left + target.width / 2;
    const targetCenterY = target.top + target.height / 2;

    return `translate3d(${sourceCenterX - targetCenterX}px, ${sourceCenterY - targetCenterY}px, 0) scale(${source.width / target.width}, ${source.height / target.height})`;
  };

  const restoreLightboxSource = () => {
    const source = lightboxSourceRef.current;
    if (source) {
      source.style.visibility = "";
      source.classList.remove("is-lightbox-source");
    }

    document.documentElement.classList.remove("lightbox-transition-active");
    lightboxSourceRef.current = null;
  };

  const openLightbox = (
    event: ReactMouseEvent<HTMLButtonElement>,
    src: string,
    alt: string,
  ) => {
    if (lightboxImage || lightboxClosingRef.current) return;

    const source = event.currentTarget;
    lightboxSourceRef.current = source;

    // Neutralize the thumbnail hover transform before measuring it.
    document.documentElement.classList.add("lightbox-transition-active");
    source.classList.add("is-lightbox-source");

    const sourceRect = source.getBoundingClientRect();
    const sourceImage = source.querySelector("img");
    const naturalWidth = sourceImage?.naturalWidth || sourceRect.width;
    const naturalHeight = sourceImage?.naturalHeight || sourceRect.height;
    const mobile = window.innerWidth <= 700;
    const maxWidth = mobile ? window.innerWidth - 36 : window.innerWidth * 0.86;
    const maxHeight = window.innerHeight * (mobile ? 0.76 : 0.82);
    const scale = Math.min(maxWidth / naturalWidth, maxHeight / naturalHeight);
    const targetWidth = naturalWidth * scale;
    const targetHeight = naturalHeight * scale;

    setLightboxOpen(false);
    setLightboxImage({
      src,
      alt,
      source: {
        left: sourceRect.left,
        top: sourceRect.top,
        width: sourceRect.width,
        height: sourceRect.height,
      },
      target: {
        left: (window.innerWidth - targetWidth) / 2,
        top: (window.innerHeight - targetHeight) / 2,
        width: targetWidth,
        height: targetHeight,
      },
    });
  };

  useLayoutEffect(() => {
    if (!lightboxImage || !lightboxStageRef.current || lightboxClosingRef.current) return;

    const stage = lightboxStageRef.current;
    const source = lightboxSourceRef.current;
    const startTransform = getLightboxTransform(lightboxImage.source, lightboxImage.target);

    stage.style.opacity = "1";
    if (source) source.style.visibility = "hidden";

    lightboxAnimationRef.current?.cancel();
    lightboxAnimationRef.current = stage.animate(
      [
        {
          transform: startTransform,
          borderRadius: "13px",
          boxShadow: "0 0 0 rgba(0,0,0,0)",
        },
        {
          transform: "translate3d(0, 0, 0) scale(1, 1)",
          borderRadius: "14px",
          boxShadow: "0 28px 90px rgba(0,0,0,.38)",
        },
      ],
      {
        duration: 820,
        easing: "cubic-bezier(.22,.61,.36,1)",
        fill: "both",
      },
    );

    window.requestAnimationFrame(() => setLightboxOpen(true));
  }, [lightboxImage]);

  const closeLightbox = () => {
    if (!lightboxImage || lightboxClosingRef.current) return;

    const stage = lightboxStageRef.current;
    const source = lightboxSourceRef.current;

    if (!stage || !source) {
      restoreLightboxSource();
      setLightboxOpen(false);
      setLightboxImage(null);
      return;
    }

    lightboxClosingRef.current = true;
    setLightboxOpen(false);

    // Keep the source card in its neutral, non-hovered geometry for the return trip.
    source.classList.add("is-lightbox-source");
    const sourceRect = source.getBoundingClientRect();
    const freshSource: LightboxRect = {
      left: sourceRect.left,
      top: sourceRect.top,
      width: sourceRect.width,
      height: sourceRect.height,
    };
    const endTransform = getLightboxTransform(freshSource, lightboxImage.target);
    const computed = window.getComputedStyle(stage);
    const currentTransform = computed.transform === "none"
      ? "translate3d(0, 0, 0) scale(1, 1)"
      : computed.transform;

    lightboxAnimationRef.current?.cancel();
    lightboxAnimationRef.current = stage.animate(
      [
        {
          transform: currentTransform,
          borderRadius: computed.borderRadius || "14px",
          boxShadow: computed.boxShadow,
        },
        {
          transform: endTransform,
          borderRadius: "13px",
          boxShadow: "0 0 0 rgba(0,0,0,0)",
        },
      ],
      {
        duration: 720,
        easing: "cubic-bezier(.4,0,.2,1)",
        fill: "both",
      },
    );

    lightboxAnimationRef.current.onfinish = () => {
      restoreLightboxSource();
      setLightboxImage(null);
      lightboxAnimationRef.current = null;
      lightboxClosingRef.current = false;
    };
  };

  useEffect(() => {
    if (!lightboxImage) return;

    const stopScroll = (event: Event) => event.preventDefault();
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeLightbox();
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("wheel", stopScroll, { passive: false });
    window.addEventListener("touchmove", stopScroll, { passive: false });

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("wheel", stopScroll);
      window.removeEventListener("touchmove", stopScroll);
    };
  }, [lightboxImage]);

  useEffect(() => () => {
    lightboxAnimationRef.current?.cancel();
    restoreLightboxSource();
  }, []);

  const handleBlankreaperMove = (event: ReactPointerEvent<HTMLSpanElement>) => {
    const card = blankreaperCardRef.current;
    if (!card || window.matchMedia("(hover: none)").matches) return;

    const rect = card.getBoundingClientRect();
    const x = (event.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
    const y = (event.clientY - (rect.top + rect.height / 2)) / (rect.height / 2);
    const clampedX = Math.max(-1, Math.min(1, x));
    const clampedY = Math.max(-1, Math.min(1, y));

    card.style.setProperty("--card-rx", `${clampedY * -4.5}deg`);
    card.style.setProperty("--card-ry", `${clampedX * 5.5}deg`);
    card.style.setProperty("--card-tx", `${clampedX * 3.5}px`);
    card.style.setProperty("--card-ty", `${clampedY * 3.5}px`);
    card.style.setProperty("--card-shadow-y", `${8 - clampedY * 3}px`);
  };

  const resetBlankreaperCard = () => {
    const card = blankreaperCardRef.current;
    if (!card) return;
    card.style.setProperty("--card-rx", "0deg");
    card.style.setProperty("--card-ry", "0deg");
    card.style.setProperty("--card-tx", "0px");
    card.style.setProperty("--card-ty", "0px");
    card.style.setProperty("--card-shadow-y", "8px");
  };

  useEffect(() => {
    const move = (event: MouseEvent) => {
      setCursor({ x: event.clientX, y: event.clientY });
      setCursorVisible(true);
    };
    const leave = () => setCursorVisible(false);
    window.addEventListener("mousemove", move);
    document.documentElement.addEventListener("mouseleave", leave);
    return () => {
      window.removeEventListener("mousemove", move);
      document.documentElement.removeEventListener("mouseleave", leave);
    };
  }, []);

  useEffect(() => {
    const content = mainContentRef.current;
    if (!content) return;

    const updateScrollbar = () => {
      const track = scrollbarTrackRef.current;
      if (!track) return;

      const viewport = content.clientHeight;
      const total = content.scrollHeight;
      const trackHeight = track.clientHeight;
      if (!viewport || total <= viewport || !trackHeight) {
        setScrollThumb({ top: 0, height: 0 });
        return;
      }

      const height = Math.max(34, (viewport / total) * trackHeight);
      const maxTop = trackHeight - height;
      const top = (content.scrollTop / (total - viewport)) * maxTop;
      setScrollThumb({ top, height });
    };

    updateScrollbar();
    content.addEventListener("scroll", updateScrollbar, { passive: true });
    window.addEventListener("resize", updateScrollbar);
    return () => {
      content.removeEventListener("scroll", updateScrollbar);
      window.removeEventListener("resize", updateScrollbar);
    };
  }, []);

  useEffect(() => {
    if (!scrollDragging) return;

    const handlePointerMove = (event: PointerEvent) => {
      const content = mainContentRef.current;
      const track = scrollbarTrackRef.current;
      if (!content || !track || !scrollThumb.height) return;

      setCursor({ x: event.clientX, y: event.clientY });
      setCursorVisible(true);

      const maxTop = track.clientHeight - scrollThumb.height;
      if (maxTop <= 0) return;

      const delta = event.clientY - dragStateRef.current.startY;
      const thumbTop = Math.max(0, Math.min(maxTop, dragStateRef.current.startThumbTop + delta));
      const progress = thumbTop / maxTop;
      content.scrollTop = progress * (content.scrollHeight - content.clientHeight);
    };

    const stopDragging = () => setScrollDragging(false);

    window.addEventListener("pointermove", handlePointerMove);
    window.addEventListener("pointerup", stopDragging);
    window.addEventListener("pointercancel", stopDragging);
    document.body.style.userSelect = "none";

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerup", stopDragging);
      window.removeEventListener("pointercancel", stopDragging);
      document.body.style.userSelect = "";
    };
  }, [scrollDragging, scrollThumb.height, scrollThumb.top]);

  const handleScrollbarPointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    event.preventDefault();
    event.stopPropagation();

    const content = mainContentRef.current;
    const track = scrollbarTrackRef.current;
    if (!content || !track || !scrollThumb.height) return;

    const target = event.target as HTMLElement;
    if (target.dataset.scrollThumb !== "true") {
      const rect = track.getBoundingClientRect();
      const clickY = Math.max(0, Math.min(rect.height, event.clientY - rect.top));
      const maxTop = rect.height - scrollThumb.height;
      const top = Math.max(0, Math.min(maxTop, clickY - scrollThumb.height / 2));
      content.scrollTop = (top / maxTop) * (content.scrollHeight - content.clientHeight);
      setScrollThumb((current) => ({ ...current, top }));
    }

    dragStateRef.current = { startY: event.clientY, startThumbTop: scrollThumb.top };
    setCursor({ x: event.clientX, y: event.clientY });
    setCursorVisible(true);
    setScrollDragging(true);
  };

  return (
    <main className="site-shell">
      <div className={`splash ${splash ? "is-visible" : "is-hidden"}`} aria-hidden={!splash}><span>Blankreaper</span></div>

      <section className="hero" aria-label="Blankreaper portfolio home">
        <div className="main-content" ref={mainContentRef}>
          <header className="topline">
            <div className="identity">
              <p className="name">Nazmul Shihab</p>
              <p className="role typing-role" aria-label={roleText}>{typedRole}<span className="typing-caret" aria-hidden="true" /></p>
            </div>
            <span className="contact-button-shell">
              <span className="contact-border-glow" aria-hidden="true">
                <svg viewBox="0 0 100 40" preserveAspectRatio="none">
                  <defs>
                    <linearGradient id="contact-spectrum" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#2868ff" />
                      <stop offset="100%" stopColor="#9d42ff" />
                    </linearGradient>
                  </defs>
                  <rect x="1.5" y="1.5" width="97" height="37" rx="12" fill="none" stroke="url(#contact-spectrum)" strokeWidth="8" strokeLinecap="round" strokeDasharray="26 220" strokeDashoffset="0" />
                </svg>
              </span>
              <a className="contact-button magnetic-target" {...contactLink}>
                <span className="contact-label">CONTACT ME</span>
                <ArrowIcon />
              </a>
            </span>
          </header>

          <div className="hero-copy">
            <p className="intro">Also known as <span
              ref={blankreaperCardRef}
              className="blankreaper-card"
              onPointerMove={handleBlankreaperMove}
              onPointerLeave={resetBlankreaperCard}
              onPointerCancel={resetBlankreaperCard}
              role="img"
              aria-label="Blankreaper"
            >Blankreaper</span> <br className="intro-break-after-card" /> I design digital experiences that are user-focused, <br className="desktop-break" /> visually refined, and purposeful. </p>

            <div className="works-block">
              <div className="works-heading"><p className="eyebrow">Works</p><span>•</span></div>

              <div
                className={`work-filter ${projectFilter === "graphics" ? "is-graphics" : "is-uiux"}`}
                role="tablist"
                aria-label="Filter projects"
              >
                <span className="work-filter-slider" aria-hidden="true" />
                <button
                  className={`filter-tab ${projectFilter === "uiux" ? "active" : ""}`}
                  type="button"
                  role="tab"
                  aria-selected={projectFilter === "uiux"}
                  onClick={() => setProjectFilter("uiux")}
                >
                  UI/UX
                </button>
                <button
                  className={`filter-tab ${projectFilter === "graphics" ? "active" : ""}`}
                  type="button"
                  role="tab"
                  aria-selected={projectFilter === "graphics"}
                  onClick={() => setProjectFilter("graphics")}
                >
                  Graphics Design
                </button>
              </div>

              <div className="landing-projects">
                {projects[projectFilter].map((project) => (
                  <article className="landing-project" key={project.id}>
                    <div
                      className="landing-project-thumb"
                      style={
                        assets[project.id]?.cover
                          ? { position: "relative", overflow: "hidden" }
                          : undefined
                      }
                    >
                      {assets[project.id]?.cover ? (
                        <img
                          src={assets[project.id].cover!}
                          alt={`${project.name} project cover`}
                          style={fillCardImageStyle}
                        />
                      ) : (
                        <span>PROJECT {project.number}</span>
                      )}
                    </div>
                    <div className="landing-project-info">
                      <h3>{project.name}</h3>
                      <p>{project.category}</p>
                    </div>
                    <div className="landing-project-previews" aria-label={`${project.name} preview images`}>
                      {assets[project.id] ? (
                        assets[project.id].previews.map((src, index) => src ? (
                          <button
                            className="landing-preview landing-preview-button"
                            key={src}
                            type="button"
                            style={{ position: "relative", overflow: "hidden" }}
                            onClick={(event) => openLightbox(event, src, `${project.name} preview ${index + 1}`)}
                            aria-label={`Open ${project.name} preview ${index + 1}`}
                          >
                            <img
                              src={src}
                              alt={`${project.name} preview ${index + 1}`}
                              style={fillCardImageStyle}
                            />
                          </button>
                        ) : <span className="landing-preview" key={index}>0{index + 1}</span>)
                      ) : (
                        <>
                          <span className="landing-preview">01</span>
                          <span className="landing-preview">02</span>
                          <span className="landing-preview">03</span>
                        </>
                      )}
                    </div>
                    <div className="landing-project-actions">
                      <Link
                        className="small-button"
                        href={`/case-study/${projectFilter}/${project.id}`}
                        onClick={() => {
                          window.sessionStorage.setItem(RETURN_PROJECT_FILTER_KEY, projectFilter);
                        }}
                      >
                        CASE STUDY
                      </Link>
                      {projectFilter === "uiux" && (
                        <a className="small-button small-button-arrow" href={"demo" in project ? project.demo : "#"} target="_blank" rel="noopener noreferrer">LIVE DEMO <span className="button-arrow">↗</span></a>
                      )}
                    </div>
                  </article>
                ))}
              </div>

            </div>
          </div>
        </div>

        {lightboxImage && (
          <div
            className={`image-lightbox ${lightboxOpen ? "is-open" : ""}`}
            role="dialog"
            aria-modal="true"
            aria-label="Expanded project image"
            onClick={closeLightbox}
          >
            <button
              className="image-lightbox-close"
              type="button"
              aria-label="Close image preview"
              onClick={(event) => {
                event.stopPropagation();
                closeLightbox();
              }}
              autoFocus
            >
              <span className="image-lightbox-close-icon" aria-hidden="true" />
            </button>

            <div
              ref={lightboxStageRef}
              className="image-lightbox-stage"
              onClick={(event) => event.stopPropagation()}
              style={{
                left: lightboxImage.target.left,
                top: lightboxImage.target.top,
                width: lightboxImage.target.width,
                height: lightboxImage.target.height,
              }}
            >
              <img src={lightboxImage.src} alt={lightboxImage.alt} draggable={false} />
            </div>
          </div>
        )}

        <div
          ref={scrollbarTrackRef}
          className={`custom-scrollbar ${scrollThumb.height ? "is-visible" : ""} ${scrollDragging ? "is-dragging" : ""}`}
          onPointerDown={handleScrollbarPointerDown}
          aria-hidden="true"
        >
          <div
            className="custom-scrollbar-thumb"
            data-scroll-thumb="true"
            style={{ height: scrollThumb.height, transform: `translateY(${scrollThumb.top}px)` }}
          />
        </div>

        <nav className="side-nav" aria-label="Portfolio navigation">
          <Link className="nav-item active" href="/" aria-label="Home" title="Home"><HomeIcon /></Link>
          <a className="nav-item" href="/Nazmul-Shihab-Shishir-CV.pdf" target="_blank" rel="noopener noreferrer" aria-label="CV (opens in a new tab)" title="CV"><CVIcon /></a>
          <a className="nav-item" href="https://github.com/Blankreaper" target="_blank" rel="noreferrer" aria-label="GitHub" title="GitHub"><GithubIcon /></a>
          <a className="nav-item" href="https://www.linkedin.com/in/blankreaper" target="_blank" rel="noreferrer" aria-label="LinkedIn" title="LinkedIn"><LinkedInIcon /></a>
          <a className="nav-item" href="https://www.behance.net/blankreaper" target="_blank" rel="noreferrer" aria-label="Behance" title="Behance"><BehanceIcon /></a>
          <a className="nav-item" href="https://dribbble.com/blankreaper" target="_blank" rel="noreferrer" aria-label="Dribbble" title="Dribbble"><DribbbleIcon /></a>
          <span className="nav-divider" />
          <button className="nav-item theme-button" type="button" aria-label="Toggle theme" title={theme === "light" ? "Dark mode" : "Light mode"} onClick={() => setTheme(v => v === "light" ? "dark" : "light")}><ThemeIcon /></button>
        </nav>

        <div className={`cursor ${cursorVisible ? "visible" : ""} ${preview ? "previewing" : ""} ${lightboxImage ? "lightbox-active" : ""}`} style={{ left: cursor.x, top: cursor.y }}>
          {preview ? <span>{preview}</span> : <span className="cursor-dot" />}
        </div>
      </section>
    </main>
  );
}

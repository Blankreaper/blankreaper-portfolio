// Icon paths use a 24 × 24 grid. Project hints describe the work, while
// nested buttons and links explain what will happen on click.
export const glyphs = {
  watch: "M8 6l1-4h6l1 4M8 18l1 4h6l1-4M6 9q0-3 3-3h6q3 0 3 3v6q0 3-3 3H9q-3 0-3-3zM12 9v3l2 1",
  chat: "M4 17V7a3 3 0 0 1 3-3h10a3 3 0 0 1 3 3v8a3 3 0 0 1-3 3H9l-5 3zM8 9h8M8 13h5",
  shoe: "M3 9l4 1 3-5 4 6 6 3q2 1 1 5H3zM3 16h18M12 9l-2 2m5 1-2 2",
  ball: "M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M3 12h18M12 3v18M6 6q6 6 0 12M18 6q-6 6 0 12",
  plane: "M3 9l7-1 7-5q4-2 3 2l-5 7 1 7-2 2-4-7-5 3-2-1 3-5z",
  house: "M2 11l10-8 10 8M5 9v12h5v-7h4v7h5V9",
  zoom: "M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0M15 15l6 6M7 10h6m-3-3v6",
  mail: "M3 5h18v14H3zM3 6l9 7 9-7",
  external: "M6 18 18 6M6 6h12v12",
  arrow: "M3 12h17m-7-7 7 7-7 7",
  close: "M5 5l14 14M19 5 5 19",
  up: "M12 21V4m-7 7 7-7 7 7",
  page: "M5 2h9l5 5v15H5zM14 2v6h5M9 12h6m-6 4h4",
  sparkle: "M10 4Q9 12 2 13q7 1 8 9 1-8 8-9-7-1-8-9M19 2v6m-3-3h6",
  theme: "M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M12 3v18",
};

export type Hint = { text: string; icon: keyof typeof glyphs };

const projects: Record<string, Hint> = {
  "project-01": { text: "Smartwatch project", icon: "watch" },
  "project-02": { text: "Social media app", icon: "chat" },
  "project-03": { text: "Footwear store", icon: "shoe" },
  kicscore: { text: "Sports branding", icon: "ball" },
  "fastgo-travel": { text: "Travel campaign", icon: "plane" },
  landguru: { text: "Real estate visuals", icon: "house" },
};

export const secret = { text: "Wait for it…", icon: "sparkle" } as const;

export function hintTarget(target: Element) {
  return target.closest<HTMLElement>(
    "[data-cursor], [data-project], a, button, .image-lightbox, .image-lightbox-stage"
  );
}

export function hintFor(el: HTMLElement): Hint | null {
  if (el.matches(":disabled, .image-lightbox-stage")) return null;
  const label = el.getAttribute("aria-label") || "";
  const href = el.getAttribute("href") || "";

  if (el.dataset.project) return projects[el.dataset.project] ?? null;
  if (el.dataset.cursor === "alias") return secret;
  if (el.matches(".theme-button")) return { text: label, icon: "theme" };
  if (el.matches(".nav-item")) {
    if (href === "/") return { text: "Home", icon: "house" };
    if (href.endsWith(".pdf")) return { text: "View CV · PDF", icon: "page" };
    return { text: label, icon: "external" };
  }
  if (el.matches(".contact-button")) return { text: "Email me", icon: "mail" };
  if (el.matches(".landing-preview-button")) return { text: el.dataset.cursor || "Enlarge preview", icon: "zoom" };
  if (el.matches(".image-lightbox, .image-lightbox-close")) return { text: "Close preview", icon: "close" };
  if (el.matches(".case-top-button")) return { text: "Back to top", icon: "up" };
  if (el.matches(".case-section-dot")) {
    const section = label.replace(/^Jump to /, "").toLowerCase();
    return { text: section.charAt(0).toUpperCase() + section.slice(1), icon: "arrow" };
  }
  if (el.dataset.cursor) return { text: el.dataset.cursor, icon: "arrow" };
  if (href === "/") return { text: "Back to works", icon: "house" };
  if (href.startsWith("/case-study/")) return { text: "Read case study", icon: "page" };
  if (href.startsWith("https://www.figma.com/")) return { text: "Figma prototype", icon: "external" };
  if (href.startsWith("https://xd.adobe.com/")) return { text: "Adobe XD prototype", icon: "external" };
  if (href.endsWith(".webp")) return { text: "View full size", icon: "zoom" };
  if (href.endsWith(".gif")) return { text: "View animation", icon: "external" };
  if (href.startsWith("#") && el.textContent?.trim()) return { text: el.textContent.trim(), icon: "arrow" };
  return null;
}

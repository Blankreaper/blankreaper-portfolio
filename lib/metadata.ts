import type { Metadata } from "next";

export const siteUrl = "https://blankreaper.vercel.app/";
export const title = "Blankreaper — Portfolio";

export const descriptions = {
  "/": "Nazmul Shihab Shishir, also known as Blankreaper, is a UI/UX Designer and Graphics Designer in Bangladesh. Explore his app designs and branding work.",
  "/uiux": "Explore Blankreaper’s user interface design and user experience design for a smartwatch, a social platform and a footwear store, with interactive prototypes.",
  "/graphics": "Explore visual identity, branding and promotional graphics by Nazmul Shihab Shishir for KICSCORE, FastGo Travel and LandGuru.",
  "/case-study/uiux/project-01": "Transcend is Blankreaper’s smartwatch UI/UX concept. Explore the wireframes, activity tracking, personal progression and interactive prototyping in Figma.",
  "/case-study/uiux/project-02": "Discover kirk, a social media app concept by Blankreaper. Explore its content-first interface, alternative mobile navigation and Adobe XD prototype.",
  "/case-study/uiux/project-03": "Explore tootsy, Blankreaper’s footwear shopping app concept. Compare light and dark interfaces, browse product screens and try the Adobe XD prototype.",
  "/case-study/graphics/kicscore": "See how Blankreaper reworked KICSCORE’s sports visual identity with a new logo, green and black palette, branded mockups and gaming-inspired thumbnails.",
  "/case-study/graphics/fastgo-travel": "Explore Blankreaper’s promotional designs for FastGo Travel, combining travel interface mockups, expressive typography and layered blue gradients.",
  "/case-study/graphics/landguru": "See Blankreaper’s marketing visuals for LandGuru, featuring real estate listings, dashboard views and secure payment screens in a blue and cyan palette.",
};

const pageTitles = {
  "/": "Blankreaper — UI/UX & Graphics Designer",
  "/uiux": "UI/UX Design — Blankreaper",
  "/graphics": "Graphics Design — Blankreaper",
  "/case-study/uiux/project-01": "Transcend — Smartwatch UI/UX Design | Blankreaper",
  "/case-study/uiux/project-02": "kirk — Social Media App UI/UX Design | Blankreaper",
  "/case-study/uiux/project-03": "tootsy — Footwear E-Commerce UI/UX Design | Blankreaper",
  "/case-study/graphics/kicscore": "KICSCORE — Visual Identity & Branding | Blankreaper",
  "/case-study/graphics/fastgo-travel": "FastGo Travel — Promotional Design | Blankreaper",
  "/case-study/graphics/landguru": "LandGuru — Marketing Visuals | Blankreaper",
} satisfies Record<keyof typeof descriptions, string>;

// Nested routes replace the root social metadata, including its file-based images.
const preview = {
  width: 1200,
  height: 630,
  type: "image/png",
  alt: "Blankreaper — I think in systems. I create in pixels. UI/UX Design and Graphics Design.",
};

export function pageMetadata(path: keyof typeof descriptions): Metadata {
  const title = pageTitles[path];
  const description = descriptions[path];
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website", siteName: "Blankreaper", title, description, url: path,
      images: [{ ...preview, url: "/opengraph-image.png" }],
    },
    twitter: {
      card: "summary_large_image", title, description,
      images: [{ ...preview, url: "/twitter-image.png" }],
    },
  };
}

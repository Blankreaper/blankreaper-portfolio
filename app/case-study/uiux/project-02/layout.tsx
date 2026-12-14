import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Blankreaper — Portfolio",
  description: "A conceptual social media UI/UX experience exploring individuality, content-first visuals and alternative mobile navigation.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

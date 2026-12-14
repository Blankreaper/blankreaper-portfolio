import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Blankreaper — Portfolio",
  description: "A conceptual smartwatch UI/UX experience inspired by fictional leveling systems, combining progression, environment and physiological information.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

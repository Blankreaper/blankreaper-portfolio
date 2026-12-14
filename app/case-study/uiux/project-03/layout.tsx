import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Blankreaper — Portfolio",
  description: "A conceptual mobile footwear shopping experience exploring product-first discovery and consistent light and dark interfaces.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

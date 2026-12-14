import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Blankreaper — Portfolio",
  description: "Blankreaper — UI/UX & Graphics Designer portfolio."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(() => { try { const t = localStorage.getItem("blankreaper-theme"); if (t === "light" || t === "dark") document.documentElement.dataset.theme = t; } catch (_) {} })();`,
          }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}

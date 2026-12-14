"use client";

import Link from "next/link";
import { useEffect, useState, type ReactNode } from "react";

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

export default function SideNav() {
  const [theme, setTheme] = useState<"light" | "dark">("dark");

  useEffect(() => {
    const saved = window.localStorage.getItem("blankreaper-theme");
    if (saved === "light" || saved === "dark") setTheme(saved);
  }, []);

  const toggleTheme = () => {
    setTheme((current) => {
      const next = current === "light" ? "dark" : "light";
      document.documentElement.dataset.theme = next;
      window.localStorage.setItem("blankreaper-theme", next);
      return next;
    });
  };

  return (
    <nav className="side-nav" aria-label="Portfolio navigation">
      <Link className="nav-item" href="/" aria-label="Home" title="Home"><HomeIcon /></Link>
      <a className="nav-item" href="/Nazmul-Shihab-Shishir-CV.pdf" target="_blank" rel="noopener noreferrer" aria-label="CV (opens in a new tab)" title="CV"><CVIcon /></a>
      <a className="nav-item" href="https://github.com/Blankreaper" target="_blank" rel="noreferrer" aria-label="GitHub" title="GitHub"><GithubIcon /></a>
      <a className="nav-item" href="https://www.linkedin.com/in/blankreaper" target="_blank" rel="noreferrer" aria-label="LinkedIn" title="LinkedIn"><LinkedInIcon /></a>
      <a className="nav-item" href="https://www.behance.net/blankreaper" target="_blank" rel="noreferrer" aria-label="Behance" title="Behance"><BehanceIcon /></a>
      <a className="nav-item" href="https://dribbble.com/blankreaper" target="_blank" rel="noreferrer" aria-label="Dribbble" title="Dribbble"><DribbbleIcon /></a>
      <span className="nav-divider" />
      <button className="nav-item theme-button" type="button" aria-label="Toggle theme" title={theme === "light" ? "Dark mode" : "Light mode"} onClick={toggleTheme}><ThemeIcon /></button>
    </nav>
  );
}

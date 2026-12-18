import Link from "next/link";
import ThemeSync from "../../../theme-sync";
import Cursor from "../../../cursor";
import SideNav from "../../../side-nav";

export default function CaseStudyNotFound() {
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

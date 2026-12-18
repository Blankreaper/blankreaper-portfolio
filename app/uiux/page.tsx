import { pageMetadata } from "../../lib/metadata";
import { uiuxAssets } from "../../lib/project-assets";
import Link from "next/link";
import ThemeSync from "../theme-sync";
import Cursor from "../cursor";
import SideNav from "../side-nav";

export const metadata = pageMetadata("/uiux");

const projects = [
  {
    id: "project-01",
    number: "PROJECT 01",
    name: "Transcend",
    category: "Real-Life Leveling System UI/UX Design",
    demo: "https://www.figma.com/proto/3uozYgurZF2U6K9MI3mnCQ/Transcend-%C2%A9-Blankreaper",
  },
  {
    id: "project-02",
    number: "PROJECT 02",
    name: "kirk",
    category: "Social Media App UI/UX Design",
    demo: "https://xd.adobe.com/view/21fbd46a-beae-45d2-a8da-5ee2963e8e6f-74a8/",
  },
  {
    id: "project-03",
    number: "PROJECT 03",
    name: "tootsy",
    category: "Footwear E-Commerce UI/UX Design",
    demo: "https://xd.adobe.com/view/d8e27aef-5673-4e96-a113-436c2de65952-8db1/",
  },
];

const fillImageStyle = {
  position: "absolute" as const,
  inset: 0,
  width: "100%",
  height: "100%",
  objectFit: "cover" as const,
  display: "block",
};

export default function UIUXPage() {
  const assets = uiuxAssets();
  return (
    <main className="portfolio-page">
      <ThemeSync />
      <Cursor />
      <SideNav />

      <Link className="return-button" href="/">← RETURN</Link>

      <header className="page-heading">
        <p className="eyebrow">Works / 01</p>
        <h1>UI / UX</h1>
      </header>

      <section className="project-list project-list-rich" aria-label="UI/UX projects">
        {projects.map((project, projectIndex) => (
          <article className="project-row project-row-rich" data-project={project.id} key={project.id}>
            <div
              className="project-thumb project-thumb-main"
              style={
                assets[project.id]?.cover
                  ? { position: "relative", overflow: "hidden" }
                  : undefined
              }
            >
              {assets[project.id]?.cover ? (
                <img
                  width={3840}
                  height={2160}
                  decoding="async"
                  loading={projectIndex === 0 ? "eager" : "lazy"}
                  fetchPriority={projectIndex === 0 ? "high" : "auto"}
                  src={assets[project.id].cover!}
                  alt={`${project.name} project cover`}
                  style={fillImageStyle}
                />
              ) : (
                <span>{project.number}</span>
              )}
            </div>

            <div className="project-info">
              <h2>{project.name}</h2>
              <p>{project.category}</p>
            </div>

            <div
              className="project-previews"
              aria-label={`${project.name} preview images`}
            >
              {assets[project.id] ? (
                assets[project.id].previews.map((src, index) => src ? (
                  <div
                    className="project-preview"
                    key={src}
                    style={{ position: "relative", overflow: "hidden" }}
                  >
                    <img
                      width={3840}
                      height={2160}
                      decoding="async"
                      loading="lazy"
                      src={src}
                      alt={`${project.name} preview ${index + 1}`}
                      style={fillImageStyle}
                    />
                  </div>
                ) : <div className="project-preview" key={index}>0{index + 1}</div>)
              ) : (
                <>
                  <div className="project-preview">01</div>
                  <div className="project-preview">02</div>
                  <div className="project-preview">03</div>
                </>
              )}
            </div>

            <div className="project-actions">
              <Link className="small-button" href={`/case-study/uiux/${project.id}`}>
                CASE STUDY
              </Link>
              <a className="small-button small-button-arrow" href={project.demo} target="_blank" rel="noopener noreferrer">
                LIVE DEMO <span className="button-arrow">↗</span>
              </a>
            </div>
          </article>
        ))}
      </section>

      <div className="enjoy-note">ENJOY&nbsp; 2x</div>
    </main>
  );
}

"use client";

import Image from "next/image";
import { useState } from "react";
import styles from "./tootsy-case-study.module.css";

const base = "/case-studies/tootsy";
const prototype = "https://xd.adobe.com/view/d8e27aef-5673-4e96-a113-436c2de65952-8db1/";
const products = [
  { id: "cruise", asset: "cruise", height: 439, name: "All Star Cruise Black" },
  { id: "weapon-cx", asset: "weapon", height: 381, name: "All Star Weapon CX University Red" },
  { id: "cx-platform", asset: "platform", height: 471, name: "All Star CX Platform Black" },
  { id: "black-monochrome", asset: "monochrome", height: 432, name: "All Star Canvas Black Monochrome" },
] as const;
const icons = [
  ["menu", "Menu", 96],
  ["heart", "Favorite", 111],
  ["home", "Home", 128],
  ["settings", "Settings", 122],
  ["support", "Support", 121],
  ["sun", "Light", 128],
  ["moon", "Dark", 128],
] as const;
const comparisons = [
  { id: "cruise", label: "Cruise" },
  { id: "weapon-cx", label: "Weapon CX" },
  { id: "cx-platform", label: "CX Platform" },
  { id: "black-monochrome", label: "Black Monochrome" },
  { id: "menu", label: "Navigation menu" },
] as const;
type Comparison = (typeof comparisons)[number]["id"];
type Mode = "light" | "dark";

function Screen({ file, caption, alt, className = "" }: { file: string; caption: string; alt: string; className?: string }) {
  return <figure className={`${styles.screen} ${className}`}>
    <a href={`${base}/${file}.webp`} target="_blank" rel="noopener noreferrer" aria-label={`Open ${caption} at full size`}>
      <Image src={`${base}/${file}.webp`} width={860} height={1861} alt={alt} sizes="(max-width: 600px) 42vw, 300px" unoptimized />
    </a><figcaption>{caption}</figcaption>
  </figure>;
}
function Showcase({ file, alt, first = false }: { file: string; alt: string; first?: boolean }) {
  return <figure className={styles.showcase}><Image src={`${base}/${file}.webp`} width={1920} height={1080} alt={alt} priority={first} sizes="(max-width: 1200px) 100vw, 1200px" unoptimized /></figure>;
}
function PrototypeLink() {
  return <a className={styles.prototype} href={prototype} target="_blank" rel="noopener noreferrer">Explore prototype <span aria-hidden="true">↗</span></a>;
}
function ThemeComparison() {
  const [mode, setMode] = useState<Mode>("light");
  const [selected, setSelected] = useState<Comparison>("cruise");
  const label = comparisons.find(item => item.id === selected)?.label ?? "Cruise";
  return <section id="tootsy-themes" className={`${styles.comparison} ${mode === "dark" ? styles.dark : styles.light}`} aria-labelledby="tootsy-theme-heading">
    <div className={styles.themeHeading}>
      <div><p className={styles.eyebrow}>THE DUAL-THEME EXPERIENCE</p><h2 id="tootsy-theme-heading">Same fit.<br /><span>Different mood.</span></h2></div>
      <div className={styles.switch} role="group" aria-label="Compare interface themes">
        {(["light", "dark"] as const).map(value => <button key={value} type="button" data-cursor={`Preview ${value} mode`} aria-pressed={mode === value} onClick={() => setMode(value)}>{value === "light" ? "☀ Light" : "☾ Dark"}</button>)}
      </div>
    </div>
    <p>Light and dark interfaces preserve the same layout, information hierarchy and shopping controls while adapting to individual visual preferences.</p>
    <div className={styles.themeScreens}>
      <Screen file={`home-${mode}`} caption={`Home · ${mode}`} alt={`Original ${mode} mode home screen with trending offers and footwear cards`} />
      <Screen file={`${selected}-${mode}`} caption={`${label} · ${mode}`} alt={`Original ${mode} mode ${label} interface`} />
    </div>
    <div className={styles.compareControls}>
      <label htmlFor="tootsy-compare-screen">Compare another screen</label>
      <select id="tootsy-compare-screen" value={selected} onChange={event => setSelected(event.target.value as Comparison)}>{comparisons.map(item => <option key={item.id} value={item.id}>{item.label}</option>)}</select>
    </div>
    <p className={styles.hint} aria-live="polite">Showing {mode} mode · Home and {label}. Six matched screen pairs are available.</p>
  </section>;
}

export default function TootsyCaseStudy() {
  return <article className={styles.page} aria-labelledby="tootsy-title">
    <Showcase file="cover" alt="tootsy cover with a diagonal montage of light and dark mobile interfaces" first />
    <section id="tootsy-overview" className={styles.chapter}>
      <div className={styles.intro}>
        <div><p className={styles.eyebrow}>SELECTED WORK / PRODUCT DESIGN</p><h1 data-project="project-03" id="tootsy-title">tootsy<span>.</span></h1><p className={styles.subtitle}>Footwear E-Commerce · UI/UX Design</p><p className={styles.lead}>tootsy is a conceptual mobile shopping experience built around footwear discovery, product-focused visuals and personalized browsing through light and dark interfaces.</p></div>
        <div className={styles.introMeta}><dl><div><dt>Role</dt><dd>UI/UX Designer</dd></div><div><dt>Scope</dt><dd>Mobile UI/UX</dd></div><div><dt>Tools</dt><dd>Adobe XD · Photoshop</dd></div><div><dt>Status</dt><dd>Concept &amp; prototype</dd></div></dl><PrototypeLink /></div>
      </div>
      <div className={styles.manifesto}>
        <div><p className={styles.eyebrow}>DESIGN PHILOSOPHY</p><h2>Good shoes.<br />Less noise.</h2><p>A restrained interface gives footwear imagery, product information and essential shopping actions visual priority.</p></div>
        <Image src={`${base}/shoe-weapon.webp`} width={640} height={381} alt="Original red and black Converse Weapon CX footwear asset" sizes="(max-width: 600px) 75vw, 420px" unoptimized />
      </div>
    </section>
    <Showcase file="discovery" alt="Fresh Kicks. Better Picks. Promotional artwork for the tootsy shopping feed" />
    <section id="tootsy-discovery" className={styles.chapter}>
      <p className={styles.eyebrow}>DISCOVERY</p><h2>Discover your next pair.</h2><p className={styles.sectionLead}>Trending offers introduce featured footwear, while a two-column product grid supports visual browsing and quick price comparison.</p>
      <div className={styles.annotated}>
        <div className={`${styles.annotation} ${styles.annotLeft}`}><div><strong>Trending</strong><span>Featured offers</span></div><div><strong>Product cards</strong><span>Two-column browsing</span></div></div>
        <Screen file="home-light" caption="Home · light mode" alt="Original home interface with trending offer carousel, two-column footwear grid and green prices" />
        <div className={`${styles.annotation} ${styles.annotRight}`}><div><strong>Carousel</strong><span>Browse promotions</span></div><div><strong>Pricing</strong><span>Consistent accent</span></div></div>
      </div>
    </section>
    <section id="tootsy-products" className={`${styles.chapter} ${styles.catalogue}`}>
      <p className={styles.eyebrow}>PRODUCT EXPERIENCE</p><h2>Every detail matters.</h2><p className={styles.sectionLead}>Product imagery remains the focal point, supported by size selection, pricing, favorites and a prominent purchase action. Detailed specifications sit below the primary product information.</p>
      <div className={styles.shoeGrid}>{products.map(item => <figure key={item.id} className={styles.shoe}><a href={`${base}/${item.id}-light.webp`} target="_blank" rel="noopener noreferrer" aria-label={`View ${item.name} product screen`}><Image src={`${base}/shoe-${item.asset}.webp`} width={640} height={item.height} alt={item.name} sizes="(max-width: 600px) 40vw, 250px" unoptimized /><span aria-hidden="true">↗</span></a><figcaption>{item.name}</figcaption></figure>)}</div>
      <div className={styles.detailLayout}><Screen file="cruise-light" caption="Product details · Cruise" alt="Cruise product screen showing shoe imagery, UK size options, price, Buy Now and specifications" /><div><p className={styles.eyebrow}>INFORMATION HIERARCHY</p><ol className={styles.hierarchy}><li>Product imagery</li><li>Size selection</li><li>Price &amp; Buy Now</li><li>Specifications</li></ol></div></div>
    </section>
    <Showcase file="detail" alt="Promotional composition showing the Cruise product detail interface on a phone" />
    <ThemeComparison />
    <section id="tootsy-identity" className={styles.chapter}>
      <p className={styles.eyebrow}>VISUAL LANGUAGE</p><h2>The essentials.</h2><p className={styles.sectionLead}>Monochromatic surfaces, minimal typography and functional color accents establish a consistent product-first experience.</p>
      <div className={styles.identityGrid}>
        <div><h3>Typography</h3><div className={styles.typeGrid}>{[["brand","KolquatFunkyBitm","Brand wordmark"],["interface","Calibri Light","Interface typography"]].map(([file,name,caption]) => <figure key={file}><Image src={`${base}/type-${file}.webp`} width={800} height={180} alt={`${name} specimen`} unoptimized /><figcaption><strong>{name}</strong><span>{caption}</span></figcaption></figure>)}</div></div>
        <div><h3>Color direction</h3><div className={styles.swatches}>{[["#FFFFFF","Light"],["#202122","Dark"],["#000000","Controls"],["#8ADA43","Price accent"]].map(([color,name]) => <figure key={color}><div style={{background:color}} /><figcaption>{name}</figcaption></figure>)}</div><p className={styles.hint}>Representative palette from the interface exports.</p></div>
      </div>
      <div className={styles.icons}><h3>Iconography</h3><div>{icons.map(([file, label, height]) => <figure key={file}><Image src={`${base}/icon-${file}.webp`} width={128} height={height} alt="" unoptimized /><figcaption>{label}</figcaption></figure>)}</div></div>
      <div className={styles.access}><h3>Access &amp; navigation</h3><p>Minimal authentication screens and a contextual navigation menu maintain a consistent interaction language throughout the experience.</p><div className={styles.accessGrid}>{[["splash","Splash"],["welcome","Welcome"],["signup","Sign up"],["login","Login"]].map(([file,label]) => <Screen key={file} file={file} caption={label} alt={`Original tootsy ${label.toLowerCase()} screen`} />)}</div></div>
    </section>
    <section id="tootsy-summary" className={`${styles.chapter} ${styles.summary}`}>
      <div><p className={styles.eyebrow}>PROJECT SUMMARY</p><h2>Designed to fit your style.</h2><p>tootsy explores how a familiar shopping experience can be simplified through product-focused layouts, restrained visuals and consistent dual-theme interfaces.</p><p className={styles.hint}>Future considerations: checkout flows, accessibility and usability validation.</p><PrototypeLink /></div>
      <figure className={styles.qr}><Image src={`${base}/prototype-qr.png`} width={450} height={450} alt="QR code linking to the tootsy Adobe XD prototype" unoptimized /><figcaption>Scan to explore</figcaption></figure>
    </section>
    <Showcase file="closing" alt="Your Way — closing campaign showing light and dark interfaces and the prototype QR code" />
  </article>;
}

import Image from "next/image";
import styles from "./kirk-case-study.module.css";

const base = "/case-studies/kirk";
const prototype = "https://xd.adobe.com/view/21fbd46a-beae-45d2-a8da-5ee2963e8e6f-74a8/";

function Screen({ file, alt, caption }: { file: string; alt: string; caption: string }) {
  return <figure className={styles.screen}>
    <a href={`${base}/${file}.webp`} target="_blank" rel="noopener noreferrer" aria-label={`Open ${caption} screen at full size`}>
      <Image src={`${base}/${file}.webp`} width={860} height={file === "home" ? 2152 : 1864} alt={alt} sizes="(max-width: 600px) 42vw, 300px" unoptimized />
    </a>
    <figcaption>{caption}</figcaption>
  </figure>;
}
function Showcase({ file, alt, first = false }: { file: string; alt: string; first?: boolean }) {
  return <figure className={styles.showcase}><Image src={`${base}/${file}.webp`} width={1920} height={1080} alt={alt} priority={first} sizes="(max-width: 1200px) 100vw, 1200px" unoptimized /></figure>;
}
function PrototypeLink() {
  return <a className={styles.prototype} href={prototype} target="_blank" rel="noopener noreferrer">Explore prototype <span aria-hidden="true">↗</span></a>;
}
function Glyph({ file, alt }: { file: string; alt: string }) {
  return <Image className={styles.glyph} src={`${base}/icon-${file}.webp`} width={128} height={128} alt={alt} unoptimized />;
}

export default function KirkCaseStudy() {
  return <article className={styles.page} aria-labelledby="kirk-title">
    <Showcase file="cover" alt="kirk project cover with a mosaic of mobile screens and the original wordmark" first />
    <section id="kirk-overview" className={styles.chapter}>
      <p className={styles.kicker}>01 / PROJECT OVERVIEW</p>
      <h1 data-project="project-02" id="kirk-title">kirk</h1>
      <p className={styles.subtitle}>Social Media Platform · UI/UX Design</p>
      <p className={styles.lead}>kirk is a conceptual social media platform built around simplicity, individuality and self-expression. It explores an alternative social experience through unconventional navigation, restrained visuals and familiar social interactions.</p>
      <dl className={styles.metadata}>
        <div><dt>Role</dt><dd>UI/UX Designer</dd></div>
        <div><dt>Scope</dt><dd>Mobile UI/UX · Visual Identity</dd></div>
        <div><dt>Tools</dt><dd>Adobe XD · Photoshop</dd></div>
        <div><dt>Status</dt><dd>Concept &amp; prototype</dd></div>
      </dl>
      <PrototypeLink />
      <div className={styles.concept}>
        <p className={styles.kicker}>THE CONCEPT</p>
        <h2>Embrace your oddities.<br />Share your unique vibe!</h2>
        <p>A neutral interface gives personal content room to express its own character.</p>
        <div className={styles.pillars}>
          <div><span>01</span><h3>Express</h3></div><div><span>02</span><h3>Discover</h3></div><div><span>03</span><h3>Connect</h3></div>
        </div>
      </div>
    </section>
    <Showcase file="share" alt="Share What Moves You — promotional composition featuring the home feed" />
    <section id="kirk-navigation" className={styles.chapter}>
      <p className={styles.kicker}>02 / INTERACTION DESIGN</p>
      <h2>Navigation &amp; Access</h2>
      <p>A collapsible vertical menu reinterprets conventional mobile navigation, connecting the platform’s core destinations. Vertically arranged authentication controls establish this interaction language from the beginning.</p>
      <div className={styles.flow} aria-label="Simplified navigation structure: splash, welcome, sign up or login, home, and menu destinations">
        <div className={styles.flowEntry}><span>Splash</span><b aria-hidden="true">→</b><span>Welcome</span><b aria-hidden="true">→</b><span>Sign up / Login</span></div>
        <div className={styles.flowArrow} aria-hidden="true">↓</div><div className={styles.flowHub}>Home / Feed</div>
        <div className={styles.flowArrow} aria-hidden="true">↓</div><div className={styles.flowHub}>Navigation menu</div>
        <div className={styles.flowArrow} aria-hidden="true">↓</div><div className={styles.destinations}>{["Friends", "Videos", "Notifications", "Inbox", "Profile"].map(s => <span key={s}>{s}</span>)}</div>
        <p className={styles.note}>Simplified navigation architecture reconstructed from the Adobe XD prototype.</p>
      </div>
      <div className={styles.screenGrid4}>
        <Screen file="splash" alt="kirk wordmark splash screen" caption="Splash" />
        <Screen file="welcome" alt="Welcome screen with vertical Sign up and Login controls" caption="Welcome" />
        <Screen file="signup" alt="Sign up form with selected vertical tab" caption="Sign up" />
        <Screen file="login" alt="Login form with selected vertical tab" caption="Login" />
      </div>
    </section>
    <section id="kirk-content" className={`${styles.chapter} ${styles.connected}`}>
      <p className={styles.kicker}>03 / CONTENT EXPERIENCE</p>
      <div className={styles.feature}>
        <Screen file="home" alt="Home feed with neutral post cards, colorful content and collapsed side menu" caption="Home feed" />
        <div className={styles.copy}><span className={styles.number} aria-hidden="true">01_</span><h2>Content First</h2><p>A monochromatic interface places photographs, videos and personal expression at the center of the experience.</p></div>
      </div>
      <div className={`${styles.feature} ${styles.reverse}`}>
        <Screen file="videos" alt="Videos page showing video posts, short-form content and expanded side navigation" caption="Videos · expanded navigation" />
        <div className={styles.copy}><span className={styles.number} aria-hidden="true">_02</span><h2>Discover More</h2><p>A dedicated video section combines video posts and browsable short-form content while retaining a consistent visual language.</p></div>
      </div>
    </section>
    <Showcase file="connect" alt="Meet Your Kind, Speak Your Mind — friends and messaging promotional artwork" />
    <section id="kirk-social" className={styles.chapter}>
      <p className={styles.kicker}>04 / SOCIAL CONNECTIONS</p>
      <div className={styles.feature}>
        <div className={styles.screenGrid2}><Screen file="friends" alt="Two-column friend discovery cards with add controls" caption="Friends" /><Screen file="inbox" alt="Inbox with recent conversations and online indicators" caption="Inbox" /></div>
        <div className={styles.copy}><span className={styles.number} aria-hidden="true">03_</span><h2>Find Your People</h2><p>Card-based friend discovery presents individual profiles with direct connection controls.</p></div>
      </div>
      <div className={`${styles.feature} ${styles.reverse}`}>
        <div className={styles.screenGrid2}><Screen file="conversation" alt="Conversation with a collapsed attachment menu" caption="Default composer" /><Screen file="expanded" alt="Same conversation with expanded vertical attachment menu" caption="Expanded tools" /></div>
        <div className={styles.copy}><span className={styles.number} aria-hidden="true">_04</span><h2>Speak Your Mind</h2><p>Expandable tools for media, voice messages, GIFs and polls keep the default message composer compact.</p><div className={styles.intent}><span>DESIGN INTENT</span><p>Reveal additional actions only when needed.</p></div></div>
      </div>
      <div className={styles.account}>
        <div><h3>Account &amp; Activity</h3><p className={styles.note}>Supporting destinations</p></div>
        <div className={styles.screenGrid2}><Screen file="notifications" alt="Notifications screen with read and unread states" caption="Notifications" /><Screen file="profile" alt="Profile and account settings screen" caption="Profile" /></div>
      </div>
    </section>
    <section id="kirk-identity" className={`${styles.chapter} ${styles.connected}`}>
      <p className={styles.kicker}>05 / DESIGN LANGUAGE</p>
      <h2>Visual Language</h2>
      <p>Neutral surfaces and recognizable iconography keep the interface restrained. Purple accents, expressive typography and fractured glass distinguish the promotional identity.</p>
      <h3 className={styles.subheading}>Interface palette</h3>
      <div className={styles.swatches}>{[["#000000","Navigation"],["#2E2E2E","Foundation"],["#3E3E3E","Surfaces"],["#FFFFFF","Foreground"]].map(([color,label]) => <div key={label}><div className={styles.swatch} style={{background:color}} /><strong>{label}</strong><small>{color}</small></div>)}</div>
      <div className={styles.accents}><span><i style={{background:"#00EE08"}}/>Online / unread</span><span><i style={{background:"#1785F2"}}/>Hashtags</span><span><i style={{background:"#F65362"}}/>Liked content</span></div>
      <p className={styles.note}>Core UI colors from the XD source; red is representative of the liked-heart asset.</p>
      <h3 className={styles.subheading}>Typography</h3>
      <div className={styles.typeGrid}>
        <figure><Image className={styles.wordmark} src={`${base}/wordmark.webp`} width={430} height={500} alt="Original kirk wordmark cropped from the splash screen" unoptimized/><figcaption>Original wordmark · Guild of Professional Actors</figcaption></figure>
        <figure><Image src={`${base}/calibri-specimen.webp`} width={660} height={170} alt="Calibri Light letter and numeral specimen" unoptimized/><figcaption>Calibri Light · Interface type</figcaption></figure>
      </div>
      <h3 className={styles.subheading}>Iconography &amp; States</h3>
      <div className={styles.iconGrid}>{[["home","Home"],["friends","Friends"],["video","Videos"],["inbox","Inbox"],["like","Like"]].map(([file,label]) => <figure key={file}><div><Glyph file={file} alt={`${label} default`} /><span aria-hidden="true">→</span><Glyph file={file === "like" ? "liked" : `${file}-active`} alt={`${label} selected`} /></div><figcaption>{label}</figcaption></figure>)}</div>
      <h3 className={styles.subheading}>Messaging tools</h3>
      <div className={styles.tools}>{[["upload","Upload"],["mic","Voice"],["poll","Poll"],["gif","GIF"],["emoji","Emoji"]].map(([file,label])=><figure key={file}><Glyph file={file} alt={label}/><figcaption>{label}</figcaption></figure>)}</div>
    </section>
    <section id="kirk-summary" className={`${styles.chapter} ${styles.summary}`}>
      <div><p className={styles.kicker}>06 / OUTCOME</p><h2>Project Summary</h2><p>kirk reinterprets a familiar social experience through unconventional navigation and a content-first visual approach.</p><p className={styles.note}>Next steps: validate navigation ergonomics, accessibility and core social interactions through usability testing.</p><PrototypeLink /></div>
      <figure className={styles.qr}><Image src={`${base}/prototype-qr.png`} width={450} height={450} alt="Scannable QR code for the kirk Adobe XD prototype" unoptimized/><figcaption>Scan to explore</figcaption></figure>
    </section>
    <Showcase file="closing" alt="Be More You — closing artwork featuring kirk’s profile interface" />
  </article>;
}

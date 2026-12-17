import Image from "next/image";
import styles from "./transcend-case-study.module.css";

const base = "/case-studies/transcend";
const prototype = "https://www.figma.com/proto/3uozYgurZF2U6K9MI3mnCQ/Transcend-%C2%A9-Blankreaper";

type ScreenProps = { file: string; alt: string; width?: number; height?: number; caption?: string };
function Screen({ file, alt, width = 832, height = 992, caption }: ScreenProps) {
  return (
    <figure className={styles.screen}>
      <Image src={`${base}/${file}.webp`} width={width} height={height} alt={alt}
        sizes="(max-width: 600px) 45vw, 320px" unoptimized />
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
}

function Showcase({ file, alt, first = false }: { file: string; alt: string; first?: boolean }) {
  return <figure className={styles.showcase}>
    <Image src={`${base}/${file}.webp`} width={1920} height={1080} alt={alt}
      sizes="(max-width: 1200px) 100vw, 1200px" priority={first} unoptimized />
  </figure>;
}

function PrototypeLink() {
  return <a className={styles.prototype} href={prototype} target="_blank" rel="noopener noreferrer">Explore prototype <span aria-hidden="true">↗</span></a>;
}

export default function TranscendCaseStudy() {
  return (
    <article className={styles.page} aria-labelledby="transcend-title">
      <Showcase file="cover" alt="Transcend project cover with emblem and original smartwatch interface screens" first />

      <section id="transcend-overview" className={styles.chapter}>
        <p className={styles.kicker}>01 / PROJECT OVERVIEW</p>
        <h1 data-project="project-01" id="transcend-title">Transcend</h1>
        <p className={styles.subtitle}>Real-Life Leveling System · UI/UX Design</p>
        <p className={styles.lead}>Transcend is a conceptual smartwatch experience inspired by manhwa-style leveling systems. It combines physical activity, environmental conditions and personal attributes to explore a gamified approach to fitness and self-development.</p>
        <dl className={styles.metadata}>
          <div><dt>Role</dt><dd>UI/UX Designer</dd></div>
          <div><dt>Scope</dt><dd>Wearable UI/UX &amp; Visual Identity</dd></div>
          <div><dt>Tool</dt><dd>Figma</dd></div>
          <div><dt>Status</dt><dd>Concept &amp; prototype</dd></div>
        </dl>
        <PrototypeLink />

        <div className={styles.concept}>
          <p className={styles.kicker}>THE CONCEPT</p>
          <h2>What if real life had a leveling system?</h2>
          <p>Workouts and environmental conditions would inform experience points, levels and evolving attributes, making physical development more tangible.</p>
          <div className={styles.pillars}>
            <div><span aria-hidden="true">01 /</span><h3>Progression</h3><p>Personal development</p></div>
            <div><span aria-hidden="true">02 /</span><h3>Environment</h3><p>Training conditions</p></div>
            <div><span aria-hidden="true">03 /</span><h3>Physiology</h3><p>Physical condition</p></div>
          </div>
        </div>
      </section>

      <Showcase file="system" alt="Cinematic Transcend smartwatch composition with floating system interface cards" />

      <section id="transcend-flow" className={styles.chapter}>
        <p className={styles.kicker}>02 / STRUCTURE</p>
        <h2>Wireframe &amp; User Flow</h2>
        <p>A workout-focused home screen keeps daily action prominent, while a contextual menu provides access to detailed information.</p>
        <figure className={styles.wireframe}>
          <a href={`${base}/wireframe.webp`} target="_blank" rel="noopener noreferrer" aria-label="Open full-size low-fidelity wireframe in a new tab">
            <Image src={`${base}/wireframe.webp`} width={2400} height={1512} alt="Original low-fidelity navigation diagram linking entry screens, workout states, menu, stats, location, map and vitals" sizes="(max-width: 1200px) 100vw, 1100px" unoptimized />
          </a>
          <figcaption>Original low-fidelity wireframe · <a href={`${base}/wireframe.webp`} target="_blank" rel="noopener noreferrer">View full size ↗</a></figcaption>
        </figure>
        <div className={styles.decisions}>
          <div><span>01 / REFINEMENT</span><h3>List → icon grid</h3><p>Designed for quicker environmental scanning.</p></div>
          <div><span>02 / REFINEMENT</span><h3>Basic blocks → color-coded panels</h3><p>Distinguishes physiological data from body composition.</p></div>
        </div>
      </section>

      <section id="transcend-experience" className={`${styles.chapter} ${styles.connected}`}>
        <p className={styles.kicker}>03 / INTERACTION</p>
        <h2>System Experience</h2>
        <p>A personalized entry sequence and distinct workout states communicate daily progress within a consistent interface.</p>
        <div className={styles.screenGrid}>
          <Screen file="login" alt="System Access screen with Apple, Google and email sign-in options" caption="System Access" />
          <Screen file="welcome" alt="Welcome, User system notification" caption="Welcome" />
          <Screen file="workout-due" alt="Home screen with Start Today's Workout action" caption="Workout Due" />
          <Screen file="workout-done" alt="Home screen with Great Work completion message" caption="Workout Done" />
        </div>
        <div className={styles.supportGrid}>
          <figure className={styles.splash}>
            <a href={`${base}/splash.gif`} target="_blank" rel="noopener noreferrer" aria-label="Open animated splash sequence in a new tab">
              <Image src={`${base}/splash.webp`} width={960} height={540} alt="Still frame from the animated Transcend emblem splash sequence" sizes="(max-width: 600px) 85vw, 480px" unoptimized />
              <span className={styles.play} aria-hidden="true">▶</span>
            </a>
            <figcaption>Animated splash · <a href={`${base}/splash.gif`} target="_blank" rel="noopener noreferrer">View motion ↗</a></figcaption>
          </figure>
          <Screen file="menu" alt="Side menu with Stats, Location, Vitals and Logout over the blurred home screen" caption="Contextual navigation" />
        </div>
      </section>

      <section id="transcend-progression" className={`${styles.chapter} ${styles.feature} ${styles.connected}`}>
        <div className={styles.featureVisual}><Screen file="stats" height={1776} alt="Stats interface with level, XP bar and twelve progression attributes" caption="Stats · Full screen" /></div>
        <div className={styles.featureCopy}>
          <p className={styles.kicker}>04 / CORE EXPERIENCE</p>
          <span className={styles.number} aria-hidden="true">01_</span>
          <h2>Personal Progression</h2>
          <p>Levels, experience points and twelve attributes represent physical development, including environmental resistance and adaptation.</p>
          <div className={styles.intent}><span>DESIGN INTENT</span><p>Make long-term development tangible through a familiar RPG-inspired model.</p></div>
        </div>
      </section>

      <Showcase file="adapt" alt="Transcend Adapt, Evolve, Transcend environmental adaptation promotional composition" />

      <section id="transcend-environment" className={`${styles.chapter} ${styles.feature} ${styles.reverse}`}>
        <div className={`${styles.featureVisual} ${styles.doubleVisual}`}>
          <Screen file="location" height={1056} alt="Location interface displaying temperature and eight environmental indicators" caption="Location" />
          <Screen file="map" alt="Map interface with location search, confirmation and zoom controls" caption="Map" />
        </div>
        <div className={styles.featureCopy}>
          <p className={styles.kicker}>05 / CONTEXT</p>
          <span className={styles.number} aria-hidden="true">_02</span>
          <h2>Environmental Awareness</h2>
          <p>Location-based metrics contextualize physical activity through weather, terrain, altitude and atmospheric conditions.</p>
          <div className={styles.intent}><span>DESIGN INTENT</span><p>Present environmental information in a compact, glanceable format.</p></div>
        </div>
      </section>

      <section id="transcend-condition" className={`${styles.chapter} ${styles.feature} ${styles.connected}`}>
        <div className={styles.featureVisual}><Screen file="vitals" height={2128} alt="Full Vitals screen with separate green physiological and amber Physique panels" caption="Vitals · Full screen" /></div>
        <div className={styles.featureCopy}>
          <span className={styles.number} aria-hidden="true">03_</span>
          <h2>Physical Condition</h2>
          <p>Dedicated Vitals and Physique panels distinguish physiological information from gamified attributes.</p>
          <div className={styles.metricLegend}>
            <div><i className={styles.green} />Vitals <span>7 metrics</span></div>
            <div><i className={styles.amber} />Physique <span>8 metrics</span></div>
          </div>
        </div>
      </section>

      <section id="transcend-identity" className={`${styles.chapter} ${styles.connected}`}>
        <p className={styles.kicker}>06 / DESIGN LANGUAGE</p>
        <h2>Visual Language</h2>
        <p>Futuristic interfaces meet fantasy-inspired ornamentation, with color distinguishing key information categories.</p>
        <h3 className={styles.subheading}>Color direction</h3>
        <div className={styles.swatches}>
          {[
            ["#101010", "Foundation"], ["#35B0EF", "System"], ["#378B40", "Vitals"], ["#AC4E25", "Physique"]
          ].map(([color, name]) => <div key={name}><div style={{ background: color }} className={styles.swatch} /><strong>{name}</strong><small>{color}</small></div>)}
        </div>
        <p className={styles.note}>Representative colors sampled from the exported interface.</p>
        <h3 className={styles.subheading}>Typography</h3>
        <div className={styles.typeGrid}>
          <figure><Image src={`${base}/ventus-specimen.webp`} width={660} height={150} alt="Ventus type specimen: TRANSCEND" unoptimized /><figcaption><strong>Ventus</strong> · Brand identity</figcaption></figure>
          <figure><Image src={`${base}/abel-specimen.webp`} width={660} height={150} alt="Abel type specimen: AaBbCcDd 0123" unoptimized /><figcaption><strong>Abel</strong> · User interface</figcaption></figure>
        </div>
        <h3 className={styles.subheading}>Interface components</h3>
        <div className={styles.componentGrid}>
          {[
            ["component-frame", "System notification frame"], ["component-nav", "Navigation buttons"],
            ["component-xp", "Level and XP indicator"], ["component-metrics", "Environmental metric tiles"]
          ].map(([file, label]) => <figure key={file}><Image src={`${base}/${file}.webp`} width={520} height={260} alt={label} unoptimized /><figcaption>{label}</figcaption></figure>)}
        </div>
      </section>

      <section id="transcend-summary" className={`${styles.chapter} ${styles.summary}`}>
        <div>
          <p className={styles.kicker}>07 / OUTCOME</p>
          <h2>Project Summary</h2>
          <p>Transcend establishes the visual and interaction foundations of a real-life leveling system.</p>
          <p className={styles.note}>Next steps: progression model development, workout interactions and usability validation. Sensor integration and scoring are not implemented.</p>
          <PrototypeLink />
        </div>
        <figure className={styles.qr}><Image src={`${base}/prototype-qr.png`} width={180} height={180} alt="QR code for the Transcend Figma prototype" unoptimized /><figcaption>Scan to explore</figcaption></figure>
      </section>

      <Showcase file="closing" alt="Become Your Strongest Self — Transcend closing promotional artwork" />
    </article>
  );
}

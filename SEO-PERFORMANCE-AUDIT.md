# Blankreaper portfolio audit

18 December 2026 · Final optimization round · Next.js 15.5.25 · [Public deployment](https://blankreaper.vercel.app/)

**REQUIRES MANUAL VERIFICATION — release decision.** The local production build passed the route, metadata, image fidelity and responsive checks below. It is ready for review. Some mobile loads still miss the performance targets, and a splash-screen contrast check varied during the fade. The live site still serves the older version. No release, commit, push, dependency change or Git history operation was made.

This section supersedes the first-round results below for page titles, overflow, artwork delivery and current test results. Measurements refer to a loopback production server unless marked live.

## Titles and technical SEO

**PASSED** — Each public route serves one exact title through the Next.js Metadata API. The same string appears in the Open Graph and Twitter title fields. The existing generic site name remains available to the root layout and structured data. The nine page entries override the fallback without title templates. The visible project names and headings are unchanged.

| Canonical path | Exact title |
|---|---|
| `/` | Blankreaper — UI/UX & Graphics Designer |
| `/uiux` | UI/UX Design — Blankreaper |
| `/graphics` | Graphics Design — Blankreaper |
| `/case-study/uiux/project-01` | Transcend — Smartwatch UI/UX Design \| Blankreaper |
| `/case-study/uiux/project-02` | kirk — Social Media App UI/UX Design \| Blankreaper |
| `/case-study/uiux/project-03` | tootsy — Footwear E-Commerce UI/UX Design \| Blankreaper |
| `/case-study/graphics/kicscore` | KICSCORE — Visual Identity & Branding \| Blankreaper |
| `/case-study/graphics/fastgo-travel` | FastGo Travel — Promotional Design \| Blankreaper |
| `/case-study/graphics/landguru` | LandGuru — Marketing Visuals \| Blankreaper |

| Check | Status | Evidence |
|---|---|---|
| Server HTML and indexing | PASSED | Chrome with JavaScript disabled found nine HTTP 200 pages, distinct titles and descriptions, one canonical each, English language, no robots meta block and no X-Robots-Tag. The metadata base, canonical and OG URLs use `https://blankreaper.vercel.app/`. |
| Navigation | PASSED | 60 title and metadata checks across direct loads, refreshes, category links, all studies, returns, back and forward. No duplicate title or brand suffix. |
| Social cards and icons | PASSED | Matching page descriptions and titles, correct absolute OG and Twitter PNG URLs, icon links and reachable image resources. Original files preserved. |
| Sitemap and robots | PASSED | Parsed nine unique production URLs matching the canonical route list. No invented dates. Robots allows all paths and advertises the production sitemap. |
| Headings, images, JSON-LD | PASSED | One nonempty H1 per route, no skipped heading levels, alt attributes present. Parsed homepage Person and WebSite nodes, author reference and four matching social URLs. Decorative images retain empty alt. |
| Errors | PASSED | Five invalid paths returned HTTP 404 with noindex, including unknown, mismatched and invalid-category study paths. |
| Resources and navigation | PASSED | 215 unique local URLs checked via HTTP, including linked pages, scripts, styles, CV, PNG, WebP and GIF files. No broken local targets found. Fragment checks and study jump tests passed. |
| External access | PASSED | GitHub and Dribbble profile requests succeeded. The Figma, two Adobe XD and Gmail compose endpoints returned HTTP 200. No message sent. |
| Restricted profiles and actions | REQUIRES MANUAL VERIFICATION | LinkedIn returned 999 and Behance 403 to automation. Neither is a confirmed broken link. Verify signed-in profile access, prototype playback, email composition, PDF viewing and social card previews in their respective apps. External URLs unchanged. |
| Public deployment parity | FAILED | Direct checks found nine 200s with the older shared title, missing canonicals and no obvious robots blocks. Live sitemap and robots returned 404. A missing two-segment study still returned 200 while a generic missing path returned 404. Live CV, icons and preview images responded. This predates release of these local changes. |
| Vercel project settings, preview restrictions, Search Console, external schema validators | NOT TESTED | No private settings accessed or changed. JSON-LD checks were local. |

## Responsive repair

At 1101px the UI/UX list had 935.88px available. The row needed 1128.59px from tracks of 250, 220, 300 and 202.59px, three 34px gaps and 54px of padding and borders. Its left edge was at 66.06px. The right edge therefore landed near 1194.65px, **94px beyond the viewport**. Automatic grid minimum sizing let that row expand its parent. Graphics had a smaller 1016px minimum. Its row still ran behind navigation even where the document width looked fine.

The original 9vw right padding also failed to reserve the 138px absolute navigation rail, or the 100px tablet rail. Row edges intersected the rail at 701–1533px on both routes. UI/UX had document overflow at 1101–1200px. At 700px and below the final row extended 22px behind the 82px bottom bar.

The category list now allows its single track to shrink. The cover, description and preview tracks can contract within limits, while actions use their intrinsic width. Category padding reserves the actual rail or bottom bar using the existing breakpoints. No clipping rule was added. The 1101px UI/UX row now fits in 896.95px, with tracks of 179.17, 150, 209.19 and 202.59px. Buttons remain 90 and 100.59px wide. Cover ratios, square previews, gaps and navigation positioning are preserved.

**PASSED** — Swept both routes at every integer width from 320 through 1920px before and after, including all 339 widths from 1101 through 1439px. Across 3,202 final route-width checks, no document overflow, sampled row or heading intersection with navigation, overlapping grid children or clipped first-row text was detected. Button widths matched. All measured values at 1534–1920px matched baseline. Mobile keeps the same cards and gains the missing clearance below them. Separate desktop and mobile checks covered the other rows.

## Artwork, scheduling and JavaScript

**PASSED** — Full-resolution lossless WebP alternatives now sit alongside all 26 original graphics case-study PNGs. A server-rendered picture selects one source, with PNG fallback, intrinsic dimensions, asynchronous decode, high priority for the cover and native lazy loading below. Existing one-hour caching for stable artwork paths remains. No category thumbnail conversion, resizing, lossy re-encoding, new image library or lightbox change was made.

| Study | Original bytes | WebP bytes |
|---|---:|---:|
| KICSCORE | 15,790,492 | 11,560,966 |
| FastGo Travel | 8,719,775 | 6,469,958 |
| LandGuru | 25,495,474 | 18,802,744 |
| Total | 50,005,741 | 36,833,668 |

These alternatives save 13,172,073 bytes (26.3%) across the complete sets and add 36.83 MB to the repository. Regenerate the corresponding WebP whenever a source PNG changes. The generation check compared raw RGBA. A second Chrome canvas comparison found zero mismatches across 57,830,400 native-resolution pixels. Mobile Chrome requested one WebP per panel and no fallback PNG when all panels were decoded. First-load JS reported by Next dropped from 119 to 114 kB for each graphics study. Home stayed at 120 kB.

The first WebP trial delayed two mobile LCP images. On tall phones, KICSCORE’s Brand Rework and FastGo Travel’s Visual Direction can occupy more screen area than the cover. Chrome initially discovered them with other lazy images around 160 ms after the cover in a sample trace. The intermediate simulated mobile LCP medians were 33.9s and 17.6s. One additional media-conditioned preload on each of these routes now starts that panel alongside its cover at widths up to 700px and aspect ratios up to 2:3. Desktop traces kept the normal lazy scheduling. LandGuru’s largest image was its cover, so it receives no extra preload.

## Lighthouse and Web Vitals

**PASSED — measurement coverage.** Lighthouse 13.9.0 used headless Chrome, default simulated mobile and the separate desktop preset against production builds. The original column is the prior audit’s mobile result. Fresh before and paired after columns use three runs per route and device. KICSCORE and FastGo Travel were measured again after the preload change, replacing their intermediate results. Other browser checks sometimes ran concurrently during these series. An additional three mobile runs per route on the final build ran without other audit browsers. All three appear below with their median. No runs were discarded for slow performance. Small changes, particularly on unchanged pages, may be run variation.

| Page | Original | Mobile before | Paired after | Final mobile runs | Final mobile | Desktop before | Final desktop |
|---|---:|---:|---:|---|---:|---:|---:|
| Home | 99 | 100 | 100 | 99, 100, 100 | **100** | 100 | **100** |
| UI/UX | 88 | 81 | 89 | 86, 81, 86 | **86** | 100 | **100** |
| Graphics | 75 | 79 | 76 | 75, 75, 79 | **75** | 99 | **100** |
| Transcend | 81 | 81 | 85 | 81, 85, 81 | **81** | 99 | **99** |
| kirk | 96 | 97 | 97 | 98, 97, 97 | **97** | 100 | **100** |
| tootsy | 87 | 88 | 93 | 92, 95, 95 | **95** | 100 | **100** |
| KICSCORE | 74 | 87 | 80 | 83, 80, 83 | **83** | 82 | **86** |
| FastGo Travel | 80 | 95 | 95 | 95, 95, 95 | **95** | 89 | **93** |
| LandGuru | 74 | 75 | 75 | 75, 75, 75 | **75** | 75 | **76** |

**FAILED — 90+ everywhere.** Mobile medians at or above 90 were Home, kirk, tootsy, FastGo Travel. Desktop medians at or above 90 were Home, UI/UX, Graphics, Transcend, kirk, tootsy, FastGo Travel. The homepage retained its high score. Compared with the historical audit, six mobile medians rose, two were unchanged and UI/UX fell two points. KICSCORE’s transfer fell substantially but its paired mobile LCP rose from 3,987 to 5,258 ms. Graphics also varied widely with the same original cover and preview bytes. In the isolated repeat, UI/UX improved by five points from the fresh baseline, Graphics and KICSCORE fell by four points each, and tootsy gained seven. The unchanged artwork on category pages and variation between repeated loads limit causal conclusions.

### Mobile measurements

| Page | FCP | LCP | TBT | CLS | JS | Main | KiB | TTFB |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| Home | 1484→1472 | 1499→1488 | 27→20 | 0.0015→0.0015 | 252→215 | 1006→842 | 355→355 | 2.8 |
| UI/UX | 1477→1476 | 5107→4131 | 62→62 | 0.0022→0.0022 | 239→220 | 685→690 | 11530→11530 | 2.9 |
| Graphics | 1483→1472 | 5633→8258 | 49→62 | 0.0008→0.0015 | 225→258 | 735→800 | 11348→11348 | 6.0 |
| Transcend | 1651→1470 | 5110→5030 | 30→26 | 0→0 | 251→228 | 813→808 | 2106→2106 | 3.4 |
| kirk | 1476→1472 | 2405→2480 | 20→22 | 0→0 | 211→214 | 716→708 | 1033→1033 | 3.4 |
| tootsy | 1475→1470 | 3832→2930 | 26→25 | 0→0 | 241→232 | 815→908 | 1544→1544 | 3.0 |
| KICSCORE | 1473→1471 | 3987→4581 | 68→26 | 0→0 | 242→226 | 722→722 | 15648→11518 | 2.5 |
| FastGo Travel | 1477→1471 | 2834→2855 | 55→29 | 0→0 | 227→220 | 746→822 | 8742→6545 | 3.3 |
| LandGuru | 1475→1472 | 46139→33764 | 60→59 | 0→0 | 251→232 | 883→743 | 25125→18589 | 3.4 |

### Desktop measurements

| Page | FCP | LCP | TBT | CLS | JS | Main | KiB | TTFB |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| Home | 491→486 | 491→486 | 0→0 | 0.0005→0.0005 | 69→66 | 292→275 | 383→384 | 3.1 |
| UI/UX | 491→481 | 491→481 | 0→0 | 0.0017→0.0021 | 69→72 | 211→180 | 11552→11552 | 2.6 |
| Graphics | 489→484 | 489→484 | 0→0 | 0.0727→0.0024 | 64→71 | 210→192 | 11357→11357 | 8.5 |
| Transcend | 487→481 | 945→826 | 0→0 | 0→0 | 56→64 | 191→219 | 1924→1924 | 3.1 |
| kirk | 484→482 | 545→544 | 0→0 | 0→0 | 59→57 | 194→213 | 858→858 | 4.0 |
| tootsy | 484→483 | 725→685 | 0→0 | 0→0 | 55→56 | 242→235 | 1134→1134 | 3.2 |
| KICSCORE | 487→474 | 3206→2605 | 0→0 | 0→0 | 55→59 | 183→206 | 10350→7759 | 2.6 |
| FastGo Travel | 486→469 | 2226→1706 | 0→0 | 0→0 | 58→55 | 157→164 | 6682→5019 | 4.6 |
| LandGuru | 488→485 | 7551→5611 | 0→0 | 0→0 | 61→62 | 237→198 | 25125→18589 | 3.6 |

Each arrow compares fresh before and final medians, calculated separately per metric. Times are milliseconds. CLS is unitless. JS is script evaluation time, Main is total main-thread work, and KiB is transferred data during the audit. TTFB is a separate final median of three cold-cache Chrome Navigation Timing responseStart measurements per page at 412×823 mobile or 1440×900 desktop. Local TTFB excludes public network latency, CDN behavior and cold starts.

- **PASSED** — Final median CLS was within 0.1 on every route and device. Median Lighthouse SEO, Best Practices and Accessibility scores were 100 across the paired and isolated final sets.
- **FAILED** — The 2,500 ms LCP target was not universal. Mobile met it on Home and kirk. Desktop met it on Home, UI/UX, Graphics, Transcend, kirk, tootsy, FastGo Travel. LandGuru still has a roughly 6.43 MB cover. Its modeled LCP is particularly sensitive to bandwidth.
- **FAILED** — Perfect accessibility on every individual run. One mobile home run before and one paired run after scored 96 when the contrast audit sampled the fading Blankreaper splash text. The colors and fade were preserved. Review manually during playback.
- **NOT TESTED** — Field LCP, INP and CLS. TBT and the synthetic interaction samples below cannot establish real-user INP ≤200 ms or a Core Web Vitals pass.

Both category pages still transfer about 11 MiB in the mobile lab. Chrome fetched all 12 full-resolution cover and preview images within its native lazy-load distance. The first cover already has high priority. The previous smaller-thumbnail trial changed rendering, so it stays reverted. Further reductions through resampling, lossy delivery, placeholder swaps or delayed visible artwork were left out to protect fidelity. There was no new font preload, client-side image loader or animation shortcut.

## Cursor, interaction and browser verification

The cursor, magnetic geometry cache, scrollbar, case-study scroll logic, animation timings, themes, fonts and filter logic retain the first-round implementation. The following checks used real application animations unless noted.

| Check | Status | Results |
|---|---|---|
| TypeScript, Next production build and local server | PASSED | `tsc --noEmit`, `npm run build`, `next start` and `git diff --check` succeeded. |
| ESLint | NOT TESTED | No configured lint check. No packages or configuration added for linting. |
| Chrome 159.0.8154.108 | PASSED | All nine routes, no observed runtime, console or hydration errors in the tested flows. Splash and typing, magnetic card, cursor hints and edges, Tab and Escape, theme persistence, filters, full-size lightbox, touch, case jumps, next work, returns, back to top and scrollbar dragging passed. |
| Chromium 161.0.8219.4 and Firefox 162.0.1 | PASSED | Headless smoke checks at 1366px on all nine routes, titles, H1, one cursor, no reported errors, Easter egg reveal, graphics filter, 3840px preview, Escape and Transcend section jump. The complete stress and screenshot suites ran in Chrome only. |
| Mouse, reduced motion and hybrid input | PASSED | Synthetic hybrid events, reduced-motion checks, offscreen typing pause and resume. Three repeated Easter egg activations completed. Final Chrome observation measured about 1,703 ms to reveal and 7,006 ms with the companion. Code remains 1,700 and 7,000 ms. |
| Cursor coalescing | PASSED | 9,600 synthetic moves across eight targets over 2,400 frames, 400 content changes, exactly 2,400 transform updates and zero mismatches with the last coordinates. Median frame interval 6.9 ms, p95 7.0 ms. No long task reported during that movement sample. |
| Uninterrupted frame pacing | FAILED | Two intervals exceeded 25 ms, longest 83.4 ms. A separate magnetic card run had one interval over 25 ms. The data cannot attribute each delay to app code or browser scheduling. |
| React and geometry | PASSED | In 100-frame samples, ordinary movement produced zero commits and zero layouts. The card needed 100 bounds reads for 800 events, one closest and one matches call, 201 style recalculations and nine layouts. Scrolling Transcend produced four commits, zero section bounds reads, 17 closest calls and 99 hit tests for stationary cursor accuracy. Total task time was 48 ms idle, 58 ms moving, 130 ms on the card and 71 ms scrolling. These counts do not establish zero synchronous layout in all states. |
| Simulated interaction and idle work | PASSED | 40 theme and filter pairs, 240 recorded Event Timing entries up to 32 ms. Six Transcend round trips with 120 scroll steps per visit. A 5s idle window with visible animation used about 9 ms script time and 217 ms task time, including 50 layouts. |
| Listener and DOM retention | PASSED | Window and document listener counts stabilized at 27 and 141 in the stress test. Nodes held at 262 through toggles and 245 on home returns. A separate 12-cycle lightbox run ended with 261 nodes, 512 listeners, one cursor and zero dialogs. |
| Long-term memory and physical responsiveness | REQUIRES MANUAL VERIFICATION | Collected heap rose from 5.11 to 5.30 MB across toggle samples, 5.40 to 5.82 MB across home returns and 4.78 to 5.02 MB in the lightbox trial. There is no proof of a leak or of a long-term plateau. Verify hours-long use, GPU load and physical 60/120/144Hz pointer feel. |
| Physical mobile, Safari and screen readers | NOT TESTED | Emulated touch and automated accessibility checks cover only part of the experience. |

## Visual regression

**PASSED — sampled geometry and styling.** Chrome captured 360 before/after pairs, covering all nine routes in light and dark at 1920, 1440, 1439, 1366, 1280, 1200, 1101, 1100, 1099, 1024, 900, 769, 768, 700, 561, 560, 480, 425, 375 and 320px. Each viewport was 900px tall at DPR 1. Captures waited for fonts and visible image decoding. Only the screenshot harness disabled animations and masked the changing typing text and contact glow. The complete final pass used the baseline route order.

- **299** initial views were pixel-identical. No horizontal overflow in any of the 360 final views. All sampled font families, sizes, weights, line heights, letter spacing, margins and padding matched.
- **48** changed visibly where the category rows had occupied the rail at 768, 769, 900, 1024, 1099, 1100, 1101, 1200, 1280, 1366, 1439 and 1440px. Both themes and both categories are included. Another 28 category views at 700px and below changed only in measured extent or bottom navigation clearance. Their initial screenshots were identical. These 76 category measurements account for every geometry difference.
- **13** had residual raster differences. Ten changed one Dribbble icon edge pixel each, one changed four home preview border pixels by one channel level, and the 1920px Graphics heading changed 191 light and 123 dark pixels by at most two levels. All 240 study views matched in geometry.
- A separate two-route retest changed 311 pixels around the first 1920px light RETURN button on KICSCORE. Starting with tootsy instead moved that exact difference to tootsy, and KICSCORE matched. It did not recur on either in the full comparison. This is consistent with first-load text rendering or compositing. The test did not isolate a specific browser subsystem.

**FAILED — strict pixel equality.** Even after excluding the authorized corrections, 13 pairs were not bit-identical. No evidence of a persistent unintended layout or styling change was found. **REQUIRES MANUAL VERIFICATION** — every scrolled position, theme transition, animation frame, device density and alternate filter at every width.

### Investigation of the original 26 differences

**PASSED — prior artifacts recovered and examined.** The first-round set had 244 exact matches and 1,893 changed pixels across the other 26 views. All 270 sampled layouts matched. The table gives affected pixels as a percentage of the full width × 900 viewport and the largest absolute RGB channel change on a 0–255 scale.

| Route | Width | Theme | Element | Pixels | Share | Max change |
|---|---:|---|---|---:|---:|---:|
| Home | 1101 | dark | Transcend preview border | 2 | 0.000202% | 1 |
| Home | 561 | dark | Transcend preview border | 4 | 0.000792% | 1 |
| Home | 560 | light | Dribbble SVG | 1 | 0.000198% | 61 |
| Home | 425 | light | Dribbble SVG | 1 | 0.000261% | 61 |
| Home | 425 | dark | Dribbble SVG | 1 | 0.000261% | 57 |
| Home | 320 | dark | Transcend preview border | 4 | 0.001389% | 1 |
| UI/UX | 1920 | light | DM Mono heading | 11 | 0.000637% | 1 |
| UI/UX | 1920 | dark | DM Mono heading | 16 | 0.000926% | 1 |
| UI/UX | 1440 | light | DM Mono heading | 30 | 0.002315% | 2 |
| UI/UX | 1440 | dark | DM Mono heading | 24 | 0.001852% | 1 |
| UI/UX | 1366 | light | DM Mono heading | 17 | 0.001383% | 1 |
| UI/UX | 1366 | dark | DM Mono heading | 15 | 0.001220% | 1 |
| Graphics | 1920 | light | DM Mono heading | 223 | 0.012905% | 1 |
| Graphics | 1920 | dark | DM Mono heading | 215 | 0.012442% | 2 |
| Graphics | 1440 | light | DM Mono heading | 208 | 0.016049% | 1 |
| Graphics | 1440 | dark | DM Mono heading | 210 | 0.016204% | 2 |
| Graphics | 1366 | light | DM Mono heading | 419 | 0.034082% | 1 |
| Graphics | 1366 | dark | DM Mono heading | 484 | 0.039369% | 2 |
| Transcend | 561 | dark | Dribbble SVG | 1 | 0.000198% | 58 |
| Transcend | 560 | dark | Dribbble SVG | 1 | 0.000198% | 58 |
| kirk | 561 | dark | Dribbble SVG | 1 | 0.000198% | 58 |
| tootsy | 561 | light | Dribbble SVG | 1 | 0.000198% | 61 |
| KICSCORE | 561 | light | Dribbble SVG | 1 | 0.000198% | 55 |
| KICSCORE | 561 | dark | Dribbble SVG | 1 | 0.000198% | 58 |
| FastGo Travel | 561 | dark | Dribbble SVG | 1 | 0.000198% | 54 |
| LandGuru | 561 | light | Dribbble SVG | 1 | 0.000198% | 59 |

The 12 heading and three rounded-border cases are consistent with small raster rounding or subpixel anti-aliasing differences. The other 11 each hit one SVG edge pixel at y=854, x=295 or 363. The greater channel change there is consistent with a fractional pixel’s coverage changing at a high-contrast edge. Location checks, stable bounds, unchanged computed styles and repeated capture variation point to rasterization. The data cannot distinguish software anti-aliasing from GPU compositing conclusively. There is no corresponding artwork interior, animation or geometry change to support image decode, timing or layout as a cause. No rendering override was added to force equality.

## Files in this round

Modified `lib/metadata.ts`, `app/globals.css`, `components/case-study/KicscoreCaseStudy.tsx`, `components/case-study/FastGoTravelCaseStudy.tsx`, `components/case-study/LandGuruCaseStudy.tsx` and `SEO-PERFORMANCE-AUDIT.md`. Added `components/case-study/Artwork.tsx` and the following 26 files. Nothing removed this round. The first-round inventory follows separately.

- `public/case-studies/fastgo-travel/01-hero.webp`
- `public/case-studies/fastgo-travel/02-overview.webp`
- `public/case-studies/fastgo-travel/03-visual-direction.webp`
- `public/case-studies/fastgo-travel/04-showcase-01.webp`
- `public/case-studies/fastgo-travel/05-wordmark-typography.webp`
- `public/case-studies/fastgo-travel/06-showcase-02.webp`
- `public/case-studies/fastgo-travel/07-color-direction.webp`
- `public/case-studies/fastgo-travel/08-showcase-03.webp`
- `public/case-studies/kicscore/01-hero.webp`
- `public/case-studies/kicscore/02-overview.webp`
- `public/case-studies/kicscore/03-brand-rework.webp`
- `public/case-studies/kicscore/04-brand-showcase.webp`
- `public/case-studies/kicscore/05-visual-identity.webp`
- `public/case-studies/kicscore/06-league-showcase.webp`
- `public/case-studies/kicscore/07-thumbnail-design.webp`
- `public/case-studies/kicscore/08-product-and-summary-start.webp`
- `public/case-studies/kicscore/09-summary-and-closing-start.webp`
- `public/case-studies/kicscore/10-closing.webp`
- `public/case-studies/landguru/01-hero.webp`
- `public/case-studies/landguru/02-overview.webp`
- `public/case-studies/landguru/03-visual-direction.webp`
- `public/case-studies/landguru/04-dashboard.webp`
- `public/case-studies/landguru/05-color-typography.webp`
- `public/case-studies/landguru/06-smart-listings.webp`
- `public/case-studies/landguru/07-closing-line.webp`
- `public/case-studies/landguru/08-secure-payment.webp`

## Release follow-up

**REQUIRES MANUAL VERIFICATION** — Review the responsive fixes and artwork on physical devices. After an authorized release, recheck the nine URLs, sitemap, robots, error statuses, headers and preview cards on Vercel, then submit the sitemap and inspect actual field data in Search Console. Check cached PNG and WebP versions together when updating artwork. Do not infer indexing or real-user Core Web Vitals from local scores.

---

## Historical appendix — first round

The following is the original audit record. Its shared-title decision, 94px overflow, asset totals and release assessment describe the earlier build. See the final results above for current status.

18 December 2026 · Next.js 15.5.25 · [Production site](https://blankreaper.vercel.app/)

The live checks describe the existing deployment. All post-change results use a local production build. No deployment, Git history operation, dependency update, asset replacement or external communication was performed. Test tools and captures were kept outside the project in the temporary `blankreaper-audit` directory.

## What caused the lag

The magnetic alias card read its transformed bounds and wrote five CSS variables on every pointer event. Bursts could make the next read resolve the previous style changes before painting. Each case study also queried every section and read its bounds and the scroll container's bounds on every scroll. The scrollbar allocated a new React state object on every scroll and reattached drag listeners whenever the thumb moved. Scroll also cleared the cursor's target cache, triggering repeat hint resolution. Those are the largest reproducible sources of avoidable work in these tests. The measurements cannot identify the cause of every frame drop on another machine.

Ordinary pointer movement already used a frame callback, coordinates outside React state and a cursor portal. There was no evidence of homepage-wide pointer rerenders or a continuously running cursor loop. The Easter egg already used two conditional, cleaned-up timers. The timing and SVGs were retained. These were good design choices.

## Measurements

**PASSED** — Chrome 159 on Windows, local loopback, 1366 × 768. A scripted probe used 100 animation frames per phase, eight synthetic pointer events per movement frame or one 10px Transcend scroll step per frame. Method counters and the Chrome DevTools Protocol Performance domain were sampled around each phase. The React commit counter covers the full root, including typing. These are short stress tests, sensitive to browser scheduling and instrumentation. They do not establish physical display latency.

| Production measurement | Before | After |
|---|---:|---:|
| Idle main-thread task time | 20 ms | 20 ms |
| Ordinary movement main-thread task time | 39 ms | 44 ms |
| Ordinary movement React commits | 0 | 0 |
| Ordinary movement edge attribute calls | 200 | 0 |
| Card bounds reads | 800 | 100 |
| Card style recalculations | 901 | 201 |
| Card style recalculation time | 104 ms | 21 ms |
| Card script time | 58 ms | 21 ms |
| Card task time | 242 ms | 101 ms |
| Card frames over 25 ms | 1 | 1 |
| Transcend scroll bounds reads after initialization | 1,600 | 0 |
| Scroll React commits | 100 | 4 |
| Scroll closest calls | 99 | 17 |
| Scroll hit tests | 99 | 99 |
| Scroll style recalculations | 200 | 204 |
| Scroll script time | 38 ms | 17 ms |
| Scroll task time | 97 ms | 52 ms |
| Scroll frames over 25 ms | 0 | 0 |
| Used JS heap at scroll sample end, before forced collection | 7 MB | 9 MB |

**PASSED** — A development build reproduced the same 800 → 100 card reads, 901 → 201 card style recalculations and 1,600 → 0 scroll bounds reads. Card task time changed from 206 to 89 ms and scroll task time from 143 to 75 ms. The development rerun measured the cursor, card and scroll changes before the final loading-priority, offscreen animation and image dimension adjustments. Development and production differ in instrumentation, compilation and timing. The production numbers above are the final build.

**PASSED** — Local Lighthouse 13.9.0 mobile homepage navigation, one baseline and one final run. Identical browser and default mobile simulation. Lighthouse scoring is variable. Local server response times exclude Vercel, internet latency and cold starts.

| Homepage | Before | After |
|---|---:|---:|
| Performance | 96 | 99 |
| Accessibility | 100 | 100 |
| Best Practices | 100 | 100 |
| SEO | 100 | 100 |
| FCP | 1.76 s | 1.60 s |
| LCP | 2.64 s | 1.60 s |
| Speed Index | 1.96 s | 1.94 s |
| Total Blocking Time | 23 ms | 19 ms |
| CLS | 0 | 0 |
| Initial server response audit | 3 ms | 2 ms |
| Main-thread work | 1,264 ms | 1,158 ms |
| Transferred bytes | 362,241 | 363,632 |

**NOT TESTED** — Real-user LCP, INP, CLS, TTFB, Search Console coverage and actual indexing. Total Blocking Time and synthetic event timings cannot establish field INP. Verify the 75th percentile on production after release, by device class.

### Other pages under simulated mobile loading

**PASSED** — All eight Lighthouse runs completed. Accessibility, Best Practices and SEO each scored 100 on all eight pages. **NOT TESTED** — Pre-change Lighthouse baselines on these routes. The performance status below uses the requested score of 90. Every page in this table missed the 2.5 s lab LCP target. All had CLS below 0.1. These are individual lab runs, some alongside browser regression testing. Large simulated LCP estimates can differ substantially from elapsed loading time on a real device.

| Page | Performance | LCP | TBT | CLS | Transfer | Score target |
|---|---:|---:|---:|---:|---:|---|
| UI/UX | 88 | 3.8 s | 70 ms | 0.002 | 11,530 KiB | FAILED |
| Graphics | 75 | 8.3 s | 80 ms | 0.002 | 11,348 KiB | FAILED |
| Transcend | 81 | 5.1 s | 40 ms | 0 | 2,107 KiB | FAILED |
| kirk | 96 | 2.6 s | 30 ms | 0 | 1,034 KiB | PASSED |
| tootsy | 87 | 4.0 s | 50 ms | 0 | 1,544 KiB | FAILED |
| KICSCORE | 74 | 30.7 s | 80 ms | 0 | 15,648 KiB | FAILED |
| FastGo Travel | 80 | 5.2 s | 70 ms | 0 | 8,742 KiB | FAILED |
| LandGuru | 74 | 88.9 s | 100 ms | 0 | 25,125 KiB | FAILED |

A second experiment increased priority for case covers and lowered it for later graphics slices and category previews. Results varied and several became worse. The trial did not reduce transfer sizes, so those changes were reverted. The measured homepage and category first-cover optimizations remain. Original-size artwork is the main remaining network cost.

## Implementation and tradeoffs

- The card now measures and updates once per animation frame using the latest pointer coordinates. Leaving, cancelling or unmounting cancels pending work. The existing perspective, easing and shadows remain.
- The cursor caches the raw target, actionable ancestor and displayed hint. It avoids redundant state dispatches, transform writes and edge attribute calls. Clicks refresh changing labels. A scroll can move content under a stationary mouse, so one hit test per scheduled scroll frame remains for accuracy. The global wildcard cursor override was narrowed. Media-query changes attach or detach input listeners, touch hides the cursor, and blur and visibility changes clear it. The ring, dot, icons, companion, lightbox styling and reduced-motion CSS remain.
- The scrollbar measures when its contents or track resize and moves the thumb directly on scroll. Its drag handlers remain stable during thumb movement. Section offsets are measured with ResizeObserver and reused on scroll. Only threshold crossings change section and top-button state. All six pages share the same interactive frame. Static project content is passed as children, keeping it out of frame rerenders. The interactive tootsy comparison remains client-side.
- The typing loop waits while hidden or outside the viewport. Case contact effects pause away from the viewport. Pending lightbox frame and next-work navigation callbacks are cancelled on cleanup. Splash timing, typing delays, project filtering, route and next-work transitions, lightbox keyframes, hover shadows, blur and glow treatments are retained. The permanent transform hint was removed from the magnetic card. The cursor and transient lightbox retain their transform hints.
- First-load JS from the Next build changed from 119 to 120 kB on home, 123 to 120 kB on Transcend and kirk, 123 to 124 kB on tootsy, and 120 to 119 kB on KICSCORE. FastGo Travel and LandGuru remained 119 kB, both categories 110 kB. Shared JS remained 103 kB. The project did not need a new runtime library. Route prefetch and the 460 ms next-work transition remain.
- The existing Inter and DM Mono stylesheet is discovered in the HTML head with a font-host preconnection. The first cover gets high priority. Home still uses responsive Next images and original 3840 × 2160 previews in the lightbox. Category images have explicit dimensions, async decoding and native lazy loading outside the first cover. A trial of responsive quality-100 derivatives visibly changed category thumbnail rendering, so that trial was reverted. The categories still download large originals when near view. The case studies keep their original files, intrinsic sizing and existing hero priorities. Incorrect tootsy shoe and icon dimensions were corrected. The animated Transcend GIF remains linked behind a still preview.
- Stable public project and case-study paths have a one-hour browser cache. A same-name artwork replacement can take up to an hour to appear. Fonts, favicons, CV, social artwork and source images are untouched. The public image inventory contains 112 WebPs, 29 PNGs and one GIF. The largest PNG is 8.72 MB. The category originals and large PNGs remain significant on slow connections.

## Crawlability and links

| Check | Status | Evidence |
|---|---|---|
| Existing live public routes | PASSED | Nine 200 responses, no blocking robots meta tag or X-Robots-Tag found. |
| Live sitemap and robots before deployment | FAILED | Both returned 404. An invented two-segment case study returned 200. An unrelated invalid route returned 404. |
| Local robots and sitemap | PASSED | Native Next endpoints, public allow rule, correct absolute sitemap URL, nine unique canonical URLs, no invented dates. |
| Server-rendered HTML without JavaScript | PASSED | All nine pages had one H1, ordered heading levels, English language, unique descriptions, one canonical, the exact shared tab title and no blocking robots directives. Existing accessible case headings were retained. |
| Missing-page handling | PASSED | Five invalid routes including invented projects and a mismatched category returned 404 and noindex. The three two-segment invalid studies retained the dedicated case-study error screen. |
| Social metadata | PASSED | All pages had matching production Open Graph URLs and descriptions, Twitter descriptions, icons and both existing PNG references. Live favicon, icon, preview images and CV returned 200. |
| Structured data | PASSED | Parsed homepage Person and WebSite graph, linked author ID and four profile URLs checked against the portfolio. CV confirmed name, country and prototyping background. No personal contact details added to the graph. |
| Internal links and files | PASSED | 189 unique local URLs including public artwork, script and stylesheet paths, CV, icons and image URLs. Same-page fragment targets checked separately. Uncached Next image HEAD probes returned 400, so the image URLs were retested successfully with GET. All 36 section IDs exist. |
| GitHub and Dribbble | PASSED | Both profile URLs returned 200 with matching profile titles. |
| Figma, both Adobe XD prototypes and Gmail | REQUIRES MANUAL VERIFICATION | The hosts returned 200 application pages. Confirm prototype permissions and actual signed-in composition separately. No email was sent. |
| LinkedIn and Behance | REQUIRES MANUAL VERIFICATION | Automated requests received 999 and 403 respectively. Neither establishes a broken link. All external destinations remain unchanged. |
| Sharing platforms, Google validation and deployment settings | NOT TESTED | No platform preview cache refresh, hosted rich-results test, Search Console submission, Vercel dashboard access or preview-deployment changes. |

The homepage filter continues to switch projects in place. Both category URLs are listed in the sitemap and link to the dedicated case studies. No invisible navigation links, search-only text or new visible headings were added. The existing shared title limits differentiation in search results by design.

## Browser and functional verification

| Test | Status | Scope and outcome |
|---|---|---|
| TypeScript, production build, whitespace | PASSED | `tsc --noEmit`, `npm run build`, `git diff --check`. The nine public pages prerendered. |
| Repository lint script | NOT TESTED | `npm run lint` opened Next's ESLint configuration wizard. The repository has no installed/configured ESLint rules. No choices were made in the wizard. |
| Chrome 159, Chromium headless shell 161, Firefox 162 | PASSED | All nine pages loaded, with the shared title and a single H1 and cursor portal. No console or hydration errors were observed in the successful runs. All three exercised the alias reveal, graphics filter, 3840px preview, Escape and a Transcend section jump. |
| Chrome homepage interaction | PASSED | Splash visible then hidden, completed typing sequence, cursor edge flip and coordinates, Escape and Tab, contextual hints over social, CV, contact, cover, action and preview targets, theme label and persistence after reload, keyboard filter selection, graphics filter restoration on return, original-size lightbox and both Escape and close-button dismissal. |
| Easter egg | PASSED | Observed a 1,703 ms reveal and 7,006 ms companion interval in a Chrome run. The source timeouts remain 1,700 and 7,000 ms. |
| Case studies and navigation | PASSED | Both category returns, six next-work destinations, second and last section jumps, back-to-top, scrollbar dragging and user-selection cleanup. Tested tootsy light/dark switching and all five comparison choices in dark mode. Loaded and decoded images on each category and study. |
| Touch, hybrid input and reduced motion | PASSED | Emulated iPhone-size touch at 375px, preview tap and dismissal, mobile mailto, desktop Gmail URL, 700px cursor cutoff, synthetic touch-to-mouse switching and reduced-motion hint animation suppression. Confirmed typing pauses outside view and resumes on return. |
| Interaction sample | PASSED | A Chrome Event Timing observer recorded 96 entries with interaction IDs across repeated filter and lightbox cycles. The maximum sampled duration was 72 ms. This is a short laboratory sample. |
| Full manual accessibility and device coverage | REQUIRES MANUAL VERIFICATION | Physical mixed-input devices, high-refresh displays at 60/120/144 Hz, touch gestures on real tablets, screen readers, full keyboard focus order, animation feel and color fidelity. |
| GPU and long-session profiling | NOT TESTED | No hardware GPU counters, sustained battery measurement or multi-hour memory trial. |

The LandGuru Visual Direction jump at 1440 × 900 lands within one pixel of the target. Its next section begins about 252px down the viewport, before the existing 261px activation marker. Dashboard therefore highlights. The original threshold and jump positions remain. An early test expected the clicked dot to stay active and was corrected to check the actual section position and the original marker rule. The cursor is mounted by an effect on navigation, so the route check waits for that effect.

### Memory checks

**PASSED** — In separate filter-only, lightbox-only and combined Chrome trials, garbage collection followed by detached DOM inspection found zero retained detached trees. Window and document listener counts were stable at 14 and 141. In a 12-cycle repeat, total DOM node and listener counts settled at 262 and 512 by cycle two and stayed there through cycle twelve. There was one portal and no leftover dialog. An earlier automation run retained element handles and produced rising counts. Waiting with a locator instead of returning a handle eliminated that growth. The collected JS heap still went from 4.78 to 5.03 MB between cycles two and twelve. A longer session is needed to characterize that variation.

### Visual regression and responsive coverage

**PASSED** — Before application edits and again after optimization, Chrome captured nine routes in both themes at 1920, 1440, 1366, 1280, 1101, 1100, 1024, 900, 768, 700, 561, 560, 425, 375 and 320 CSS pixels wide, each 900px tall. The 270 comparisons used settled initial viewports. The changing typing text and contact glow were masked for static comparisons, and animations were disabled only by the screenshot tool. Functional and Lighthouse runs used the application animations.

All 270 sets of sampled rectangles, typography, scroll extents and overflow values matched the baseline in the retained build. These included the identity, headings, buttons, navigation, cards, previews, case artwork and section controls. 244 screenshots were pixel-identical. Maximum changed pixels per capture were 4 on home, 30 on UI/UX, 484 on Graphics and 1 on each case study. A separate repeat varied in text rasterization and fractional widths. Four same-browser comparisons found matching widths for the new semantic headings and their former paragraph equivalents.

**FAILED** — Strict pixel equality across every capture. The small residual raster differences are recorded above. Also, the existing UI/UX category page at 1101px had 94px of horizontal overflow before and after. Correcting this would change the locked layout. No new overflow was detected in the matrix.

**REQUIRES MANUAL VERIFICATION** — Fully scrolled screenshots of every section at every width, all animation frames, the alternate filter at all widths, and human inspection of the residual differences. The static matrix tests initial route views. Functional tests cover additional states and scrolling.

## Project file inventory

| Change | Files |
|---|---|
| Added | `app/robots.ts`, `app/sitemap.ts`, `lib/metadata.ts`, `app/case-study/[category]/[id]/not-found.tsx`, `components/case-study/CaseStudyFrame.tsx`, `SEO-PERFORMANCE-AUDIT.md` |
| Modified shared and home | `app/layout.tsx`, `app/page.tsx`, `app/home.tsx`, `app/globals.css`, `app/cursor.tsx`, `app/cursor-hints.ts`, `app/custom-scrollbar.tsx`, `next.config.ts` |
| Modified category and fallback | `app/uiux/page.tsx`, `app/graphics/page.tsx`, `app/case-study/[category]/[id]/page.tsx` |
| Modified UI/UX study routes | `app/case-study/uiux/project-01/page.tsx`, `app/case-study/uiux/project-01/layout.tsx`, `app/case-study/uiux/project-02/page.tsx`, `app/case-study/uiux/project-02/layout.tsx`, `app/case-study/uiux/project-03/page.tsx`, `app/case-study/uiux/project-03/layout.tsx` |
| Modified graphics study routes | `app/case-study/graphics/kicscore/page.tsx`, `app/case-study/graphics/fastgo-travel/page.tsx`, `app/case-study/graphics/landguru/page.tsx` |
| Modified case-study components | `components/case-study/CaseStudyOutro.tsx`, `components/case-study/TootsyCaseStudy.tsx` |
| Removed obsolete placeholder implementation | `app/case-study/[category]/[id]/case-study-client.tsx`. All six valid static routes still exist. The error markup moved to the native not-found boundary. |

## Release assessment

**REQUIRES MANUAL VERIFICATION** — The build is ready for release review. The design lock, the existing overflow, platform access checks and the mobile artwork costs limit unconditional sign-off. The local fixes have not been deployed. After an authorized release, check the live sitemap, robots rules, canonical and social URLs, invalid-route status and production response headers. Submit the sitemap in Search Console and review real-user performance when enough traffic is available. Any future responsive artwork variants should be evaluated against the originals at multiple pixel densities with explicit visual approval.

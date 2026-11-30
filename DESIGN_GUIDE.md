# Website design guide

Accepted homepage reference: 14 October 2026. Use this guide for future page revisions alongside the maintenance instructions in [README.md](README.md). It records the homepage's agreed design language; secondary pages still need individual adoption and rendered checks.

## Design principles

- **Shared rhythm, distinct layouts.** Keep typography, spacing, colors, borders, and interactions coherent. Choose the presentation around the content: a research direction, usable course, publication, and career milestone should not all become the same card.
- **Put the substance first.** A short introduction leads directly to the work. Avoid stacking a large icon, title, lead, rule, and another introduction before the first useful item.
- **Tighten structure before type.** Remove repeated explanations, redundant links, and oversized empty containers. Preserve readable body text and breathing room between different ideas.
- **Prefer compact lists for short records.** Use bullet-style entries when a title, date, venue, and a few links are enough. Keep metadata together and resources beside the detail toggle; put optional descriptions and context behind a native disclosure. Avoid giving every short entry its own padded card or a separate date column. Tighten spacing and structure without shrinking readable type or crowding interactive targets. Preserve the design character through grouped panels, subtle color washes, borders, and section accents. For Talks & Posters, aim for two lines per entry: title, then date with location beside it, type, venue, resources, and Details. Let long content wrap naturally on narrow screens. Hamza requested this approach on 24 October 2026.
- **Make the next step clear.** Give an item one obvious destination; add compact secondary resources only where they serve a different need.
- **Keep the person and the evidence.** Preserve the personal voice, pronunciation/pronouns, Sfax–Montréal path, accurate roles, and collaborative attribution. Decorative treatments must not imply results, rankings, or impact.
- **Keep personal photo captions contextual.** Describe the event, activity, location, or date without “photo from my recap” source wording. Hamza confirmed rights to these photos on 26 October 2026. Keep source provenance in maintenance documents; recap links can remain as event resources.

## Color and surfaces

Use shared CSS variables rather than duplicating hex values in page styles. Definitions live in [Bookshop color settings](component-library/shared/styles/0-settings/_B_color-scheme.scss), exposed through the [base styles](component-library/shared/styles/2-base/_base.scss).

| Token | Value | Role |
| --- | --- | --- |
| `--color-bg` | `#f2f6ff` | Page canvas |
| `--color-surface` | `#ffffff` | Main surfaces |
| `--color-text` | `#110e38` | Titles and body text |
| `--color-muted` | `#536176` | Supporting text and metadata |
| `--color-rule` | `#cfd8e6` | Thin separators and card outlines |
| `--color-primary` | `#006b78` | Links and primary buttons; hover `#004f5b` |
| `--color-secondary`, `--color-focus` | `#003687` | Navy accents and focus outlines |
| `--color-accent` | `#1495a7` | Decorative teal marks |
| `--color-accent-surface` | `#e3f5f4` | Pale teal wash |
| `--color-secondary-surface` | `#e7edf7` | Pale navy wash |
| `--color-warm-accent` | `#B85C4A` | Decorative terracotta rules/marks |
| `--color-warm-surface` | `#FFF0E8` | Subtle peach wash |
| `--color-ochre-accent` | `#96702E` | Decorative ochre details |
| `--color-cream-surface` | `#FBF4E6` | Cream notes and washes |
| `--color-control-border` | `#718198` | Boundaries that identify controls |

White remains the base. Pale washes, restrained gradients, thin colored edges, and small illustration fields provide variation. Warm surfaces are allowed on teaching/community/award treatments; they are not restricted to icon backgrounds. Keep text ink/navy and interactive text dark teal. Terracotta is decorative, not normal-size text on peach or white. Never use color alone to distinguish a category or selection.

Use 1 px outlines and separators, with occasional 2–3 px accent edges. Prefer the shared 8 px compact and 14 px main radii. Keep shadows subtle; do not give every record a raised tile treatment.

## Typography and spacing

Use Inter and the established 400/500/600/700 weights. The following are reference roles, not a mandate to give every page the hero's scale.

| Role | Homepage reference | Adoption rule |
| --- | --- | --- |
| Hero greeting | 32–42 px, 700, line-height 1.15 | Reserve for the main welcome |
| Section heading | 28 px; 24 px at ≤1024 px, 700 | Keep compact headings above useful content |
| Card/record title | 17–20 px, 700 | Long scholarly titles need their own responsive measure |
| Main prose | 16 px, line-height about 1.65 | Keep comfortable reading width |
| Short preview summary | 14–15.4 px, line-height 1.6–1.65 | Use for concise supporting copy, not whole essays |
| Metadata | About 12.5–14 px, muted | Role, venue, date, status at one level |
| Section action | 14 px, 600 | Clear verb and destination |

Use the shared spacing scale: **4, 8, 12, 16, 24, 32, 48, 64, 96 px**. The general content width is 1180 px, with a 760 px reading measure for prose. Preserve 24 px desktop and 16 px narrow-screen gutters.

- Home's section padding is already reduced by 25%: `48 × .75 = 36 px` per side. Do not apply another blanket 25% reduction. Use this compact rhythm when adapting other pages, with room for their content hierarchy.
- Normal card padding and close grid gaps are 16 px; larger group gaps are 24 px. Research previews use 20 px padding; the compact spotlight uses 12 px.
- Put role, organization/venue, and date together where practical. Avoid separate labels and rows for information that reads naturally on one line.
- Use natural content height. Align paired section footers where the comparison benefits from it, without stretching every archive record to match its longest neighbor.
- Titles link in ink, changing to teal with an underline on hover/focus. Preserve visible 3 px navy focus outlines with 3 px offset.

## Reusable presentation patterns

Reuse the structural idea as well as the shading. Choose a pattern for the reader's task rather than copying an entire homepage section.

| Pattern | Accepted Home treatment | Useful elsewhere |
| --- | --- | --- |
| Research directions | Three lightly washed cards, small abstract marks, thin colored top edges; teal, navy, cream | Stable topic overviews with deeper question/approach sections below |
| Publication previews | Quiet white cards, contained figure, title, takeaway, one keyword row | Selected papers; complete archive records need more metadata and resources |
| Teaching feature | Photograph and caption beside two compact warm-edged resource cards | One useful entry resource beside complementary courses/workshops |
| Software previews | Linked package name, concise purpose, direct Documentation and Code links | Compact Home cards reuse the approved package purposes; omit repeated roles and decorative diagrams |
| Journey | Teal frame, institutional marks, compact native disclosures | Chronology with optional detail, keeping overlapping roles explicit |
| News | Connected ochre timeline, compact icons and dates, bounded recent feed | Chronological updates; full archive retains filters and all records |
| Awards | Warm note-like entries, small date labels, clear destinations | Compact chronological records, with contextual links to the work they supported |
| Talks | Navy-washed rows with title and a shared type/venue/date/resource line | Material-first lists of presentations |
| Community | Larger warm feature plus smaller individually surfaced contributions | Sustained responsibilities before shorter historical service |
| Editorial chapter mastheads & photo captions *(adopted from Community, 27–28 Nov 2026)* | Colored chapter dots paired with sentence-case year-range stamps (`2024–present`, `2022–2026`, `2018–2023`); two-line `Place · Date` + muted caption under unboxed full-frame photos; optional framed 3-photo contact sheet reserved for photo-led openings | Unifying visual motifs that can be adopted selectively on upcoming pages (Research, About) and light polish passes on earlier pages without erasing each page’s distinct layout identity |
| Community detail-page grammar *(established across all six Community subpages, 28 Nov 2026)* | Balanced opening spread (`1fr` intro + hairline jump bar beside `300–390px` full-frame lead photo), `2px` major section dividers paired with `4px` colored vertical `h2` bars (distinct from `1px` internal rules), timeless *Looking back* / reflection washes, and proportional full-frame gallery rows (`height: auto`, `aspectDiff: 0`) where mixed aspect ratios align level top-to-bottom | Reusable blueprint for photo-rich event or project stories without boxing or cropping photography |
| Open invitation | Quiet teal edge/wash, concise invitation, one Contact action | Page endings where contact is a meaningful next step |

The homepage's activity columns use **1 : 1.65 : 1** for path/news/awards and stack at ≤1024 px. Talks and community use two equal columns with aligned footers and stack at ≤900 px. This deliberate balance is not a requirement for equal-height cards across the full archives. Avoid shortest-column masonry for chronological records. At Hamza's request, the awards archive staggers alternating desktop cards while preserving chronological DOM order and descending start positions; see [Awards](docs/AWARDS.md#layout).

## Copy, titles, and resources

- Keep introductions short and specific. Avoid repeating the heading in the first sentence or generic openings such as “I share work…” and “I help connect…”. Let Research/About develop what Home introduces.
- Describe the question, verified contribution, and useful output in natural prose. Do not make every item a repeated labeled form.
- Use clear actions with verbs: “View courses & workshops,” “View poster,” “Browse news archive,” “Read documentation.” Avoid vague “Explore this…” links when the destination can be named.
- Keep full official study titles and author order in canonical records. Home publication titles may visually clamp to two lines with ellipsis; reveal the full title on keyboard focus or hover, retain full link text, and keep a direct link to the paper. Apply the same focus/hover access to clamped Home talk titles. Do not replace a study's title with a marketing summary.
- Publication resource rows use one “Read paper” destination for the latest available version, followed by Code and Cite where available. Set `read_url` when the default published DOI/repository choice needs an override. Show distinct resources such as Tutorial, Project, and Zenodo directly in the same wrapping row; do not repeat Paper, DOI, arXiv, PDF, or a separate BibTeX action for the same work. Cite downloads a generated BibTeX file without JavaScript.
- The Publications archive uses titles, metadata, and expandable abstracts; do not add editorial summary sentences to its records. Use dedicated preview fields such as `home_summary` for concise Home copy. Keep canonical abstracts, titles, keywords, dates, and roles intact.
- Paper titles link directly to the paper throughout the site. Figure thumbnails open a native dialog with a complete image, caption, credits, and full-size link; preserve Escape/Close/backdrop dismissal and focus restoration. Former detail URLs redirect to the paper, without keeping duplicate detail content.
- Archive rows keep ink titles, muted metadata, light separators, and a small navy year mark. On phones, only the figure and title share columns; authors and actions span the full row. Expanded abstracts use a quiet navy wash without changing the row's horizontal alignment. Keep Keywords wider than Reset on small screens, with each dropdown matching its trigger width. Let the shared footer supply the closing gap.
- Home publication keywords occupy one horizontally scrollable row. “CNNs” is a Home abbreviation; full publication pages retain “Convolutional neural networks.” Do not hide essential information in a tooltip alone.
- Put talk resources beside type/venue/date when space allows. Omit unavailable resources and redundant buttons. Full teaching pages should explain the starting point and prerequisites where verified, without forcing a “For” row into every preview.
- Preserve exact status, currency, date precision, institutional names, and distinctions between personal awards, organizational awards, and event funding. Do not infer contribution from author order.

Topic names, aliases, abbreviations, and hierarchy now come from `site/_data/topics.yml`; use the [shared topic guide](docs/TOPICS.md) when adding or displaying keywords. Keep direct display tags compact and use ancestor-expanded IDs for filtering. Do not introduce local spelling replacements or independent topic lists.

## Accepted Home details to preserve

These are specific decisions, not patterns to impose on all pages.

- **Research:** three enduring directions—Neural dynamics & cognition; Representations in brains & AI; Computational methods for M/EEG—with a confirmed `2 / 3 / 3` project mapping (`Clinical questions & EEG` connects to `02` for what representations encode and `03` for evaluation/generalization, while `01` covers dynamic decision-making, brain states, and ADHD within the PhD). Software remains separately presented. Preserve the visible conceptual Venn map on Research and the many-to-many connections.
- **Hero:** the greeting/research/degree/affiliation frame is followed by actions and supporting prose. On desktop the compact portrait/spotlight group aligns at its bottom with the final introduction line using `align-self: end`. Portrait maximum is 260 px desktop and 208 px mobile. Spotlight stays at natural height with 12 px padding; do not stretch it or the photo to fill the left column. Mobile shows the complete introduction before the visual group.
- **Spotlight:** styling is part of the shared language; existing content, full titles, and rotation behavior remain as agreed. Earlier proposals to change its content/rotation were disregarded and should not return as unfinished work.
- **News:** show the latest ten records, selected automatically at build time, inside a fixed scroll area (480 px desktop, 420 px small screens). Keep the connecting line and lightweight icons. The archive holds all news. “Browse news archive” and the scroll cue have separate purposes.
- **Alignment:** activity footer links share a desktop baseline. Talks/community bodies and their footer links form a balanced pair. Preserve natural stacking on narrow screens.
- **Closing:** “Let’s talk” welcomes questions, ideas, and a hello—not only collaboration requests. Keep one clear Contact action.

## Accepted Software page — 24 October 2026

Use “Tools I developed” for the primary collection: CoCo-PiPe and MNE-Denoise appear together in two desktop columns, with Coord2Region in a compact row beneath. Lead with the software names, then concise purposes and resource links. Keep capabilities and method examples subordinate to the names; separate CoCo-PiPe’s dimensionality reduction and state-space analysis, and describe MNE-Denoise through cleaning targets and representative methods. Omit repeated role, language, and release-stage labels. Coord2Region’s sentence and resources share one desktop row and wrap naturally on smaller screens.

Each package has a native “Research & updates” dropdown beside its resource links. The label stays in place when opened; the panel drops below the resource row without shifting surrounding content. Keep research, talk, and news links associated with the relevant package, and constrain panels to the available width.

“Other open-source contributions” uses simple rows: linked package name, one sentence describing the package, and an explicit Code link. Do not restore personal contribution summaries, PR lists, role labels, or status dates to this overview. Preserve precise attribution and historical evidence in the canonical data.

Home keeps three compact previews in the same order: CoCo-PiPe, MNE-Denoise, Coord2Region. Titles link to their Software-page anchors; approved purposes, Documentation, and Code links provide the preview. Preserve the existing Hero and Spotlight behavior. Structure, content ownership, and sampled checks are recorded in the [Software handoff](docs/SOFTWARE.md).

## Shared navigation and interactions

Reuse the existing shared header and footer rather than recreating them per page.

- The decorative neural-trajectory SVG sits beside the name as HTML text. Logo size is 48 px, 40 px at the narrowest width. Both name and logo lead Home.
- Primary navigation: Research, Publications, Software, Teaching, About. “More” contains Talks & posters, Community & service, Awards & scholarships, News. GitHub, Google Scholar, CV (PDF), and Contact stay directly visible on desktop and mobile.
- Keep active parent states on project details. Add local parent/back links where useful; header highlighting does not replace a return route.
- Preserve skip navigation, mobile focus containment, background inertness, Escape handling, focus restoration, and the no-JavaScript fallback. The mobile menu boundary is 1024/1025 px.
- Footer social links are text-labeled, including ORCID. Keep labels consistent with the header.
- Back to top remains available in the footer at every width. The floating 44 px control appears only at ≥1400 px after a viewport of scrolling, in the empty gutter. Preserve focus transfer and reduced-motion behavior.

## Responsive and accessible adoption

Let content determine wrapping and stacking. Do not force desktop line counts onto mobile or use fixed heights to conceal overflow. Home's four-line research copy is an editorial desktop target, not permission to clip text.

Use 44 px targets for principal buttons, menu/spotlight controls, and back to top. Compact resource links may remain inline; check their spacing and target-size requirements in context. Preserve semantic headings, meaningful link names, decorative SVG hiding, accurate photo alternatives, and keyboard-visible focus. Whole-card links must not contain nested interactive controls.

Contain scientific figures without cropping panels; retain captions and a full-resolution destination. Keep intrinsic image dimensions, responsive sources where useful, and lazy loading for below-fold images. Preserve ordinary scrolling, usable no-JavaScript content, and reduced-motion support. Do not add autoplay or scroll effects merely to make a page feel more designed.

## Page patterns and remaining revisions

Planning reconciled through 30 November 2026. All page families—including Community (overview and six detail pages), News, About, and Research (index and five project pages)—are complete for design review. Community’s current inventory is 35 canonical activity anchors (including `#peer-review`) and 90 images across seven routes (16 on Neuro-AI). The earlier Community responsive/enlargement/no-JavaScript sweep and latest native Chrome samples are distinguished in the [completion audit](docs/COMMUNITY.md#completion-audit--28-november-2026). Safari text-only enlargement, comprehensive screen-reader, and physical-device checks remain in the separate site-wide queue. Previously accepted pages remain closed following Hamza’s confirmed follow-up pass. This table records accepted patterns and guidance for future edits, not unfinished tasks; use [the remaining review](WEBSITE_REVIEW.md) and [current handoff](docs/SESSION-HANDOFF-2026-10-27.md) for the remaining site-wide queue.

| Page family | Pattern to preserve or apply |
| --- | --- |
| Research (completed 30 Nov 2026) | Opening research-question lead and two-row jump bar beside a *Current focus* ledger sharing the exact `minmax(0, 1.18fr) minmax(0, 1fr)` tracks of the three direction spreads below (`2 / 3 / 3` project mapping, Direction `02` on what representations encode, Direction `03` on evaluation and generalization, full-width 3-column *Key papers* strips, and full-frame scientific figures opening a native `<dialog>` enlarged preview with full-size link and no-JS fallback). Interactive conceptual Venn map explicitly notes conceptual grouping, pairs a visible `Project` / `Shared method` key with a status + `44px` reset bar positioned above the diagram at `≤1040px`, uses `pushState`/`popstate` + toggle-off + `Escape`, syncs a live filter banner on `#research-projects`, and places every pill cleanly inside its exact Venn intersection on desktop and `320px` mobile. |
| Project details (completed 30 Nov 2026) | Box-free opening (breadcrumb + status + review date, `h1`, left-ruled guiding question, hairline jump bar) beside a sticky *In this work* dossier surfacing verified personal contributions, roles, collaborators, methods, direction pills, and map links; explanatory schematics where helpful; clickable full-frame figures opening the native enlarged preview with paired `image`/`image_alt` metadata; grouped related papers where broad; concise connections; and a closing teal Contact bar. |
| Publications | Compact filters and scannable records; titles open papers directly, figures open enlarged previews, and citations remain accessible |
| Teaching | A full-width crash-course entry above a half-width PCA feature and five separate resource cards (Foundation models spans the right column above paired practicals beside two stacked AI resources; RSA spans the column below with a teaching photo, using subtle navy, cream, teal, and white surfaces), stacking on smaller screens without an M/EEG-versus-AI split. The PCA animation plays once on opening, unless reduced motion is requested; quiet university rows, a warm summer-school panel, compact open workshop entries with grouped metadata, one teaching-contribution sentence, and a single link to materials, and a separate mentoring roster. Connect materials to teaching through shared data; see [Teaching](docs/TEACHING.md). |
| About (completed 30 Nov 2026) | Two-column desktop layout with proportional tracks (`minmax(0, 1.12fr) minmax(380px, 1fr)`, stacking at `≤960px`): personal trajectory and concise *Open science, teaching & community* items on the left; complete academic dossier card on the right (portrait, quick facts, CV button with manifest build date, Contact, *Research roles & collaborations*, *Education & diplomas*, *Coursework & study projects* with 13 repos, and reusable *Short bio* with Copy bio). `about-profile.html` places profile essentials immediately below the opening lead at `≤960px` and in the sidebar on desktop without JS reordering. Additional roles, pre-university education, and coursework use unboxed inline extends (`Show less ▴`, fully visible without JS) with unified `54px` amber year columns. Below the divider, *Land acknowledgment* pairs beside *Interviews & conversations*, followed by full-width *Rejections & setbacks* and the closing teal Contact bar. |
| Awards | Use compact cards with navy scholarship, teal travel-support, and gold distinction accents. Stagger alternating desktop cards in chronological order; stack at ≤900 px. Keep images beside descriptions, captions below both, and one News link per award. Current behavior and maintenance are documented in the [Awards handoff](docs/AWARDS.md). |
| Talks & posters | Five compact bullet lists: Talks, Lectures, Posters, Panels, Other presentations. Each section retains a rounded frame, colored edge, and softly washed heading. Full titles lead; dates, locations, type, venue, materials, and the native Details toggle share the second line where space permits. Keep locations beside dates and allow natural wrapping on narrow screens. Details uses Software’s floating dropdown treatment: a stationary label, rounded bordered panel with a subtle shadow, no internal top divider, and no displacement of surrounding entries. Group all presentation disclosures so opening one closes the previously open entry, including across sections. Keep title-slide images in Details without redundant title-slide text links. Use compact entries without separate record cards or a date gutter. Keep poster lightning talks with their posters and workshops on Teaching. See the [presentation handoff](docs/PRESENTATIONS.md) for content and checks. |
| Community | Photo-first editorial spread aligned with the site’s flat token system (`17px` entry titles, `13px` metadata/captions, `2px` chapter dividers, semibold non-underlined `<details>` with unboxed left-ruled panels, `var(--color-primary)` `:target` outlines, `scroll-margin-top: 24px` section anchors, `@media (pointer: coarse)` `44px` touch links) across three recent-first chapters (**Teaching, open science & AI responsibility 2024–present**, **Neuro-AI in Québec 2022–2026**, **Tech, AI & outreach in Tunisia 2018–2023**). Open with a marked heading, Teaching-aligned single-row chapter bar (including “Start in 2018”), and a framed 3-photo full-frame contact sheet (`Paris · Aug 2026` teal, `Montréal · Dec 2022` MAIN Careers Panel navy, `Rimel, Tunisia · Oct 2019` terracotta). Keep chapter photographs unboxed directly on the canvas with two-line `Place · Date` + caption below; equalize Hack for Earth, Smart Green Makeathons, and IndabaX Tunisia as alternating `320px`-photo rows; pair Conferences with Panels & community events (including MAIN 2026); keep Indigenous collaboration text-led and linked to canonical About/Teaching details; end with the canonical single-line teal open invitation. Preserve all six detail-page destinations and all 35 canonical activity anchors outside disclosures. Layout and verification: [Community](docs/COMMUNITY.md#unified-detail-page-redesign-and-final-verification--28-november-2026). |
| Community detail pages (6 subpages) | Unified layout grammar across `/community/neuroai/`, `/community/hack-for-earth/`, `/community/indabax-tunisia/`, `/community/smart-green-makeathons/`, `/community/technology-entrepreneurship/`, and `/community/ieee-supcom/`: back link to `/community/#<section>`, balanced opening spread (`1fr` intro + hairline jump bar beside `300–390px` full-frame lead photo), `2px` major section splits paired with `4px` colored `h2` bars (navy for Neuro-AI, warm terracotta for Tunisia pages), timeless *Looking back* / reflection washes, and proportional full-frame galleries (`height: auto`, `aspectDiff: 0`) where mixed ratios align level top-to-bottom. Neuro-AI opens with Panels, followed by three grouped MAIN cards with official edition artwork, CuttingEEG, UNIQUE Student Affairs Committee, Symposia & student gatherings, and Other community events. [Community guide](docs/COMMUNITY.md#unified-detail-page-redesign-and-final-verification--28-november-2026) and [Neuro-AI notes](docs/NEUROAI-COMMUNITY.md). |
| News (completed 29 Nov 2026) | Compact ochre timeline; shareable filters, mobile category disclosure, pagination focus and stable anchors. Old story URLs are intentionally removed, with no redirects or replacement pages. |
| Contact | Short open invitation; email as the primary action in a quiet teal panel, optional Copy email with visible feedback, and secondary profile links. Keep the location separate from the clearly labeled territory link. Preserve the invitation to students and people navigating academia, with prose constrained to a comfortable measure. Current revision and checks: [Contact](docs/CONTACT.md). |

This table guides design adoption. Factual additions and unresolved editorial proposals still need their own verification and discussion.

## Source ownership and implementation checks

| Concern | Source |
| --- | --- |
| Shared colors and base tokens | `component-library/shared/styles/0-settings/`, `component-library/shared/styles/2-base/` |
| Decorative marks | `component-library/shared/jekyll/visual-icon.jekyll.html`, `component-library/shared/styles/3-modules/_visual-icons.scss` |
| Home integration and accepted refinements | `site/assets/_home-sections.scss`, `site/assets/_home-activity.scss`, `site/assets/_home-engagement.scss` |
| Shared visual baseline and secondary pages | `site/assets/_visual-system.scss`, `site/assets/_secondary-pages.scss` |
| Header/footer | `site/_includes/header.html`, `site/_includes/footer.html`, `site/assets/_site-header.scss`, `component-library/shared/styles/3-modules/_footer.scss` |
| Navigation data and behavior | `site/_data/navigation.yml`, `site/js/common.js` |
| Reusable page components | `component-library/components/` |
| Canonical content | `site/_data/`, collection directories configured in `site/_config.yml` |

Edit the owning component or style block; avoid accumulating late overrides for each revision. Keep Home-specific selectors scoped. Extract a shared pattern when another page truly needs it, retaining content-specific differences.

For implementation changes, run the relevant checks in [README.md](README.md), then inspect the rendered page at 320, 390, 768, 1024, and 1440 px. Check keyboard focus, 200% text enlargement, 400% zoom, wrapping, title/resource access, reduced motion, and no-JavaScript behavior where relevant. Source/build checks do not establish rendered accessibility. Record outstanding checks honestly; prune completed review findings after agreement instead of keeping a resolved-work log.

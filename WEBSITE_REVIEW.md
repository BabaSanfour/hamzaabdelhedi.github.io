# Website review — remaining work

Planning updated: 30 November 2026, following completion and verification of `/community/` (overview and six detail pages), `/updates/`, `/about/`, and `/research/` (index and all five project detail pages). Original browser review: 8–9 October 2026. Page-specific 26–30 November checks are documented separately. Hamza also confirmed the follow-up pass on previously closed pages complete; retain their closed status.

Keep unresolved findings only. Remove a finding and its plan references once Hamza agrees it is finished; do not retain completion logs or superseded proposals. Accepted design decisions belong in [DESIGN_GUIDE.md](DESIGN_GUIDE.md), and build/content maintenance belongs in [README.md](README.md).

The homepage design is the reference for future page revisions. Home, Awards, and Publications have completed the sampled checks in [Home and Awards QA](docs/HOME-AWARDS-QA.md) and [Publications QA](docs/PUBLICATIONS-QA.md), with no remaining defect from those samples. Broader accessibility coverage remains under A11Y-05. The findings below are proposals for discussion. **Do not start or change the next page without Hamza’s explicit confirmation.**

## Evidence and scope

Original browser observations date from 8–9 October; planning is reconciled through 30 November. Later page-specific implementation and QA notes take precedence over those observations. Historical findings need rechecking before implementation. Evidence labels distinguish rendered samples from source/content review; this cleanup is not a new browser audit. Build and automated checks do not establish deployment, visual quality, or assistive-technology conformance. Use the [current handoff](docs/SESSION-HANDOFF-2026-10-27.md) for completed scope and deferred content; keep this file focused on remaining work.

**P1** materially obstructs understanding or use; **P2** improves clarity/usability; **P3** is polish. The review covers the Jekyll/Bookshop pages, project details, historical stories, and tag templates. It does not independently validate scientific claims, publication status, or the availability/permissions of every external resource.

## About — `/about/`

**Completed and verified locally (30 November 2026):** `/about/` is redesigned and closed for design review (`ABOUT-01`–`ABOUT-09` and `CV-01` resolved). Desktop uses proportional tracks (`minmax(0, 1.12fr) minmax(380px, 1fr)`) pairing the personal trajectory and concise *Open science, teaching & community* items on the left with the complete academic dossier sidebar on the right (portrait, quick facts, manifest-backed CV build date via `site/_plugins/cv_manifest.rb`, Contact, *Research roles & collaborations*, *Education & diplomas*, *Coursework & study projects* with all 13 preserved repositories in `site/_data/coursework_projects.yml`, and reusable *Short bio* with one-click Copy bio). At `≤960px`, `about-profile.html` places profile essentials immediately after the opening lead without duplicated visible copies or JS reordering. Below the divider, *Land acknowledgment* sits beside *Interviews & conversations*, followed by full-width *Rejections & setbacks* and the closing Contact bar. Verified with a production build, `179` connections / `227` records, `39` HTML files (`0` warnings), `git diff --check`, and headless Chrome across `320`–`1440px` and `200%` zoom (`0px` overflow, `0` failed requests, `1420px` vs. `1407px` desktop column heights, working Copy bio and deep-link disclosure expansion).

**Optional content follow-ups (non-blocking):**
- Add concise, verified “what I did” details under each featured role in **Research roles & collaborations** from `_cv-src/experience.tex` (for example, Abundant Intelligences AI Lab pods/workshops/compute infrastructure, CoCoLab RAC allocation and pipelines, and CHU Sainte-Justine ~1,300 pediatric EEG curation).
- Populate **Rejections & setbacks** (`#about-failures`) with specific notes and lessons over time; it remains full-width so future entries will not affect the upper two-column balance.

**Site-wide consistency & cleanup pass (completed 30 November 2026):** standardized terminology across linked pages (`M/EEG`, `CoCoLab`, Spotlight metadata separators, `general_settings.yml` share image) while preserving official publication/event titles, Indigenous naming, and shared credit; removed dead code and ~19 MB of unused assets (`PERF-03` resolved by deleting unused `CoCo_Lab.jpg`, orphaned `/images/confs/`, rejected blurred IoT copies, unused logos/thumbnails, `activity-record.html`, unused `home-more` Bookshop component, ~250 lines of dead CSS, obsolete Research drafts, and temporary photo-selection previews); excluded all `images/**/README.md` files from `_site/` via `_config.yml`. Verified with production build, `npm run bookshop-live`, `validate-topics.rb` (`92` terms / `127` records), `test-topic-taxonomy.rb` (`7` runs / `49` assertions), `30/30` Node unit tests, all `10` JS syntax checks, `181` bidirectional connections / `227` records, `39` HTML files (`0` warnings, `0` leaked READMEs), and a 24-route headless Chrome sweep at `320px` and `1440px` (`0` overflow, `0` broken images, `0` local 404s, `0` JS errors).

## Research index and five project pages — `/research/` & `/project/*.html`

**Completed and verified locally (30 November 2026):** `/research/` and all five project detail pages (`dynamic-decision-making`, `face-familiarity`, `brain-states-and-cognition`, `pediatric-clinical-eeg`, and `eeg-meg-foundation-models`) are refined and closed for design review (`RES-02`–`RES-04`, `ID-03`, `PROJ-01`–`PROJ-13`, `TYPE-01`, and `SEO-01` resolved).

- **Research index (`/research/`):** opens with a concise research-question lead and two-row jump bar (`01 Dynamics & cognition`, `02 Brains & AI`, `03 M/EEG methods`; `Methods map ↓`, `5 projects ↓`) beside a *Current focus* ledger aligned to the same `minmax(0, 1.18fr) minmax(0, 1fr)` grid tracks as the direction figures below. The three directions preserve the accepted scientific framing with a confirmed `2 / 3 / 3` project mapping (`Clinical questions & EEG` in `02 + 03`), distinct non-overlapping questions (Direction `02` on what representations encode; Direction `03` on evaluation and generalization), full-width 3-column *Key papers* strips, and full-frame scientific figures that open an enlarged native `<dialog>` preview (`1600px` WebP / vector SVG) with full-size link and no-JS fallback.
- **Interactive conceptual map (`#research-explorer`):** states directly that overlapping regions group shared methods conceptually rather than showing measured similarities, distinguishes `Project` vs. `Shared method` controls in a visible key, places the live count and `44px` `All connections ↺` reset bar above the diagram at `≤1040px`, uses `history.pushState` with `popstate` restoration, toggle-off, and `Escape` reset, syncs a live filter banner onto `#research-projects`, and places every project and method pill inside its exact Venn intersection on both desktop (`1440px`) and mobile (`320px`) with zero overlaps.
- **Five project detail pages:** share a box-free opening (breadcrumb + status + review date, `h1`, left-ruled guiding question, hairline jump bar) beside a sticky *In this work* dossier surfacing verified personal contributions, roles, collaborators, methods, and direction/map links, plus explanatory schematics (`dynamic-decision-making`, `pediatric-clinical-eeg`), clickable enlarged figures with paired `image`/`image_alt` metadata (`face-familiarity`, `eeg-meg-foundation-models`), explicit pediatric vs. separate adult cognitive-decline headings, flat ruled *Code & tools* rows (zero orphan cards across 2, 3, or 5 entries), reverse-chronological *Related papers* (grouped into `Reviews & roadmaps`, `Evaluation & benchmarks`, and `Reusable tools` on `eeg-meg-foundation-models`), equal-column *Where this connects* tiles, grouped chronological *Related activity* (`project-connected-work.html` showing venue/date context for talks & posters, mentoring & teaching, compact funding chips, and updates), and closing teal Contact bars.
- **Verification (30 November):** production build, `validate-content-links.rb` (`181` bidirectional connections, `227` records), `validate-site-output.rb _site` (`39` HTML files, `0` warnings), `node --check site/js/research.js`, `git diff --check`, and headless Chrome audit across all six routes (`320`–`1440px`, `200%` zoom, interactive map + `history.back()` + `Escape`, figure dialog open/close, ellipse-containment check, lower-section visual review across all five project pages, and no-JS fallback). Comprehensive Safari text-only enlargement, screen-reader, and physical-device coverage remains in **A11Y-05**.

## Community and service — `/community/`

**Completed and verified locally (28 November 2026):** `/community/` and all six dedicated subpages (`/community/neuroai/`, `/community/hack-for-earth/`, `/community/indabax-tunisia/`, `/community/smart-green-makeathons/`, `/community/technology-entrepreneurship/`, and `/community/ieee-supcom/`) are redesigned, language-checked, and verified across 320–1440px, 200% text enlargement, 320px / 400%-zoom reflow, keyboard anchor jumps, full-image links, and no-JavaScript mode (including native `<details>` disclosures and the then-current 89 full-frame images). The latest inventory is 90 images after the MAIN 2026 panel-photo addition; fresh checks and their limits are recorded in the [completion audit](docs/COMMUNITY.md#completion-audit--28-november-2026). Full details, verified attributions, and optional non-blocking follow-ups live in [Community guide](docs/COMMUNITY.md#current-status-and-remaining-work--26-november-2026) and [Neuro-AI notes](docs/NEUROAI-COMMUNITY.md). Comprehensive Safari text-only enlargement, screen-reader, and physical-device coverage remains in **A11Y-05**.

## News and updates — `/updates/`

**Completed and verified locally (29 November 2026):** `/updates/` now uses a compact ochre-topped dispatch ledger with Search, Year filter, 8 color-coded category pills (collapsible on mobile so the first update stays above the fold at `320px` and `390px`), explicit active-topic indicator for non-pill `?category=` links, numbered client-side pagination with deliberate keyboard focus management, and stale-query anchor cleanup (**NEWS-01**, **NEWS-02**, **NEWS-04**, **NEWS-05** resolved). All 15 old story URLs, separate story content, and tag archives are intentionally removed at Hamza’s request, without redirects or replacement pages. `updates.yml` is the single canonical News archive.

**Verification (29 November):** production build, 9 News tests, 179 connections / 224 records, and generated-output checks (39 HTML files, zero output-validator warnings) pass. No legacy story pages are generated. See the [current handoff](docs/SESSION-HANDOFF-2026-10-27.md#news-completion-verification--29-november-2026).

## CV — `/assets/files/Hamza_Abdelhedi_CV.pdf`

**Completed and synced (30 November 2026):** intended `_cv-src` updates (2026 publications, presentations, and panel moderation) were pushed to `BabaSanfour/cv-latex` `main` (`0477b43373be`), the CV PDF was freshly compiled (`6 pages`, `154,330 bytes`), About reads the manifest build month automatically via `site/_plugins/cv_manifest.rb` (`CV-01` resolved), and strict provenance validation `ruby scripts/validate-site-output.rb --cv-source _cv-src _site` passes (`CV-02` resolved). The full CV has not undergone a separate editorial/PDF-accessibility audit.

## Responsive layout, scrolling, and keyboard experience

**Original test environment (8–9 October):** native Chrome desktop; DevTools responsive preview at 390 CSS pixels wide and approximately 709 pixels high, with additional 320-pixel layout and 1200-pixel breakpoint checks. This is browser emulation, not physical iOS/Android testing.

### Motion, focus, and reading comfort

**Scheduling agreed on 22 October 2026:** defer Safari text-only enlargement, physical-device testing, and comprehensive screen-reader testing until all page revisions are finished. Keep these checks open for the final site-wide pass.

**A11Y-05 — validation target:** complete comprehensive screen-reader and physical touch-device testing, including mobile-menu focus wrapping, More, Escape/restoration, breakpoint changes, and no-JavaScript navigation. Browser keyboard and fallback samples for Home/Awards and Publications already passed; see [Home and Awards QA](docs/HOME-AWARDS-QA.md) and [Publications QA](docs/PUBLICATIONS-QA.md). Publications passed Chrome 200%/400% page zoom, but Safari text-only enlargement remains unverified because its controls were disabled during automation. Complete that check and extend enlarged-text/zoom checks to remaining revised pages. A 320-pixel preview alone does not establish full zoom/reflow conformance. Use W3C’s [Reflow guidance](https://www.w3.org/WAI/WCAG22/Understanding/reflow.html) and assess icon links, map controls, and grouped actions against [Target Size (Minimum)](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html), including applicable spacing exceptions.

## Technical quality, performance opportunities, and discovery

### Asset and dependency maintenance

**PERF-04 — P3:** the head loads Inter from Google Fonts with `display=swap` and an Ionicons stylesheet from unpkg. Prefer a small set of existing SVG icons for the limited icon needs if it simplifies dependencies. Consider self-hosted/subset fonts only after measuring the actual request cost. (`PERF-03` resolved on 30 November: unused `CoCo_Lab.jpg` and ~15 MB of other orphaned/rejected images were removed, and internal `images/**/README.md` files are excluded from `_site/`.)

**TECH-01 — P3:** production build deprecation warnings concern Sass `@import` and Ruby library dependencies. Schedule maintenance without treating it as a current user-facing failure. A design revision does not require a framework migration.

## Prioritized remaining work

All page revisions, site-wide terminology/linked-copy standardization, dead-code/asset cleanup, and CV synchronization (`CV-02`) are complete. Remaining post-release items:

| Order | Work package | Findings | Acceptance criteria |
| --- | --- | --- | --- |
| 1 | Site-wide assistive-technology & device QA | A11Y-05 | Safari text-only enlargement, screen-reader, and physical touch-device coverage recorded |
| 2 | Optional maintenance | PERF-04, TECH-01 | Font/icon dependency cleanup and Sass `@import` / Ruby library deprecation updates scheduled when convenient |

## Coverage limits and deployment readiness

The 30 November 2026 production build passed `npm run bookshop-live`, `validate-topics.rb` (`92` terms, `127` records), `test-topic-taxonomy.rb` (`7` runs, `49` assertions), `30/30` Node unit tests, all `10` JS syntax checks, `validate-content-links.rb` (`181` bidirectional connections, `227` records), strict `validate-site-output.rb --cv-source _cv-src _site` (`39` HTML files, `0` warnings, `0` leaked image `README.md` files, synced CV `0477b43373be`), `git diff --check`, and a 24-route headless Chrome sweep at `320px` and `1440px` (`0` overflow, `0` broken images, `0` local 404s, `0` JS errors). Earlier page-specific checks are recorded in [Home and Awards QA](docs/HOME-AWARDS-QA.md), [Publications QA](docs/PUBLICATIONS-QA.md), [Community guide](docs/COMMUNITY.md), and the [current handoff](docs/SESSION-HANDOFF-2026-10-27.md).

No field performance measurements, physical-device tests, comprehensive screen-reader audit, or full CV editorial/accessibility audit have been completed.

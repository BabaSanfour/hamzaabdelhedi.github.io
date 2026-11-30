# Hamza Abdelhedi — Personal Website

Personal website of **Hamza Abdelhedi**, a computational neuroscience researcher studying neural dynamics and cognition, representations in brains and AI, and computational methods for M/EEG. Built with Jekyll and Bookshop on the Vonge-derived component system.

## Maintenance documents

| Document | Purpose |
| --- | --- |
| [Design guide](DESIGN_GUIDE.md) | Accepted visual patterns, writing rules, shared tokens, and page adaptation |
| [Current session handoff](docs/SESSION-HANDOFF-2026-10-27.md) | Current status and 28 November Community review; filename retained for existing links |
| [Remaining review](WEBSITE_REVIEW.md) | Unresolved findings and proposed next work; page changes require Hamza's confirmation |
| [Home and Awards QA](docs/HOME-AWARDS-QA.md) | Completed local browser/regression checks, fixes, and coverage limits |
| [Publications QA](docs/PUBLICATIONS-QA.md) | Mobile, keyboard, zoom, fallback checks, and remaining coverage limits |
| [Software handoff](docs/SOFTWARE.md) | Page structure, verified sources, and local browser checks |
| [Contact handoff](docs/CONTACT.md) | Contact layout, copy-email behavior, and local checks |
| [Awards handoff](docs/AWARDS.md) and [source evidence](docs/AWARDS-SOURCES.md) | Award content, dates, layout ownership, and verified resources |
| [Teaching guide](docs/TEACHING.md) | Learning resources, courses, workshops, and mentoring |
| [Community guide](docs/COMMUNITY.md) | Implemented photo-first overview, unified six detail pages, completed verification, and source history |
| [Neuro-AI notes](docs/NEUROAI-COMMUNITY.md) | Implemented page, 16 images (13 photos + 3 MAIN artworks), and completed responsive/a11y checks |
| [Presentations handoff](docs/PRESENTATIONS.md) | Accepted layout, MAIN 2026 updates, deferred titles/materials, and time-sensitive follow-ups |
| [Topic editing guide](docs/TOPICS.md) and [hierarchy](docs/topic-hierarchy.md) | Shared vocabulary and validation rules |

**Planning status, 30 November 2026:** Community’s overview and all six detail pages are complete. The overview has three recent-first chapters, 35 canonical activity anchors (including `#peer-review`), and nine photographs. The seven routes share the accepted design language and contain 90 images, including the MAIN 2026 panel photograph and three MAIN edition artworks. The 28 November Community production build and checks passed: **138 bidirectional connections / 190 records / 79 HTML files / zero output-validator warnings**, with clean whitespace checks. Current native Chrome samples and the earlier full responsive/accessibility sweep are recorded separately in the [Community completion audit](docs/COMMUNITY.md#completion-audit--28-november-2026).

Home, Research (index and five project pages), Awards, Publications, Software, Contact, Talks & Posters, Teaching, Community, News, About, and 404 are complete and closed for design review. On **30 November 2026**, a final site-wide consistency, cleanup, and deployment-readiness pass unified terminology across linked pages (`M/EEG`, `CoCoLab`, Spotlight metadata separators, default social share image), removed unused code/assets (~19 MB of orphaned/rejected images including the unused `CoCo_Lab.jpg`, `activity-record.html`, unused `home-more` Bookshop component, ~250 lines of dead CSS, obsolete Research draft docs, and temporary photo-selection preview folders), excluded all internal `site/images/**/README.md` provenance files from `_site/`, and verified all **24 live routes** in headless Chrome (`320px` and `1440px`: `0px` overflow, `0` broken images, `0` local 404s, `0` JS errors).

**Release readiness, 30 November:** local `_cv-src` updates (2026 publications, presentations, and panel moderation) were synced to `BabaSanfour/cv-latex` `main` (`0477b43373be`), the CV PDF was rebuilt cleanly (`6 pages`, `154,330 bytes`), and strict release validation (`ruby scripts/validate-site-output.rb --cv-source _cv-src _site`) passed with zero warnings. Safari text-only enlargement, physical-device testing, and comprehensive screen-reader testing remain tracked as the optional post-revision `A11Y-05` pass in [WEBSITE_REVIEW.md](WEBSITE_REVIEW.md).

**News completion, 29 November:** the archive is complete. All 15 old story URLs and tag archives are intentionally removed, with no redirects or replacement pages. See the [News verification](docs/SESSION-HANDOFF-2026-10-27.md#news-completion-verification--29-november-2026).

**About completion, 30 November:** `/about/` is complete and closed for design review. Desktop uses proportional tracks (`minmax(0, 1.12fr) minmax(380px, 1fr)`) balancing the personal narrative and concise practice sections against the academic dossier sidebar (`1420px` vs. `1407px` at `1280px` and `1440px`), while `about-profile.html` surfaces profile essentials immediately after the opening lead at `≤960px`. Additional roles/internships, pre-university education, and the 13 preserved coursework repositories (`site/_data/coursework_projects.yml`) use unboxed inline extends that remain readable without JavaScript; `site/_plugins/cv_manifest.rb` supplies the CV build month (`Oct 2026`); *Rejections & setbacks* sits full-width beneath *Land acknowledgment* and *Interviews & conversations*. Optional non-blocking follow-ups (adding verified role details from `_cv-src/experience.tex`, populating setbacks notes over time) and the separate site-wide language-standardization pass requested by Hamza are tracked in [WEBSITE_REVIEW.md](WEBSITE_REVIEW.md).

**Research completion, 30 November:** `/research/` and all five project detail pages (`site/collections/_pages/research.html`, `site/_layouts/project.html`, `site/_includes/research-figure-dialog.html`, `site/_includes/project-connected-work.html`, `site/_data/research.yml`, `site/collections/_projects/*.md`, `site/assets/_research-page.scss`, `site/js/research.js`) are complete and closed for design review. `/research/` pairs a research-question lead and two-row jump bar with a *Current focus* ledger aligned to the `minmax(0, 1.18fr) minmax(0, 1fr)` grid tracks of the three directions (`2 / 3 / 3` project mapping, full-width 3-column *Key papers* strips, and clickable full-frame figures opening a native `<dialog>` enlarged preview with full-res fallback). The conceptual Venn map places the status and `44px` reset bar above the diagram at `≤1040px`, uses `pushState`/`popstate` + toggle-off + `Escape`, keeps all eight controls inside their exact Venn regions on desktop and `320px` mobile, and syncs a live filter banner on `#research-projects`. The five project pages pair box-free openings and sticky dossiers with flat ruled *Code & tools* rows, reverse-chronological *Related papers*, equal-column *Where this connects* tiles, and grouped chronological *Related activity* (`project-connected-work.html`). Production build and validators pass (**181 bidirectional connections / 227 records / 39 HTML files / zero output-validator warnings**), with headless Chrome checks passing across all six routes (`320`–`1440px`, `200%` zoom, interactive map, figure preview, ellipse containment, and no-JS fallback).

Safari text-only enlargement, physical-device testing, and comprehensive screen-reader testing remain in the separate `A11Y-05` queue in [WEBSITE_REVIEW.md](WEBSITE_REVIEW.md). No commit or deployment is established by local checks.

## Setup and local preview

| Tool | Project/deployment version |
| --- | --- |
| Node.js | 20 in GitHub Actions |
| Ruby | 3.3.0 (`.ruby-version`) |
| Jekyll | 4.3.3 |
| Bookshop | 3.9.0 |
| jekyll-sitemap | 1.4.0 |

LaTeX (`latexmk` and `pdflatex`) is optional for a local CV prebuild. The deployment workflow compiles the public `BabaSanfour/cv-latex` repository itself.

### Local production build

From the repository root:

```bash
npm ci
BUNDLE_GEMFILE=site/Gemfile bundle install
npm run bookshop-live
BUNDLE_GEMFILE=site/Gemfile JEKYLL_ENV=production \
  bundle exec jekyll build --source site --destination _site --trace
```

The build writes production output to `_site/`. To preview that output with a static server:

```bash
python3 -m http.server 8000 --directory _site
```

`npm start` is a convenience development command that runs Bookshop and Jekyll with the existing `--unpublished` flag. It is useful for editing, but its output is not release evidence. When a component template or Bookshop schema changes, rerun `npm run bookshop-live`; do not hand-edit the generated Bookshop JavaScript.

Useful checks after a change:

```bash
git diff --check
node --check site/js/common.js
node --check site/js/publications.js
node --test scripts/test-publication-filters.cjs
node --test scripts/test-news-topics.cjs
node --test scripts/test-navigation-focus.cjs scripts/test-awards-layout.cjs
ruby scripts/validate-topics.rb
ruby scripts/test-topic-taxonomy.rb
node --check site/js/spotlight.js
node --check site/js/updates-filter.js
node --check site/js/about.js
node --check site/js/research.js
ruby scripts/validate-content-links.rb
```

Run checks relevant to the files changed. For release validation, also run the strict generated-site check with CV provenance described below. Browser checks and their limits belong in the corresponding QA document.

## Content ownership

| Content | Canonical source |
| --- | --- |
| Identity, affiliations, navigation | `site/_data/profile.yml`, `site/collections/_affiliations/`, `site/_data/navigation.yml` |
| About career, education, coursework | `site/_data/experience.yml`, `site/_data/education.yml`, `site/_data/coursework_projects.yml`, `site/_plugins/cv_manifest.rb` |
| Research directions and projects | `site/_data/research.yml`, `site/collections/_projects/` |
| Publications, abstracts, figures, citations | `site/collections/_publications/` |
| Software | `site/_data/software.yml` |
| Teaching and mentoring | `site/_data/teaching.yml`, `mentoring.yml`, `learning_resources.yml`, `learning_collections.yml` |
| Talks and posters | `site/_data/presentations.yml` |
| Community and service | `site/_data/community.yml` |
| Awards and scholarships | `site/_data/recognition.yml` |
| News and updates | `site/_data/updates.yml` |
| Cross-page relationships | `site/_data/connections.yml` |
| Shared topics | `site/_data/topics.yml` |

Keep stable record IDs: they support incoming links and cross-page references. Career records are curated manually from the CV, public programs, and confirmed resources; they are not automatically imported from LaTeX. Preserve date precision, original currencies, and attribution. Do not infer participation, authorship, funding, or impact from shared keywords. Keep upcoming activities explicitly scheduled until confirmed.

The Software page shows CoCo-PiPe and MNE-Denoise as two primary columns, with a compact Coord2Region row beneath and six contribution rows afterward. All packages remain visible; stable anchors and native disclosures require no page-specific JavaScript. Package names lead without repeated role/language/release labels, followed by concise purposes, documentation/code resources, and compact capability and artifact-target lists. Each package has a native Research & updates dropdown containing its associated links. Coord2Region’s sentence, resources, and closed dropdown share a desktop row. `software-entry.html`, `software-context.html`, and `software-contribution.html` use `_software-page.scss`; Home keeps a compact three-card preview using the same approved purposes, with direct Documentation/Code links and titles linking to package anchors. The sections are “Tools I developed” and “Other open-source contributions.” Contribution rows show linked package names and short package descriptions; PR evidence and roles remain in the data without appearing on this page. Structure, sources, and sampled browser coverage are recorded in [the Software handoff](docs/SOFTWARE.md).

The topic registry owns names, aliases, compact labels, and parent relationships. Publication front matter uses stable topic IDs; the build resolves labels and ancestor-inclusive filters. Historical tag aliases remain supported. Unknown terms, alias collisions, and hierarchy errors fail validation and the production build.

## Home and shared navigation

Primary navigation is Research, Publications, Software, Teaching, and About. Native “More” groups Talks & posters, Community & service, Awards & scholarships, and News. GitHub, Google Scholar, CV (PDF), and Contact remain available as utility links. The name and decorative neural-trajectory logo link Home. `navigation.yml` selects `site/images/main/neural-trajectory.svg`; preserve its square viewBox and readability when editing it.

With JavaScript, the mobile menu traps focus among visible controls, makes background content inert, closes with Escape, and resets at the desktop breakpoint. More also dismisses on outside click/focus. Without JavaScript, navigation remains visible and More uses native disclosure behavior.

Home follows Introduction → Research → Publications → Teaching → Software → My path / Latest news / Awards → Talks & posters / Community → Contact. The mobile introduction precedes the portrait and spotlight in source and visual order. Maintain these data boundaries:

- `home_research_statement` supplies the broad introduction; `research_statement` retains the doctoral question. `home_degree_affiliations` and `home_affiliations` resolve shared organizations; `pronouns_url` supplies the explanation link.
- Publication and teaching components use explicit `selected_ids`. Teaching selects Brainhack and Indigenous Pathfinders in AI; `feature_record_id: main-rsa` supplies its workshop photograph. Optional `short_title`, `home_organization`, and `home_summary` shorten previews without changing formal records.
- Spotlight teaching/software items reuse canonical records and resources; publication items resolve canonical authors. Optional resource `short_label` values keep links concise.
- `home-activity` combines `home_trajectory.yml`, the newest ten updates, and recognition records marked `featured: true`. News remains keyboard-scrollable; the complete history lives in the archive.
- `home-engagement` selects `presentation_ids`, `community_feature_id`, and `community_ids`. Publication and talk titles retain their full link text and expand their two-line preview on hover or focus.

Every page has a footer link to `#page-top` that works without JavaScript. The enhancement restores focus to the name/Home link with `preventScroll`, then scrolls once; reduced motion is immediate. The floating 44px button appears after one viewport of scrolling only at widths of at least 1400px, where it fits in the side gutter.

## Research

Home and Research share three directions: **Neural dynamics & cognition**, **Representations in brains & AI**, and **Computational methods for M/EEG** (confirmed `2 / 3 / 3` project mapping; `Clinical questions & EEG` connects to `02` for what representations encode and `03` for evaluation/generalization). Home uses `home_summary`; Research expands `summary`, `approach`, `questions`, clickable full-frame `figure` cards (`research-figure-dialog.html` opens a native `<dialog>` enlarged preview with full-size fallback without JavaScript), and 3-column `publication_ids` strips.

The directions remain visible above the interactive conceptual Venn map and compact project list (`_research-page.scss`, `site/js/research.js`). `?method=` and `?project=` select connections via `history.pushState` (with `popstate` support); toggling an active control, pressing `Escape`, or activating the `44px` “All connections” button resets the view, and a live filter banner stays synced on `#research-projects`. At `≤1040px`, the status and reset bar sit above the diagram, and all eight pills sit inside their exact Venn regions down to `320px`. Project pages (`_layouts/project.html`) link back to stable direction anchors, the map, and Contact, with paired `image`/`image_alt` metadata and scoped figure previews. Software remains separately linked.

## Publications

Publication titles and connected links go directly to the reading destination selected by `publication_read_url` in `site/_plugins/publications.rb`, using the same priority as Read paper. Former detail URLs are noindex redirects excluded from the sitemap. Keep their underlying records: they still own metadata, abstracts, figures, filters, and citations.

The plugin generates `assets/citations/<slug>.bib` from `bibtex`. Cite copies it with JavaScript and downloads it without JavaScript. Figure links open a native modal preview with captions and credits; Close, Escape, and backdrop dismissal restore focus. Without JavaScript, the link opens the full-size file.

### Archive filters

Search, Type, Year, Keywords, and Reset wrap on narrow screens. Native filter disclosures allow one open panel; Escape, outside click, and focus leaving dismiss it. Mouse leave dismisses after 250 ms, cancelled by re-entry. Keyboard and touch retain explicit dismissal.

`site/js/publications.js` stores search as `q`, repeated `type`, `year`, and canonical `keyword` values, and all-keyword matching as `match=all`, for example `/publications/?type=preprint&year=2026&keyword=meg`. Aliases resolve through the topic registry and parent selections include descendants. Unknown choices are ignored; unrelated parameters and fragments are preserved. Discrete choices push history; typing within one search edit replaces that entry. Initial load, Back/Forward, and cached returns restore controls and results. All records remain available without JavaScript. Newest-first order places year-only records after dated records within their year.

The publication filter tests use DOM fixtures to cover URL/history restoration, matching, reset/focus, and disclosure behavior. They complement generated-site validation and browser checks.

### Figures and Home previews

Home selects four papers through ordered `selected_ids`, `max_items: 4`, and `show_figures: true`. Without `selected_ids`, it uses date-sorted `featured: true` records; keep those flags aligned with the selection. Home figure columns are 112px on desktop, 80px on mobile, and 64px on the narrowest screens; the archive uses 96/80/64px. On narrow archive layouts, authors, metadata, and actions span the full width beneath the figure/title row.

Use verified publication figures, preserve the full frame, and explain dense labels in the caption. Missing `figure.src` produces a complete text record without an empty image slot. Source/license notes and reproduction instructions live in [the publication image guide](site/images/publications/README.md).

| Publication `figure` field | Purpose |
| --- | --- |
| `src`, `width`, `height` | Default image and intrinsic dimensions; omit `src` to render no figure or wrapper |
| `sources: [{src, width}]`, `full_src` | Responsive alternatives and the largest local image |
| `preview_src` | Optional 288px full-frame archive asset; falls back to responsive `src` sources |
| `alt`, `title`, `caption` | Descriptive alternative, short figure title and verified context |
| `credit`, `source_label`, `source_url` | Author/year attribution and direct link to the figure in its source publication |
| `license`, `license_url` | Confirmed license name and link |

`publication-figure.html` owns the enlarged preview. `_publications-page.scss` owns archive/preview styles; Home opts in through `show_figures` and `_home-sections.scss`, while `publication-card` accepts `show_figure`. Images load lazily with intrinsic dimensions. Run `python3 scripts/prepare-publication-previews.py` to reproduce archive-only 288px WebPs after preparing assets; it requires Pillow and `rsvg-convert`. Keep full-size sources and do not derive scientific previews from decorative banners.

## Teaching, presentations, community, and awards

Activity records use stable `id` values, optional `date_label` for precise human-readable dates, and `links: [{label, url}]`. Most render in file order within their group. **Awards are the exception:** they group by descending year and sort dated records by `sort_date`, followed by year-only records. Follow the Awards handoff for start/award dates versus announcement dates.

Teaching resources reuse canonical links and connect to contexts with `teaching_ids`. The `setting` field groups teaching experience independently of Home's legacy `group`. The page includes practical resources, courses, schools, workshops, and mentoring; its detailed structure belongs in the Teaching guide.

Make approved slides and accompanying code available from the presentation or teaching record. Store PDFs under `site/assets/files/presentations/` with descriptive names and a `Slides (PDF)` label, or retain a verified online slide link. Add `Code & notebooks` or `Code` links to public repositories. Only label a resource as a poster, slides, or recording when that actual material is available. News should reuse these links through `resources_from`.

Award groups are `scholarships`, `distinctions`, and `travel`. `additional_groups` supports overlapping membership, and `type_label` supplies a combined label: Imbizo is both Scholarship and Travel support. `amount` preserves currency; `featured: true` selects Home/About highlights. Every award has a connected News update. Use [the Awards handoff](docs/AWARDS.md) for content, staggered layout, media ownership, and completed QA.

The shared career-page base styles live in `_activities.scss` alongside dedicated Teaching, Awards, Presentations, Software, and Community templates/styles documented in their guides. Records remain editable through the existing CloudCannon data editor.

Talks & Posters uses `presentation-entry.html` and `_presentations-page.scss`, with Talks, Lectures, Posters, Panels, and Other presentations, in that order. Panel details remain in `community.yml` (`presentation_group: panels`), while Community shows a short link to their presentation entry. Preserve existing IDs, explicit invitation/status labels, and the distinction between an accompanying lightning talk and a separate talk. Descriptive titles marked `title_pending` await Hamza’s exact wording. Current content, missing details, and checks are in [the presentations handoff](docs/PRESENTATIONS.md).

Community’s “Working with Indigenous communities” section links Abundant Intelligences, Indigenous Pathfinders in AI and Future Imaginaries to their canonical About/Teaching records. Keep roles/dates in `experience.yml` and `teaching.yml`, and retain existing activity anchors. Implementation, sources and verification limits are in [the Community guide](docs/COMMUNITY.md).

## News and connections

`updates.yml` owns news titles, summaries, dates, categories, and stable IDs. Optional `home_title` supplies a concise Home headline. The archive groups by year, paginates long lists with numbered pages and a Show all option, and supports shareable search, year, and category/topic filters. Search includes related record titles and topics; category matching includes primary categories, secondary tags, and parent topics. Legacy category labels remain accepted, and all records remain readable without JavaScript. `date_precision: month` or `year` displays only known precision; placeholder first-day dates are for sorting, not evidence of an exact date.

The News redesign is complete (29 November): compact chronological entries, mobile category disclosure, explicit active-topic state, pagination focus, and anchor/query cleanup. All 15 old story URLs, separate story content, and tag archives are intentionally removed at Hamza’s request. Do not restore redirects or fallback pages. `updates.yml` remains the single canonical News archive, with stable `/updates/#id` links.

`connections.yml` declares each relationship once with `from`, `to`, `forward`, and `reverse`. References use `type:id`; supported types are `update`, `research`, `publication`, `software`, `teaching`, `mentoring`, `presentations`, `community`, and `awards`. Both sides resolve canonical titles/URLs. Existing project-to-publication/software references stay in their records; publication backlinks are derived where missing.

Use labeled `links` for external resources. `resources_from: teaching:brainhack-2026`, for example, reuses a course's links. Award amounts belong in `recognition.yml`; news links to the award rather than duplicating the amount. The Faculty of Medicine amount is C$25,000/year, matching the canonical CV.

Run `ruby scripts/validate-content-links.rb` after editing records or connections. It checks IDs, endpoints, labels, and resource references. Rendering is owned by `connected-content.html`, `connection-link.html`, `news-item.html`, and `news-brief.html`, with `_news.scss` for styles.

## Visual styles and teaching media

Follow the design guide for accepted visual decisions. `_visual-system.scss` supplies the baseline; `_home-sections.scss`, `_home-activity.scss`, and `_home-engagement.scss` own Home refinements. Secondary pages have their own styles/components. Update owning rules instead of stacking competing overrides or applying Home-specific truncation/scrolling everywhere.

Palette values live in shared Bookshop color settings. Decorative marks use `visual-icon.jekyll.html` and `_visual-icons.scss`, with adjacent text labels. Software motifs `denoise`, `pipeline`, and `atlas` are original decorative illustrations, not official logos or scientific results. Unknown/missing motifs leave complete text cards. The hero's optional `show_signal_motif` enables its signal trace.

Teaching records can supply `visual` with `src`, `width`, `height`, `alt`, `caption`, responsive `sources: [{src, width}]`, and optional confirmed `credit`/`credit_url`. Keep `feature_record_id` tied to an existing record. Missing `visual.src` removes the photograph and wrapper. Preserve full photographs, confirmed context, and lazy loading below the fold.

MAIN workshop derivatives live under `site/images/optimized/`. Reproduce them with `python3 scripts/prepare-teaching-image.py` and Pillow; deployment needs neither. Follow [the image notes](site/images/optimized/README.md), preserve originals, and add photographer credits only when confirmed.

## CV integration and deployment

The canonical CV source is [`BabaSanfour/cv-latex`](https://github.com/BabaSanfour/cv-latex). The website workflow in `.github/workflows/deploy.yml` checks out its `main` branch, compiles `main.tex`, verifies a fresh PDF, and copies the verified PDF to `/assets/files/Hamza_Abdelhedi_CV.pdf`, the single website CV path.

Compilation, PDF validation, copying, byte comparison, and Jekyll artifact checks fail the workflow before the Pages artifact is uploaded. A CV-only change does not trigger this repository automatically; after the CV change is merged, use **Actions → Deploy to GitHub Pages → Run workflow**. No schedule or cross-repository credentials are configured.

For a local prebuild, use a current canonical checkout and the fresh-build helper (requires Python 3, Ruby, and TeX Live/MacTeX with `latexmk`):

```bash
git clone --depth 1 --branch main \
  https://github.com/BabaSanfour/cv-latex.git _cv-src
bash scripts/build-cv.sh _cv-src
BUNDLE_GEMFILE=site/Gemfile JEKYLL_ENV=production bundle exec jekyll build --source site
ruby scripts/validate-content-links.rb
ruby scripts/validate-site-output.rb --cv-source _cv-src _site
```

If `_cv-src` already exists, inspect its changes and update it deliberately; the helper does not reset or overwrite a checkout. It builds into a new temporary directory, then copies the verified PDF and a JSON manifest containing the exact source revision, source-file hashes, local-change status, PDF hash, and build time. Both generated artifacts are ignored by Git. The manifest identifies locally corrected builds; those corrections must reach `cv-latex/main` before deployment.

The checked-in site validator is strict by default: a missing PDF, missing provenance, altered PDF, or source mismatch fails validation. `--diagnostic` permits a missing PDF for layout work only. Always provide `--cv-source` for release checks so changes since compilation are detected. CI runs the strict validator and checks the Faculty of Medicine amount against the website record before compiling. The obsolete `/Hamza_Abdelhedi_cv.pdf` alias remains intentionally removed.

## Custom 404 page

`site/404.html` builds to `_site/404.html` using the shared header/footer and the `.recovery-page` styles in `site/assets/_secondary-pages.scss`. Keep the root permalink, `noindex: true`, and `sitemap: false`. Recovery uses ordinary links to Home, Research, Publications, and Contact, with no page-specific JavaScript. All recovery paths and shared assets resolve from the site root, including when the missing URL is nested.

Local checks on 24 October 2026: production build and strict output validation passed (73 HTML files, zero validator warnings); the sitemap excludes `/404.html`. The validator requires the recovery page and its `noindex` directive and rejects its inclusion in the sitemap. Jekyll served the custom page with HTTP 404 at both `/not-a-real-page-404-check/` and `/nested/missing/404-check.html`. Chrome previews passed at 320, 390, 768, 1024, and 1440px; keyboard activation of Back to Home reached the homepage. With JavaScript disabled, the recovery content remained available and Back to Home still worked. A basic Python static server does not automatically serve the custom page for missing paths; use `jekyll serve` for local routing checks. Production-host verification remains pending deployment.

## Project structure

```text
site/_data/                      Shared profile, career, links, research, software, and update records
site/collections/_projects       Curated research detail documents
site/collections/_publications   Publication records and abstracts
site/_includes                   Shared page content and metadata includes
site/assets                     Sass source and active visual-system tokens
component-library                Bookshop component templates and schemas
scripts/build-cv.sh               Fresh local CV compilation
scripts/sync-cv-pdf.sh            CV synchronization and provenance
scripts/validate-site-output.rb   Strict release route, metadata and CV checks
.github/workflows                GitHub Pages and CV build workflow
```

## License and credits

MIT License — see [LICENSE](LICENSE).

The custom site originated from CloudCannon’s Vonge template and uses Bookshop. The upstream MIT attribution is retained in LICENSE. Site modifications and content © Hamza Abdelhedi.

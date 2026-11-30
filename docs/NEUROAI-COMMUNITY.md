# Neuro-AI community page

**Planning status, 28 November 2026:** Complete. The page now contains 16 images, including the MAIN 2026 Africa-panel photograph. Fresh structure and local-link checks plus native Chrome desktop/390px samples passed; see the [completion audit](COMMUNITY.md#completion-audit--28-november-2026).

**Earlier final-polish verification (before the panel photo addition):** Final polish implemented and visually verified across **320, 390, 768, 1024, and 1440px**, **200% text enlargement**, **320px / 400%-zoom reflow**, **no-JavaScript behavior**, and **keyboard anchor jumps** (`0` overflow, `0` failed requests, `0` aspect distortion on all 15 images, `0` targets under 44px). The USS welcome photo sits cleanly in a compact `300px` opening column balanced with the intro and jump bar, the UNIQUE Student Affairs Committee spread uses a symmetric 50/50 navy wash, **Panels** stands alone at the top (with **NeuroAI Creative Hacknight** under **Other community events** at the bottom), MAIN 2025/2024/2022 are grouped together with optimized official edition artwork (`site/images/main/main-202{2,4,5}-artwork.jpg`), 1-sentence keynote/speaker highlights appear on all six conferences/symposia, and major section breaks use clear `2px` dividers plus navy `h2` accent bars distinct from `1px` inner item rules. Identities in the USS photographs remain unconfirmed; the supplied MAIN 2026 Africa-panel photo is now displayed beside its matching panel.

## Recent-first flow and concise copy — 28 November 2026

*(Earlier 28 November revision, superseded by the final polish summarized at the top of this file.)* Earlier on 28 November, Hamza approved initial refinements: shorten the opening, bring recent work forward, move navigation before the opening photo on mobile, reduce gallery scrolling, trim speaker lists, and associate the careers photograph with its own panel. The final polish above subsequently restored Panels-only top grouping (moving Hacknight to **Other community events**), three grouped MAIN cards with official edition artwork, 1-sentence verified keynote highlights, and the balanced `300px` opening spread. Historical notes from the earlier draft follow below:

The earlier draft used **Panels & creative nights → Conferences → UNIQUE Student Affairs Committee → Symposia & student gatherings**. This is recent-first grouping, not one strict timeline across all categories. Within the panels group, events run 2026 → 2024 → 2023 → 2022; conferences run MAIN 2025 → MAIN 2024 → CuttingEEG 2023 → MAIN 2022. Gatherings retain their descending dates.

The opening uses “Student gatherings, conferences, and panels across neuroscience and AI.” Its four section links precede the hero photograph in DOM and mobile reading order and match the section order. Keep the concise factual voice without the rejected “I help…” framing. The MAIN 2022 careers photograph now belongs only to its careers panel. Recent MAIN editions use two compact cards; CuttingEEG and MAIN 2022 follow in date order. Event summaries retain roles, dates, contribution text, locations where appropriate, and existing resource links; long speaker/highlight paragraphs no longer render on this page, while canonical data remains available. On phones, USS 2023 uses a two-by-two gallery; USS 2024 has one full-width photo above a pair. All full-frame images, captions and original-image links remain.

**Verification:** production build, 126 bidirectional connections / 180 records, generated-output validation of 79 HTML pages with zero warnings, and whitespace checks passed. Targeted HTML checks confirmed preserved targets, unique IDs, all 12 images with alt text/intrinsic dimensions, navigation before the hero photo, the section and event order, and removal of rendered highlight paragraphs. Native Chrome samples covered opening/navigation at 320, 1024 and 1440px, USS 2024’s gallery at 390px, USS 2023’s paired gallery at 320px, conference cards at 768px, and the careers-photo association at 1440px. Keyboard Tab reached the first chapter link and Return navigated to Panels at 320px. No visible clipping was observed in these samples.

These are changed-area samples, not every section at every width. The earlier version’s full responsive/200% text checks do not establish enlarged-text coverage for this revision. Fresh 200% text, 400% zoom, no-JavaScript, screen-reader and physical-device checks remain in the broader QA queue. No JavaScript, images, records or dependencies were added in this revision. No commit or deployment.

## Earlier redesign — 28 November 2026

The preceding version introduced the 2022–2026 date range, MAIN 2026 panel, navy palette and curated 12-photo selection, with responsive and 200% text verification recorded at that stage. Its three MAIN cards, lower navigation and committee-first order are superseded by the revision above.

Implemented on 16 November 2026 at Hamza's request: `/community/neuroai/`, titled **Contributing to the Neuro-AI student community**. The wording follows his preference for shared contribution rather than claiming to have built the community.

## Scope and source ownership

The original 13 overview-to-detail records retain their destinations: the UNIQUE Student Affairs Committee role and 12 activities. The later MAIN 2026 Africa panel adds a local summary/anchor linked to its canonical Talks & posters entry. Existing overview anchors remain intact. The shared connection renderer also uses these detail destinations; no record or connection was duplicated.

- UNIQUE Scientific Committee liaison: September 2022–August 2024, with co-organizing across the two SAC terms and selected wider-centre gatherings.
- Student gatherings: USS 2023 and 2024, spring 2024 trainee gathering, Celebrating Neuro-AI, Fellows gathering, scientific retreat, and HBHL–UNIQUE gathering.
- Conference work: MAIN logistics in 2022, 2024 and 2025, plus the CuttingEEG Montréal organizing committee. The later MAIN editions are explicitly outside the SAC term. Preserve CuttingEEG's month-level date because of the previously documented date discrepancy.
- Discussion and experimentation: MAIN 2026 Africa panel, USS 2024 ethics/EDI panel, user-confirmed NeuroAI Creative Hacknight support, and MAIN 2022 careers panel, in that order. Panel details stay on Talks & posters.

Panel materials stay on Talks & posters; MAIN 2024 RSA teaching stays on Teaching. The previously excluded TuNA and Against Military AI topics are not added to this page. Unconfirmed duties, later events and new personal achievements are not inferred from committee membership.

Event summaries, dates, roles, locations and resources are rendered from `site/_data/community.yml`. The narrative uses the user confirmations and sources already recorded in [Community](COMMUNITY.md) and the [activity audit](COMMUNITY-ACTIVITY-AUDIT.md). Rechecked on 16 November: the [USS 2024 team page](https://unique-students.github.io/2024/team) names Hamza as Scientific Committee liaison; the [MAIN 2025 team page](https://www.main2025.org/about) lists him in logistics; the [Hacknight introduction](https://neuro-ai-creative-hacknight.github.io/intro.html) confirms the 23 July 2023 date and creative brain-signal event context. Hacknight's personal support role remains based on Hamza's confirmation, not an inferred named website credit.

## Initial images and layout — before the gallery addition

Three existing, previously inspected assets are reused at their full available frames:

| Image | Dimensions | Existing provenance |
| --- | --- | --- |
| USS 2023 welcome session | 800 × 599 | [USS README](../site/images/uss-2023/README.md) |
| MAIN 2022 careers panel | 800 × 600 | [MAIN README](../site/images/main-2022/README.md) |
| CuttingGardens organizing committee graphic | 800 × 499 | [CuttingEEG README](../site/images/cuttingeeg-2023/README.md) |

The introduction pairs prose with the welcome-session image. A warm committee-role section leads to compact event lists, conference work, and a panel/photo pairing. Shared colour, type and gutter tokens are preserved. Paired sections stack at 900px; narrow layouts reduce panel padding at 600px. Images have intrinsic dimensions, descriptive alternatives and full-file links. No new JavaScript, image generation or image editing was introduced.

Implementation: `site/collections/_pages/neuroai-community.html`, `_includes/neuroai-community-event.html`, `_includes/neuroai-community-photo.html`, scoped `assets/_neuroai-community.scss`, and its `main.scss` import.

## Historical gallery addition and verification — 16 November 2026

Photo search follow-up (16 November): a temporary numbered review gallery (removed during the 30 November deployment-readiness cleanup after selection was finalized) was prepared with nine new photos from the official USS 2023/2024 galleries and two existing personal presentation photos available for reuse. Hamza subsequently requested all 11 candidates be added for review. All are now displayed under their corresponding events: five USS 2024, four USS 2023, one retreat and one Fellows photograph. The page now contains 14 images including its original three. New gallery metadata lives in `site/_data/neuroai_photos.json`; nine full-frame display assets are served locally and link to the official source originals. The existing personal talk assets are reused. Galleries use two columns, stacking below 600px. Identities in the new USS photographs remain unconfirmed.

Production build passed. Content validation passed for 119 bidirectional connections / 174 records. Generated-output validation passed for 79 HTML files with zero validator warnings. Confirmed all 13 overview-to-detail destinations and their unique target IDs, the three image dimensions and full-file links, and canonical panel/teaching destinations. The IEEE and IoT galleries still render 27 and five images respectively. Whitespace checks passed. Existing Sass deprecation warnings remain.

**Visual verification remains incomplete.** At the last attempt on 16 November, Computer Use failed with `Sky Computer Use native pipe startup failed`; browser discovery also returned `The browser access host is unavailable`. Resetting the CUA session and querying the inventory reproduced both errors. No substitute browser-control mechanism was used.

Once browser access returns, finish the user's requested check of the expanded IEEE Day 2019 gallery and final IoT photos on mobile, plus a fresh 1440px sample. Then inspect the new Neuro-AI page at 320, 390, 768, 1024 and 1440px, including navigation from Community, the section jumps, full-image links and panel/teaching links. Check keyboard focus and enlarged text. Source/build checks do not establish rendered accessibility. No commit or deployment.

Gallery addition verification: production rebuild and content-reference checks passed; generated-output validation passed for 79 HTML files with zero warnings. All 11 new placements render exactly once, with existing local assets, accurate intrinsic dimensions, lazy loading and full-image links; 14 total page images. Visual browser verification remains outstanding due to the previously documented unavailable browser connection.

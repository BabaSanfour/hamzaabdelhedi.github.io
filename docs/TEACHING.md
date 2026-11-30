# Teaching content and layout

**Status reconciliation, 28 November 2026:** this page remains closed for design review. Hamza confirmed a follow-up pass on previously closed pages. The dated checks below retain their original scope; this status update does not claim a new browser audit. Optional factual/material additions and deferred site-wide QA remain separate. See the [current handoff](SESSION-HANDOFF-2026-10-27.md).

## Current follow-ups — 26 November 2026

The learning-resource layout, courses/workshops, mentoring and supplied Coding 101/slide additions are implemented. Preserve these decisions; no new Teaching redesign is queued.

- Future Imaginaries Ka Hawaiʻi Pae ʻĀina Pod (20 November 2026) was confirmed delivered by Hamza on 27 November, with slides saved both as a PDF (`site/assets/files/teaching/future-imaginaries-hawaii-intro-ai-2026.pdf`, 115 visible slides) and a trimmed animated PPTX (`site/assets/files/teaching/future-imaginaries-hawaii-intro-ai-2026.pptx`, 115 visible slides, 76 hidden slides + 144 speaker notes/comments + unused media removed, all 7 animated GIFs preserved), linked in `teaching.yml`, and recorded in `updates.yml` / `connections.yml`.
- PSY2009 details and public Arabs in Neuroscience materials remain unverified; add only if supplied or established. Mentee posters/award details remain deferred in [Presentations](PRESENTATIONS.md#deferred-content-follow-ups).
- Include the Coding 101 Photo disclosure in the final responsive/keyboard pass; its desktop sample did not repeat a full mobile matrix. Site-wide screen-reader, text-enlargement and physical-device checks remain under A11Y-05 in [the review](../WEBSITE_REVIEW.md).

No content, delivery status or QA result was changed by this planning update.

The Teaching page has three sections: Learning resources, Courses & workshops, and Research mentoring. Instructional workshops belong here; research presentations belong on Talks & posters.

## Resources and teaching contexts

- **Coding 101 focus and News mention, 1 November 2026:** Hamza confirmed the event focused on girls in STEM and requested a News mention. Teaching now says “Helped pupils learn Scratch, with a focus on encouraging girls in STEM,” retaining Volunteer attribution; Community carries the same focus. The compact News entry `coding-101-2018` uses 24 November, the final workshop day, and explicitly lists all three session dates. It links to the existing Teaching entry and inherits its source links. This is a News mention, not a new standalone story or another event. Content references passed (116 connections / 172 records), the production build and strict output validation passed (73 HTML files, zero warnings), and Safari confirmed the rendered News copy and Teaching link.

- **Coding 101 photo/copy completed:** Hamza clarified that he helped with instruction but was not the main instructor, and identified himself as the seated person in the light IEEE polo. The initial short description was “Helped school pupils learn Scratch and create video games,” retaining Volunteer attribution; the later girls-in-STEM clarification is recorded above. His supplied photograph was edited with the built-in imagegen tool to blur the other visible faces while keeping his clear, then saved as `site/images/coding-101/workshop-faces-blurred.png`. Following the placement review, the clickable image is inside a closed-by-default **Photo** disclosure beside the entry links. Its floating panel follows the existing Details style and does not increase the workshop row height. A separate `photo` field keeps MAIN’s existing `visual` resource image from being duplicated. Source and exact edit prompt are in the [image notes](../site/images/coding-101/README.md). The unblurred original remains outside the published site. Production build, content references (115 connections / 171 records), strict validation (73 HTML files, zero warnings), and `git diff --check` passed. Safari desktop preview confirms the compact closed row, one-line sentence, and blurred image in the open panel without layout displacement. Keyboard Space closes the disclosure. Mobile retains natural wrapping by CSS; no full responsive browser pass was repeated.

- **Coding 101 implemented, 1 November 2026:** added a compact Workshops entry at `/teaching/#coding-101`, titled “Coding 101: Scratch for school pupils,” with **Volunteer** attribution and **17, 18 & 24 November 2018** dates. The description records volunteering at the school-programming event; it does not claim a trainer role or extend involvement to the separate 2019 edition. Event report/photos and IEEE involvement links appear alongside the title using the existing context-link convention. The existing Community ID is preserved with corrected dates, a brief summary and a connection to the Teaching details; IEEE also links to the new entry. The initial entry preceded the photo addition described above. Production build, content references (115 connections / 171 records), strict output validation (73 HTML files, zero warnings) and `git diff --check` passed. Opened the local Teaching page in Safari and confirmed the entry, dates, description and both links in its rendered accessibility tree. No full responsive browser pass was performed; shared styles are unchanged.

- `site/_data/learning_resources.yml` defines reusable materials independently of an event. `learning_collections.yml` orders the compact materials; several related resources can share one entry. The broad CoCo Lab crash course spans the section above two desktop columns: PCA on the left and related materials on the right. Do not split the remaining materials into M/EEG and AI categories: their methods overlap. Connected resources have one `source` reference (`teaching:ID` or `publication:SLUG`).
- Resource link `key` values select existing canonical destinations: a teaching record's exact link label, or a publication URL field. For publications, `read` resolves the canonical paper link. Labels can differ by context without copying URLs.
- `teaching_ids` is the many-to-many association: one resource can connect to several teaching records, and several resources can connect to the same record. The page derives links in both directions from this list. An empty list is valid for standalone learning material; it does not imply that a workshop has occurred.
- Teaching experience remains in `site/_data/teaching.yml`. The `setting` field selects `university`, `summer-schools`, or `workshops`. Existing `group` fields and Home-specific text remain compatible with the Home component. Preserve stable record IDs for incoming links.
- Keep university `course_code` separate from `course_title` for display; the canonical full `title` remains available elsewhere.
- Do not invent PSY2009 details, material links, prerequisites, durations, or delivery dates. Add them when confirmed. A resource need not have a course association, and an experience need not have public materials.
- Mentoring uses `site/_data/mentoring.yml`. `status` explicitly selects `ongoing` or `earlier`; preserve chronology within each group. `role` describes the student's degree/stage, not Hamza’s supervisory role. Optional `stage_label` displays a progression (Maryem’s engineering internship to MSc), with dates on a separate line. The introduction names Prof. Karim Jerbi as supervisor and Hamza as mentor. Keep project summaries concise; do not frame a completed degree as Hamza’s achievement.

## Design

Page-only styles live in `site/assets/_teaching-page.scss`. A teal feature occupies the left half on desktop, with PCA copy above the published trajectory animation. A cream crash-course introduction spans both columns above; the right half holds five separate compact resource cards. Foundation models for M/EEG spans that column in a light navy tint; Python & M/EEG practicals spans the combined height of AI & language models and Programming & machine learning beside it, aligning their top and bottom edges on desktop. The two AI cards describe learning topics rather than file types; their teaching links name Future Imaginaries and Pathfinders. They use shorter summaries, 12 px vertical padding, and compact desktop links so alignment comes from tightening that stack rather than adding empty space to the practicals card; touch links retain 44 px targets. RSA spans the right column below, with a full-width title above its description and links on the left and the canonical MAIN Educational teaching photo on the right. These cards use subtle white, cream, and teal surfaces without subject-category divisions. The columns stack on tablet and mobile; PSY2007 and PSY2008 share one compact practicals card, without a Colab shortcut, with separate source links and teaching anchors. University courses use a quiet navy-tinted panel, summer schools a warm panel, and workshops use compact open rows. The workshop include puts role, date, organization/location, and any upcoming-session note together; it uses `short_title` and `teaching_summary`, then links once to the matching learning-resource card with “View materials.” Keep Future Imaginaries’ native sessions disclosure. The RSA photo appears in Learning resources and Home, without repeating it in the workshop list. Mentoring uses a separate introduction beside compact person/project rows. Preserve natural heights, mobile stacking, native disclosures, visible focus, and direct no-JavaScript material links.

Home's Teaching feature remains owned by its Bookshop component and `_activities.scss`.

Run `ruby scripts/validate-content-links.rb` to check resource sources, selected link keys, and teaching associations, then build and run the site-output validator. Inspect the page at the widths recorded in the design guide.

## Resource inventory — 15 October 2026

Reviewed the public repository lists for [BabaSanfour](https://github.com/BabaSanfour) (48 repositories) and [thecocolab](https://github.com/thecocolab) (11 repositories), then the relevant READMEs, notebook/file listings, and shared-resource contribution histories.

Eight teaching resources are presented as a PCA feature, a broad crash-course starting point, and compact related materials. Course materials and workshop tutorials are learning resources, so delivery format does not define separate categories. Select material created or adapted for learners; neither a public repository nor commit activity establishes teaching involvement. Hamza’s clarification takes precedence over inferred attribution.

Additional teaching materials:

- [Pathfinders starter kit](https://github.com/BabaSanfour/indigenous-pathfinders-in-ai): tools, Git, Python, and AI libraries; linked to the Pathfinders teaching record.
- [Future Imaginaries](https://github.com/BabaSanfour/ab-int-future-imagineries-workshop): three notebook tracks, from introductory ML through transformers, RAG, and adaptation; linked to the workshop series.
- [PSY2007](https://github.com/thecocolab/PSY2007D-UdeM): the main branch contains the 2026 French course material; its README locates earlier materials on the 2025 branch. The website links directly to the notebooks and omits the Colab shortcut.
- [PSY2008](https://github.com/thecocolab/PSY2008A2023): adapted practicals for Karim Jerbi’s course. The repository is a fork of earlier PSY2008 materials, with contributions by Hamza and others; do not imply sole authorship.

Study projects (including Mila coursework), earlier algorithm exercises, and personal model experiments are excluded from this teaching collection. The previous worked-examples block was removed from Teaching; all thirteen repository links are now preserved on `/about/` via `site/_data/coursework_projects.yml` (see [About completion](../WEBSITE_REVIEW.md#about--about)).

The Imbizo Python introduction explicitly names Spiros Chavlis as author and is a fork on Hamza’s profile; it is not included as his authored material. DSI-24 tools and the MEG foundation-model resource directory have other listed repository contributors. They were not added to this authored/adapted learning collection. Research pipelines and general software forks were likewise kept in their existing research/software context. No additional Arabs in Neuroscience materials or PSY2009 record were established by this search.

Standalone tutorials can own direct `{url, label}` links in the resource registry. Resources attached to existing teaching or publication records should keep using `source` and `{key, label}` so their canonical URLs are maintained once. `attribution` provides visible credit for shared/adapted material. README/file and link checks establish the advertised scope, not successful execution of every external notebook.

## PCA trajectory preview

The feature reuses the interactive MEG trajectory from the [PCA tutorial landing page](https://thecocolab.github.io/pca-neural-trajectories-eeg-meg/), not a synthetic illustration or video file. Source snapshot: [`gh-pages` commit 55f438191491450859a47c81f95078c4a9ad3d61](https://github.com/thecocolab/pca-neural-trajectories-eeg-meg/blob/55f438191491450859a47c81f95078c4a9ad3d61/index.html), retrieved 15 October 2026.

`site/_includes/pca-trajectory-player.html` stores the original three trajectory paths and all 251 timestamps (−200 to 800 ms). They were compared directly with the published JSON. The caption preserves the source context: Figure 3b, MEG responses to famous/unfamiliar faces and scrambled images, averaged across 16 participants, projected onto PC1 and PC2. Preserve that scope when changing copy.

`site/js/pca-player.js` loads only on pages with `pca_player: true`. Native Play/Pause and range controls support resuming and keyboard scrubbing. Playback starts once when the page opens, ends on the complete trajectories without looping, and pauses when the tab becomes hidden. Reduced-motion preferences suppress automatic playback; Play/Pause and scrubbing remain available. Static complete trajectories and the tutorial links remain available without JavaScript. Curve colors are preserved; dash patterns and a labeled legend supplement color. The animation is lightweight SVG/data, with no remote media/player dependency.

When refreshing it, use the tutorial’s generated player data rather than reconstructing scientific trajectories. Recheck the figure caption and source revision, exact timestamp/path equality, play/pause/resume, slider keyboard operation, reduced-motion behavior, no-JavaScript fallback, and narrow-screen layout.

## Workshop and class slide decks

Original PDFs imported from the recent Downloads batch on 15 October 2026 are stored unchanged under `site/assets/files/teaching/`. Their canonical links live in `teaching.yml` with `kind: slides` and `slide_title`. The shared `teaching-slides.html` include shows one deck as a direct “Slides (PDF)” link and several as a native expandable “Slides (N)” list. Learning-resource cards resolve these records; teaching-experience entries jump to the cards with “View materials.” Do not duplicate slide URLs in the resource registry.

- Pathfinders: five 2026 decks (programming, supervised learning, model evaluation, designing AI systems, mid-journey recap).
- Future Imaginaries: Niitsitapi introduction to AI (19 March 2026) and Haudenosaunee language modeling (3 April 2026). The latter corrects the previous March session label.
- PSY2007: Séance 4, outils et environnement de travail (23 September 2026).
- MAIN Educational: Introduction to Representational Similarity Analysis (25 October 2024).

Hamza confirmed that the separate ACNEI deck is a talk. “Artificial and Biological Neural Systems,” ACNEI Computational Neuroscience Introductory School, 19 June 2026, is recorded as `acnei-2026` in `presentations.yml`, with the original PDF under `assets/files/presentations/`. It is not a Teaching entry.

The content validator checks each slide label and local PDF; the generated-site crawl checks all rendered links. Preserve original PDF bytes and confirm desktop/mobile disclosure behavior when adding multiple decks.

## UdeM course references — 16 October 2026

University-course entries link to UdeM’s [PSY2007 catalogue page](https://admission.umontreal.ca/cours-et-horaires/cours/PSY-2007/) and [PSY2008 catalogue page](https://admission.umontreal.ca/cours-et-horaires/cours/psy-2008/). The [Autumn 2026 syllabus directory](https://psy.umontreal.ca/en/programmes-cours/cours-horaires/plans-de-cours/2026-2027/automne-2026/) lists [PSY2008A’s 2026 syllabus](https://psy.umontreal.ca/public/FAS/psychologie/Documents/1-Programmes-cours/Plans_de_cours/Automne_2026/PSY2008A.pdf), which names Karim Jerbi and Hamza Abdelhedi. The PDF was downloaded and its year verified. No PSY2007D/D1 syllabus is listed there; omit its older syllabus link as requested rather than substitute another section.

PSY2007D’s section title is “Laboratoire 1 – Connectivité et oscillations cérébrales”; the displayed English title is “Brain connectivity & oscillations laboratory.” Keep the stable `psy2007` ID and anchor while displaying section D. The generic catalogue title is only “Laboratoire 1.” The 2025 syllabus verified the section title but is no longer displayed.

University and summer-school panels share rounded corners, a left accent, padding, and grid height, with navy and warm surface colors respectively. University link labels use `short_label` where present to keep actions on one desktop row; canonical labels remain unchanged for learning-resource resolution. Avoid fixed panel heights or padded-out descriptions.

## Materials links in experience entries

Courses and summer schools use the same “View materials” jump as workshops. Notebook and slide links remain in Learning resources, resolved from the canonical teaching data. Entries may additionally render links marked `kind: context`: UdeM course pages, the verified PSY2008 2026 syllabus, and the Pathfinders program page. Keep material links in `teaching.yml` for resource resolution, but do not repeat them in the experience list. Arabs in Neuroscience has no materials link until a verified resource is available.

## Teaching news — 16 October 2026

Record one news entry per course offering or summer-school year in `updates.yml`, connected to its canonical teaching record through `connections.yml`. The archive now covers PSY2008 each fall from 2023–2026, PSY2007D from 2024–2026, Pathfinders each summer from 2024–2026, and Arabs in Neuroscience in summer 2024. Keep the existing `ta-2025` update ID for PSY2007D’s 2025 entry to preserve its permalink; PSY2008 has a separate 2025 entry.

Workshops have event entries: MAIN Educational (25 October 2024), Brainhack (2 October 2026), and the four delivered Future Imaginaries sessions (Niitsitapi, 19 March; Haudenosaunee, 3 April; Tkaronto, 17 June; Ka Hawaiʻi Pae ʻĀina, 20 November 2026). Hamza confirmed the November session on 27 November; its materials and News entry are implemented as recorded above. The undated crash course is a learning resource, without an invented launch announcement.

Annual coverage comes from the teaching records; precise workshop days come from the verified slide decks. Hamza confirmed on 16 October 2026 that Pathfinders starts on June 1 every year and Arabs in Neuroscience started on July 1. Hamza confirmed that all TA appointments start on September 1; use that date for every PSY2007D and PSY2008 annual entry, including 2023. The original PSY2008 story retains its publication date of 2 September 2023 and its existing URL. Hamza also confirmed the Tkaronto workshop date as 17 June 2026. News links to the teaching context, where the maintained materials are available; avoid copying current-year slide lists into historical announcements.

## RSA workshop recap — 26 October 2026

Added the supplied [MAIN 2024 RSA recap](https://www.linkedin.com/posts/hamza-abdelhedi_neuroai-research-main2024-activity-7261739449963704323-AzK7) as a canonical link in `teaching:main-rsa`, exposed beside the tutorial resources through the learning-resource link mapping, and linked from the existing MAIN 2024 news entry. The teaching photograph, slides, and GitHub tutorial were already present. No duplicate workshop or Talks entry was added.

Validation for the ACNEI / Aotearoa / RSA / HRAIM / NAISys batch: production build passed; 103 content connections across 160 records and strict validation of 73 HTML files passed with zero warnings. Verified every supplied post renders in its intended entry, both added images resolve, the RSA resource mapping renders its link, and photo captions contain no recap-source wording. No templates or CSS changed; original images were visually inspected, but browser layout checks were not repeated for this batch.

## Summer-school posts — 26 October 2026

- Added [Hamza’s Arabs in Neuroscience recap](https://www.linkedin.com/posts/hamza-abdelhedi_english-below-%D8%AB%D9%84%D8%A7%D8%AB%D8%A9-%D8%AC%D9%85%D8%B9%D8%A7%D8%AA-%D8%AA%D8%B9%D8%AF%D8%A7%D9%88-%D9%81%D9%8A%D8%B3%D8%B9-activity-7235734027003916292-VLzl) to the existing summer-school entry as a context link; the 2024 news activity reuses its resources. The post describes three weeks as a TA, supporting the existing role without establishing exact school dates.
- Added [CoCo Lab’s 2024 Pathfinders teaching announcement](https://www.linkedin.com/posts/karimjerbi_indigenous-ai-pathfinders-activity-7205293292555505664-Yvfl) and [Mila’s 2024 program update](https://www.linkedin.com/posts/mila-quebec_as-our-indigenous-pathfinders-in-ai-program-activity-7223741277916336131-gLYd) to the consolidated Pathfinders Teaching entry and its first-year news activity. The lab post names Hamza as an AI/CS teaching assistant. Mila’s post provides program context, not an individual teaching credit. Labels distinguish these 2024 posts from later teaching and existing 2026 materials.

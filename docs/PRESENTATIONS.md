# Talks & posters

**Status reconciliation, 28 November 2026:** this page remains closed for design review. Hamza confirmed a follow-up pass on previously closed pages. The dated checks below retain their original scope; this status update does not claim a new browser audit. Optional factual/material additions and deferred site-wide QA remain separate. See the [current handoff](SESSION-HANDOFF-2026-10-27.md).

Planning reconciled through 28 November 2026; implementation/source history below retains its original dates. Design and implementation are accepted and closed for this review. Removed the page-specific findings and plan references from WEBSITE_REVIEW.md at Hamza’s request. The content follow-ups below are deferred and do not block page completion. Not deployed.

## Sources and confirmed additions

Existing records live in `site/_data/presentations.yml`. Compare them with `_cv-src/presentations.tex`, historical stories, `site/_data/community.yml`, and `site/_data/mentoring.yml`. The CV is explicitly selective, not a complete presentation inventory.

Hamza confirmed on 24 October 2026:

- He presented a poster at USS 2022. Title, authors, and date are now verified from his supplied photo recap and the official schedule (see the 25 October update below).
- He presented a poster at CCN 2022. His supplied recap now verifies its title and poster file; the official program confirms the session/date. Connected to the existing `ccn-2022-face-representations` conference paper, while retaining the separate poster PDF.
- He is preparing a poster for MAIN 2026. Record as in preparation until presentation/acceptance status and date are supplied; do not describe it as already presented.
- His mentees have presented posters, including one that won an award. Presenter names, titles, events, dates, his role, and the award attribution are still missing from the local records.
- He gave a project talk at the UNIQUE scientific retreat. The existing story documents an invited MSc presentation on 20 October 2023; use that record unless he identifies another occasion.
- The NeuroAI workshop presentation was missing from the page. Its October 2023 story and the subsequently supplied recap confirm a poster; the recap photograph verifies three authors and is now displayed in Details. The full title and poster PDF remain unverified.
- MAIN 2022 included a lightning talk accompanying his poster. Keep that recording with the poster rather than duplicating the same contribution as a standalone talk.
- The current oral-presentation grouping mixes invited talks, reading-group presentations, and other formats. These distinctions should be visible, without inferring invitation status from event participation.
- Minimize duplication across Talks, Teaching, and Community, and include panel moderation in the presentation inventory.

## Inventory before this revision

Six oral records: MNE-Denoise at the MNE-Python sprint (August 2026); Artificial and Biological Neural Systems at ACNEI (June 2026); The myth of apolitical science and Deepfakes in warfare at the Against Military AI Reading Group (November and May 2024); face-recognition research at CIRCA Scientific Day (April 2024); Brain Similarity Scaling (November 2023).

Five poster records: NAISys 2024, CCN 2024, CNS 2024, COSYNE 2024, MAIN 2022. MAIN includes its Best Poster Award and lightning-talk recording. Repeated titles do not establish that files or presented results were identical across meetings.

Two panel records already maintained in `community.yml`:

- `main-careers-panel`: Career Perspectives in Neuro-AI, MAIN, 12 December 2022. Moderator; recording, photograph, and panelists available.
- `unique-dei-panel`: DEI and Ethics in Neuro-AI, UNIQUE Student Symposium, May 2024, Québec City. Moderator.

## Panel program verification — 25 October 2026

- [USS 2024 schedule](https://unique-students.github.io/2024/schedule.html): corrected the displayed title to “Ethics and EDI in Neuro-AI” and the date to 9 May 2024. Added panelists Lama Saouma, Nazanin Mohammadi, Colin Bredenberg, and Dane Malenfant, plus the program link. Moderation is confirmed by Hamza; this schedule names the panelists but does not name its moderator. Keep the stable `unique-dei-panel` ID.
- [MAIN 2022 speakers](https://www.main2022.org/speakers) and [schedule](https://www.main2022.org/schedule): confirmed the 12 December 2022 careers panel and Hamza’s moderator credit. Added the panelists’ affiliations as listed for that event and the Speakers & panelists link. Preserved the existing recording, program, photograph, and recap.
- Maintain both records once in `community.yml`; their full details appear under Panels on Talks & posters.

## Agreed organization

- **Talks:** research presentations with Invited or Contributed labels only where confirmed. Includes the UNIQUE retreat as an invited talk.
- **Lectures:** educational presentations, including ACNEI as an invited lecture.
- **Posters:** accompanying lightning talks and awards stay inside their poster record; in-preparation work is distinguished from completed presentations.
- **Panels:** the two existing moderation records, maintained once in Community data. Community shows short linked service references rather than repeating the full materials and notes.
- **Other presentations:** the two Against Military AI reading-group presentations.
- Teaching workshops stay on Teaching, linked once from this page rather than repeating the workshop catalogue.
- Mentee posters: keep presenter credit and award attribution explicit. For minimum duplication, make mentoring outcomes live under Teaching/mentoring, with a short link from Posters; if Hamza wants a collaborative-poster list here, label his role separately and maintain each output once.

## Deferred content follow-ups

**Resolved, 28 November:** MAIN 2026 panel/poster roles, title, dates and poster session are confirmed in the current records. The poster PDF and Africa-panel photograph are present; see the confirmation below. Earlier “In preparation” notes are historical.

- NeuroAI 2023 exact full poster title and poster file (session date and photograph are verified).
- Mentee poster presenters/titles/events/years, which poster won which award, and Hamza's role in each.
- Missing slide decks for CIRCA and Scaling, and poster files for CCN 2024, CNS 2024, and COSYNE 2024. Keep existing photographs and programs; add actual materials when supplied.
- Invitation/contribution labels for the MNE-Python sprint, Scaling, and UNIQUE Fellows talks. CIRCA is confirmed as a student lightning talk; ACNEI is classified as an invited lecture following the discussion.

## Implementation history

`site/collections/_pages/presentations.html` renders five sections in the agreed order: Talks, Lectures, Posters, Panels, Other. Following Hamza’s request to tighten the page on 24 October, each section is a compact bullet list inside a rounded panel with a colored top edge and softly washed heading. This preserves the design accents while tightening the entries. The desktop target is two lines: full title first, then date, location, type, venue, materials, and the Details toggle together. Locations sit immediately beside dates. Long content wraps naturally on smaller screens; no title is clipped. Entries have no individual card padding or separate date/section gutters. The opening has one short introduction, one Teaching link, and native section anchors. No page-specific JavaScript or new animations.

`site/_includes/presentation-entry.html` and `site/assets/_presentations-page.scss` own the entries. Slides, poster files, code, lightning-talk recordings, and panel recordings remain visible. Native “Details” dropdowns match Software’s Research & updates treatment: the label stays in place and a bordered, rounded panel with a subtle shadow opens below it without moving surrounding entries. The panel has no internal top divider. It contains descriptions, longer notes, photographs, secondary resources, and connected research/news. Panels fit the entry width on narrow screens, with scrolling for longer content. Titles remain complete, status/award labels remain visible, and resource targets retain at least 28px height with spacing. Existing presentation IDs and the `talks`/`posters` anchors are preserved.

The local page contains 20 entries: 5 talks, 1 lecture, 2 other presentations, 10 posters, and 2 panels. Two records use descriptive labels with `title_pending: true` until exact titles are supplied (MAIN 2026 and NeuroAI 2023). MAIN 2026 is explicitly “In preparation.” Missing invitation labels and unavailable materials are omitted. Mentee posters are recorded above as pending content, without guessed presenters or awards.

Presentation data groups are `talks`, `lectures`, `other`, and `posters`. Panel records are selected from `community.yml` using `presentation_group: panels`; their existing Community anchors remain valid and link to the full entries here. Update each panel only in that shared record. All lists retain author-maintained order; year-only dates do not imply an exact month/day. The new UNIQUE retreat and NeuroAI entries are connected to their existing news records.

## Verification — 24 October 2026

- Software-style floating dropdown revision: production build and strict validation passed with zero warnings; desktop opening verified without reflow.

- After restoring section panels and moving locations beside dates: production build and strict output validation passed (73 HTML files, zero validator warnings). Chrome desktop and 320px previews confirmed the restored surfaces, visible locations, and natural wrapping.
- After the earlier compact-list revision: production build and strict output validation passed again (73 HTML files, zero validator warnings). Chrome desktop and 320px layouts checked; materials and Details share a wrapping row, expanded content stays under its entry, and keyboard closing works. The broader checks below were completed on the preceding layout.
- Production Jekyll build passed. Strict output validation passed for 73 HTML files, including internal routes/assets, metadata, JSON-LD, and CV provenance; zero validator warnings. Existing Sass/Ruby deprecation warnings remain separate maintenance work.
- Content-reference validation passed: 94 bidirectional connections, 145 records.
- Chrome desktop plus responsive 320, 390, 768, 1024, and 1440px previews: opening, rows, long titles, and resource wrapping inspected. Desktop poster and panel sections and the expanded panel photograph checked. Long poster titles and expanded related links also checked at 390px.
- Section anchors updated the URL and focused headings in the normal desktop preview. The MAIN panel disclosure opened by mouse and closed by keyboard; its notes, photograph, and secondary resources were retained.
- With JavaScript disabled, presentation content, the Panels anchor, and the panel disclosure remained usable. JavaScript restored afterward.
- Generated inventory check passed: five sections, 18 unique presentation entries, and both Community cross-links. The MAIN Community panel link was also followed in Chrome and reached its presentation entry with the recording available.
- Physical-device, comprehensive screen-reader, Safari text-only enlargement, and remaining site-wide checks are deferred to the final pass. External materials were preserved, not comprehensively revalidated in this revision.

On 25 October, Hamza requested image links in both MAIN 2022 dropdowns. Added “Panel photo” to the careers panel and “Award photo” to the poster/lightning-talk entry, pointing to the existing full-size assets. The latter shows the award ceremony, not the lightning talk. The panel’s existing clickable photograph remains. These are secondary dropdown resources; the visible row retains its primary recording/poster links.

Hamza also supplied the [USS 2022 poster-session recap](https://www.linkedin.com/posts/hamza-abdelhedi_some-highlights-from-the-poster-session-during-activity-6940826483342921728-6Y7e). Its photographs verify the full poster title and authors; its first-day description and the [official schedule](https://unique-students.github.io/2022/schedule) establish 9 June 2022. Replaced the placeholder title and added the photograph, Poster photo, My recap, and Program inside the existing Details dropdown. Asset provenance is in `site/images/uss-2022/README.md`. The MAIN award entry also now has an explicit Award photo link beside its existing recap and conference links.

Verification for this update: production build passed; content references passed (97 bidirectional connections, 156 records); strict output validation passed for 73 HTML files with zero warnings. Chrome desktop confirmed the USS photograph and all three links inside the floating dropdown. The generated MAIN award photo link resolves to the existing local image.

Following Hamza’s next request, the MAIN 2022 poster dropdown also displays the award photograph directly, using the same clickable image treatment as USS. Removed its research summary; author credits, lightning-talk context, and resource links remain.

The supplied [CCN 2022 recap](https://www.linkedin.com/posts/hamza-abdelhedi_ccn2022-neuroscience-deeplearning-activity-6972565256703201281-QgWp) verifies its poster title and links to the original poster. Added the unmodified PDF export, a directly displayed conference photograph in Details, recap/program links, authors, and poster number. The [official program](https://2022.ccneuro.org/view_paper9ea6.html?PaperNum=1320) confirms 25 August 2022 in San Francisco. Connected the presentation to the existing conference publication without duplicating the paper. Asset provenance is in `site/images/ccn-2022/README.md`.

CCN update validation: production build passed; 98 bidirectional connections across 156 records validated; 73 generated HTML files passed strict validation with zero warnings. Checked the exported poster visually, the dropdown photo and scrolling in Chrome, and the generated PDF/photo/publication links.

The CCN photograph now displays a tight crop around the poster, as requested. Optional `image.crop` coordinates in source pixels control the responsive viewport in `presentation-entry.html`; the original photograph remains intact and available through its full-image link. No generated reconstruction is used, so the scientific content remains unchanged.

Hamza supplied the [NeuroAI 2023 recap](https://www.linkedin.com/posts/hamza-abdelhedi_neuroai-airesearch-aiinnovation-activity-7118736641099202560-VnSE). Added its poster close-up directly in Details, the three legible authors, and Poster photo, My recap, and Program links. The [official workshop website](https://www.neuroaimontreal.com/) verifies 10–13 October 2023 at Mila; this is the event range, not a specific poster-session date. At Hamza’s request, the displayed title is “Linking human and artificial neural representations underlying face recognition,” following the earlier MAIN poster. Retained `title_pending: true` because the photograph cuts off the exact full title. No poster PDF was supplied. The existing connection to the workshop news remains; no duplicate event was created. Image provenance is in `site/images/neuroai-2023/README.md`.

Added the photograph of Hamza beside his COSYNE 2024 poster from the already-linked recap directly inside Details, with a full-image Poster photo link. The CCN 2022 recap photograph was already present and remains cropped to the poster. No CCN 2024 recap was found in the current records; do not assign another conference's photograph to that entry. COSYNE image provenance and the dead legacy materials URL are documented in `site/images/cosyne-2024/README.md`.

Added the missing OHBM 2023 poster from [Hamza's supplied recap](https://www.linkedin.com/posts/hamza-abdelhedi_ohbm2023-neuroscience-brainmapping-activity-7090430782934007809-f-2T): full title, three authors, poster 2669, original PDF, and a photo of Hamza beside the poster displayed in Details. The [official announcement](https://www.ohbmbrainmappingblog.com/blog/new-meeting-dates-for-ohbm-2023-in-montreal-july-22-26-2023) confirms the meeting dates of 22–26 July 2023 in Montréal. Connected the entry to face-familiarity research. The recap's NeuroAI Creative Hacknight is already recorded in Community and was not duplicated. Asset provenance is in `site/images/ohbm-2023/README.md`.

OHBM verification completed 26 October 2026: production build passed; content references passed (99 bidirectional connections, 157 records); strict validation passed for 73 HTML files with zero warnings. The generated page has 19 unique presentation entries, and the OHBM photograph, poster PDF, and internal links resolve correctly. The poster PDF was visually inspected against the recap photograph.


## Poster date audit — 26 October 2026

Display the scheduled presentation day(s) where an assignment can be established. Keep MAIN's conference ranges explicit rather than inventing a single assigned day. Dates below supersede the initial event-range metadata described earlier in this handoff.

| Entry | Displayed date | Evidence and precision |
| --- | --- | --- |
| MAIN 2026 | 29–30 October 2026 | [Centre UNIQUE registration](https://www.eventbrite.ca/e/main-2026-tickets-1999313181546): conference dates only; still In preparation, session unconfirmed. The description's isolated 2025 typo conflicts with its heading and explicit 2026 conference dates. |
| NAISys 2024 | 29 September 2024 | [Official abstract book](https://meetings.cshl.edu/posters/naisys24/naisys2024_AbstractBook.pdf): Hamza's title is the first entry under Poster Session I; the schedule assigns Session I to Sunday, 14:00–16:30, during the 28 September–2 October meeting. The book's indexed text was available, but direct download returned 404. [Official abstract listing](https://meetings.cshl.edu/abstracts.aspx?meet=NAISYS&year=24) confirms the poster. |
| CCN 2024 | 6 August 2024 | [Poster assignments](https://2024.ccneuro.org/poster-sessions/?view=all): A131, Hamza Abdelhedi. [Session schedule](https://2024.ccneuro.org/poster-sessions/): Session A, Tuesday 6 August, 16:15–18:15. |
| CNS 2024 | 16 April 2024 | [Program](https://www.cogneurosociety.org/documents/CNS_2024_Program_Booklet.pdf): F155 on PDF page 138; Session F on Tuesday 16 April, 08:00–10:00, PDF page 7. Schedule rendered and visually checked. |
| COSYNE 2024 | 1 March 2024 | [Program](https://www.cosyne.org/s/Cosyne2024_program_book.pdf): 2-050 in Session 2, Friday 1 March (PDF pages 34/36; abstract page 187). Session heading rendered and visually checked. |
| NeuroAI 2023 | 11 October 2023 | [Schedule](https://www.neuroaimontreal.com/s/IN-BIC-Fall-2023-Schedule-updated-21-sep.pdf): the workshop's poster session is Wednesday 11 October, 16:30–18:30. PDF page 4 rendered and visually checked; its grid also corrects a Tuesday-date typo in the prose schedule. |
| OHBM 2023 | 25–26 July 2023 | Poster 2669 verified in Hamza's recap/photo. [Participant-preserved stand-by instructions](https://github.com/fengpujie/OHBM) assign numbers 1352–2695 to 25 and 26 July, 12:45–14:45. This assignment is inferred from the number range; the instruction copy is a secondary source. |
| MAIN 2022 | 12–13 December 2022 | [Official schedule](https://www.main2022.org/schedule) lists posters on both days. No individual poster-day assignment found; accompanying lightning talk is already confirmed on 13 December. |
| CCN 2022 | 25 August 2022 | Existing exact date retained: [official paper/session record](https://2022.ccneuro.org/view_paper9ea6.html?PaperNum=1320), P-1.4, 19:30–21:30. |
| USS 2022 | 9 June 2022 | Existing exact date retained: first-day recap and [official schedule](https://unique-students.github.io/2022/schedule), 15:45–17:30. |

All session times quoted in entry details are local to the event. No talk, lecture, or panel dates were changed.

Date-audit validation: production build passed; 99 bidirectional connections and 157 records validated; 73 HTML files passed strict validation with zero warnings. Verified all ten rendered poster dates and retained MAIN 2026’s In preparation status.

## UNIQUE Scientific Retreat recap — 26 October 2026

Hamza supplied his [retreat recap](https://www.linkedin.com/posts/hamza-abdelhedi_scientificresearch-neuralnetworks-facerecognition-activity-7125119224963829761-nh5L). Replaced the `unique-retreat-2023` placeholder with the exact title supplied there, removed `title_pending`, and retained the confirmed invited-talk label and 20 October 2023 date. Added Mont-Tremblant (also printed on the recap banner), a photograph directly in Details, and Talk photo / My recap links. The existing event-organizing and news connections remain; no duplicate record was added. Image provenance is in `site/images/unique-retreat-2023/README.md`.

Validation for these additions: production build, 99 content connections across 157 records, and strict output validation for 73 HTML files passed with zero warnings. Confirmed image dimensions and local assets, and visually inspected the retreat Details dropdown and CuttingEEG entry in desktop Chrome. No template or design changes; mobile checks were not repeated for these content additions.

## Additional supplied recaps — 26 October 2026

- **Brain Similarity Scaling:** the [supplied recap](https://www.linkedin.com/posts/hamza-abdelhedi_exciting-news-last-month-my-colleague-activity-7138905084477739009-novn) identifies the fifth CERC AAI workshop, “AI @ Scale: Capabilities & Alignment,” and co-presenter Jordan O’Byrne. Its second image is the title slide, dated **4 November 2023**. Replaced the old fourth-workshop label and month-only date; added the title slide directly in Details, plus the full-image, recap, and workshop links. No full slide deck was inferred from the single image.
- **UNIQUE Fellows Get-Together:** added `presentations:unique-fellows-2023` under Talks, dated **22 November 2023**, Mila, Montréal. The [recap](https://www.linkedin.com/posts/hamza-abdelhedi_thrilled-to-once-again-share-the-latest-findings-activity-7141441804096196609-xBAb) supplies the full title and presentation photo; the [official program](https://unique-students.github.io/2023/get-together) confirms the title, date, and 16:30–16:45 talk slot. Connected it to the existing organizing entry, news, and face-familiarity research. Invitation status remains unspecified.
- **CIRCA:** the [recap](https://www.linkedin.com/posts/hamza-abdelhedi_as-a-circa-centre-interdisciplinaire-sur-activity-7196872031416578048-EEO9) and title slide correct the date to **1 May 2024** and title to “Temporal dynamics of face recognition: Insights from combining MEG and Artificial Neural Networks.” The [official event page](https://circa.openum.ca/evenements/apres-midi-scientifique/), retrieved successfully via curl, places Hamza among student flash presentations (15:50–16:45). Labeled Lightning talk. Its French program title describes the same project; retain the English title on the actual slide. Added the original title image in Details and event/recap/image links. No associated poster or invited status was inferred.

Image provenance is recorded in the corresponding `site/images/scaling-2023`, `unique-fellows-2023`, and `circa-2024` READMEs. The UNIQUE gathering and Scaling news summaries now state the documented presentations. Existing news dates and URLs remain unchanged.

Validation for this recap batch: production build passed; 102 content connections across 158 records and strict output checks for 73 HTML files passed with zero warnings. Verified all four updated/new entries render once, their local image dimensions match the files, and the talk images remain inside Details. Original images were visually inspected; no CSS or template changes were made and browser layout checks were not repeated for this batch.

## MNE organizational post — 26 October 2026

Added the supplied [MNE release and sprint post](https://www.linkedin.com/posts/mne-tools_%F0%9D%97%A0%F0%9D%97%A1%F0%9D%97%98-%F0%9D%9F%AD%F0%9D%9F%AD%F0%9D%9F%AF-%F0%9D%97%B6%F0%9D%98%80-%F0%9D%97%BC%F0%9D%98%82%F0%9D%98%81-available-now-activity-7504233959594106881-chWB) to the MNE-Denoise talk’s Details resources. The label identifies it as an MNE organizational announcement covering version 1.13 and the Paris sprint, not a personal recap or a recording of the talk. The existing news and Community entries retain their links to the talk; the news now also exposes the post via the Community record’s resources.

## ACNEI and NAISys supplied posts — 26 October 2026

- **ACNEI:** linked [personal recap](https://www.linkedin.com/posts/hamza-abdelhedi_last-night-ended-at-6-am-montreal-time-but-activity-7462588803803877377-z725), [organizer acknowledgment](https://www.linkedin.com/posts/african-computational-neuroscience-education-initiative-acnei-melvien_computationalneuroscience-acneicomputationalneuroscienceintriductoryschool-activity-7462487408614412288-JhXA), [CoCo Lab announcement](https://www.linkedin.com/posts/karimjerbi_the-coco-lab-is-extremely-proud-that-our-activity-7457549408876974080-k6h-), and [lecture announcement](https://www.linkedin.com/posts/hamza-abdelhedi_ill-be-giving-a-lecture-on-biological-and-activity-7457440230548140032--wrs) inside the existing lecture’s Details. Both advance announcements explicitly say **19 May 2026**; the speaker graphic gives school dates 11–22 May. Corrected the previous June date, retained Invited lecture and the existing slide PDF, and added the original speaker graphic. Added one news activity connected to this lecture. No duplicate Teaching record.
- **NAISys:** added [personal recap](https://www.linkedin.com/posts/hamza-abdelhedi_this-past-week-i-had-an-incredible-time-activity-7249084914090807296-oIUR) to the poster and existing news entry. The first photo shows Hamza at poster 36 and its three authors; added that photo directly in Details plus a Poster photo link. Retained the previously verified 29 September 2024 date. Image provenance is in the corresponding asset READMEs; captions contain event context without recap-source wording.

Validation for the ACNEI / Aotearoa / RSA / HRAIM / NAISys batch: production build passed; 103 content connections across 160 records and strict validation of 73 HTML files passed with zero warnings. Verified every supplied post renders in its intended entry, both added images resolve, the RSA resource mapping renders its link, and photo captions contain no recap-source wording. No templates or CSS changed; original images were visually inspected, but browser layout checks were not repeated for this batch.

Added the MNE sprint group photograph to `mne-denoise-talk` on 26 October 2026, directly in Details with a Sprint photo link. The caption identifies the Paris sprint, with provenance in `site/images/mne-sprint-2026/README.md`. Original photograph visually inspected; production build, content references, and strict site validation passed (73 HTML files, zero warnings). Verified the image renders once inside the talk dropdown with matching dimensions and its full-image link. No template or style changes.

Presentation dropdown refinement, 26 October 2026: removed the separate Title slide resource links from CIRCA and Brain Similarity Scaling, preserving their inline images. All presentation Details elements share the native `name="presentation-details"` group, so opening one closes the previous disclosure across all five sections, including panels. No JavaScript or layout changes required.

## MAIN 2026 confirmation — 28 November 2026

Verified Hamza’s MAIN 2026 contributions against `main2026.org/program` and `main2026.org/abstracts`:

- **Panel (`community:main-2026-africa-panel`, `presentation_group: panels`):** *Neuro-AI in Africa: Challenges and Opportunities* (Co-chair & moderator with Karim Jerbi, 30 October 2026, HEC Montréal; panelists Alex Gideon, Anita Esi Eshun, Roy Eyono, Abdel Njupoun, Tom George, Oumayma Gharbi, and Emily Coffey). Rendered under Panels on `/presentations/` and `/community/neuroai/`. The supplied panel photograph is displayed on Neuro-AI and in the canonical presentation record, with a full-image link.
- **Poster (`presentations:main-2026`):** replaced the in-preparation placeholder with *Neural trajectories of decision-making reveal motor commitment and ongoing sensory evidence tracking* (29 October 2026, Poster Session #1, Poster 1D; Hamza Abdelhedi, Thomas Thiery, Pierre Rainville, Paul Cisek, and Karim Jerbi), linked to `research:dynamic-decision-making` and a matching News record (`update:main-2026`). The supplied poster PDF is linked from the current record.

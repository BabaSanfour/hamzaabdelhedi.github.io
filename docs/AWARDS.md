# Awards page handoff

**Status reconciliation, 28 November 2026:** this page remains closed for design review. Hamza confirmed a follow-up pass on previously closed pages. The dated checks below retain their original scope; this status update does not claim a new browser audit. Optional factual/material additions and deferred site-wide QA remain separate. See the [current handoff](SESSION-HANDOFF-2026-10-27.md).

Updated 21 October 2026. The requested content review, visual pass, news connections, final Ambassador shortening, and dedicated browser QA are implemented locally. This handoff does not imply deployment. Detailed citations and historical caveats live in [Awards source evidence](AWARDS-SOURCES.md).

## Current state

- `/awards/` contains 17 recognitions. Filters show 10 scholarships, 5 travel-support entries, and 3 distinctions; category counts overlap because Imbizo belongs to both scholarships and travel support. All counts it once.
- Every card has one News link. Eleven historical updates fill the previous gaps; both COSYNE grants share the existing conference update while remaining separate award cards.
- Imbizo is labeled **Travel support + scholarship**, with **Full fee waiver + travel grants** and the verified €1,550 course-fee coverage.
- The Ambassador card has a short description that fits beside its image at the reviewed desktop width. Its news and community records retain the full summit context.
- Home and About retain their independent recognition presentations; the full archive is not duplicated there.
- On 25 October 2026, added an explicit **Award photo** resource to the MAIN 2022 distinction, alongside its existing clickable photograph, recap, and conference links.

## Files and responsibilities

| Purpose | Source |
| --- | --- |
| Award content, categories, dates, funding, images, source links | `site/_data/recognition.yml` |
| News records and date precision | `site/_data/updates.yml` |
| Bidirectional links to news, education, projects, posters, community | `site/_data/connections.yml` |
| Archive grouping and entry markup | `site/collections/_pages/awards.html`, `site/_includes/award-entry.html` |
| Layout and palette | `site/assets/_awards-page.scss` |
| Filters, URL state, staggered positioning, timeline path | `site/js/awards.js` |
| Contextual destination labels | `site/_includes/connection-link.html` |
| News resources and dates | `site/_includes/news-item.html`, `news-brief.html`, `related-posts.html` |
| AGRISITTER story | `site/collections/_pages/supcom-challenge.html`, `site/assets/_challenge-story.scss` |
| Content and layout checks | `scripts/validate-content-links.rb`, `scripts/test-awards-layout.cjs` |

Image provenance remains beside the assets in `site/images/agrisitter/README.md`, `site/images/ieee-entrepreneurship/README.md`, `site/images/main-2022/README.md`, and `site/images/smart-green/README.md`.

## Layout

Scholarships use navy, travel support teal, and distinctions warm gold. Cards have thin category-colored top edges, pale category badges, and subtle category washes on featured entries. Compact year pills and a neutral path carry the chronology. Funding remains distinct from the description, with original currencies and annual/monthly units intact.

Above 900 px, alternating cards start about 60% down the preceding card, including across year boundaries. Same-column clearance takes precedence for unequal heights. Chronological DOM order and descending start positions are preserved. At 900 px and below, entries return to normal stacked flow with the timeline on the left.

Illustrated cards keep titles, organizations, and funding full-width. The complete image sits left of the description, with the caption below both and links below the caption. Phones stack image and description. Images link to their full-resolution local files. Keep descriptions concise and resource labels short; links wrap naturally on smaller screens. UNIQUE MSc remains text-only without its former logo or caption.

## Filtering and path rendering

`group` selects the primary palette. Optional `additional_groups` adds filter memberships, and `type_label` supplies a combined visible label. These become `data-award-type` and `data-award-types`; visible records, not memberships, determine the result count.

The single-select filters use `?type=scholarships`, `?type=distinctions`, or `?type=travel`; All omits the parameter. Other query parameters survive. Back/Forward restores filters, and a direct record/year anchor overrides an incompatible filter so the destination remains reachable.

Visible entries alternate after filtering and empty years collapse. Positioning and the decorative SVG recalculate after filtering, resizing, font loading, or card-size changes. Card bodies are observed for late image/text reflow. Without JavaScript, all entries remain server-rendered in sequential rows with a CSS timeline and hidden filters. No animation is added.

## Content maintenance

- Keep record IDs and story routes stable. `year` controls grouping; verified `sort_date` controls order within a year. Undated records retain year-only precision.
- Distinguish receipt/start dates, competition years, event dates, and announcement dates. Never turn an event or post date into a grant-payment date.
- Preserve owner-confirmed amounts, currencies, and periods. Do not replace historical amounts with current program rates or calculate aggregate funding.
- Add relationships once in `connections.yml`; use canonical project, education, presentation, and community destinations. Every award must have an incoming `update:` connection; the content validator enforces this.
- News may reuse source links through `resources_from: awards:<id>`. Month/year-only news uses `date_precision: month` or `year`; the first day is only a sorting placeholder and is not displayed.
- Keep the two COSYNE awards separate. They supported the same event, but have different sponsors, amounts, and criteria.
- Keep official source links and source caveats in [the evidence document](AWARDS-SOURCES.md). Missing historical evidence is a precision limit, not an instruction to invent details or reopen completed content review.

Key date decisions to preserve:

| Record | Award/event date | News distinction |
| --- | --- | --- |
| Imbizo | Program: 12 January–1 February 2026 | Program dates do not establish receipt date |
| UNIQUE PhD | 2025–2026 competition | Existing March 2025 news month; actual funding start unconfirmed |
| Medicine merit | Started 1 September 2024; 2024–2027 support | Announced 24 September 2024 |
| ESP MSc merit | Announced April 2024 | Receipt date unspecified |
| CIRCA | Received September 2023 | Announced 20 September 2023 |
| CerebrUM | Received March 2023 | Announced 14 August 2023 |
| UNIQUE MSc | 2023–2024 competition | Announced 29 June 2023; funding months unspecified |
| DIRO / Mitacs | 2023 / 2021 only | Year-only news display |
| MAIN poster | December 2022 conference | January 2023 recap is not the award date |
| IEEE Ambassador | Recognition announced 27 February 2021 | Recognizes the November 2020 summit |
| SUP’COM challenge | 18 July 2020 | March video publication is not the award date |
| COSYNE grants | Conference: 29 February–5 March 2024 | Existing conference news retained |
| RBIQ | CNS: 13–16 April 2024 | Recap published 22 April; official event dates prevail |
| Smart Green Island | Makeathon: 4–7 March 2020 | Grant followed core organizing in Tunisia in September 2019 |
| National Merit | September 2018–October 2021 | Monthly rates retained; paid-month count unspecified |

## Verification

Latest build, content, output, and regression checks passed on 21 October 2026:

- Production Jekyll build and `git diff --check`.
- Content references: 92 bidirectional connections, 136 records.
- Generated-site validation: 72 HTML files, internal routes/assets and metadata, zero warnings.
- Three layout tests: chronological stagger/clearance, dual-category filtering/history/anchors, and responsive/late-content resizing.
- Generated HTML audit: all 17 award cards link to exactly one existing news item; DIRO and Mitacs news render only their verified years.
- Chrome inspection at 320, 390, 768, 1024 px and full desktop width, including illustrated entries, footer clearance, both Imbizo filters, and the Ambassador news destination. The final shorter Ambassador card was rebuilt and visually checked on desktop.
- Dedicated no-JavaScript, reduced-motion, keyboard, 200%/400% page zoom, and Safari text-only enlargement samples are recorded in [Home and Awards QA](HOME-AWARDS-QA.md), including the shared mobile-menu focus fix.

Commands for future implementation changes:

```sh
BUNDLE_GEMFILE=site/Gemfile JEKYLL_ENV=production bundle exec jekyll build --source site --destination _site
ruby scripts/validate-content-links.rb
ruby scripts/validate-site-output.rb --cv-source _cv-src _site
node --test scripts/test-awards-layout.cjs scripts/test-navigation-focus.cjs
git diff --check
```

## Remaining QA

No requested award content edit or defect from the dedicated browser pass remains. Physical-device testing and comprehensive screen-reader validation remain sitewide follow-ups under A11Y-05 in [Website review](../WEBSITE_REVIEW.md). See the [QA record](HOME-AWARDS-QA.md) for exact coverage and limits.

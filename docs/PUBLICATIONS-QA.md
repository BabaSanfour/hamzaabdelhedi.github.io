# Publications QA

**Status reconciliation, 28 November 2026:** this page remains closed for design review. Hamza confirmed a follow-up pass on previously closed pages. The dated checks below retain their original scope; this status update does not claim a new browser audit. Optional factual/material additions and deferred site-wide QA remain separate. See the [current handoff](SESSION-HANDOFF-2026-10-27.md).

Checked locally on 21 October 2026 against the production Jekyll build at `http://127.0.0.1:8030/publications/`. This records sampled browser and source checks, not deployment or comprehensive accessibility conformance.

## Fix

The French MSc thesis title lacked a language marker. Its record now declares `title_lang: fr`; shared publication headings and related title links render that language on the title only. The English abstract and surrounding controls retain the page language. The optional field is documented in `site/schemas/publication.md`.

## Browser coverage

| Check | Observed result |
| --- | --- |
| Responsive layout | Chrome at 320, 390, 768, 1024, and 1440 CSS px, with 844 px viewport height. Sampled openings, full long titles, figures, author lines, metadata, and actions fit without visible clipping or overlap. The accepted narrow layout keeps the figure beside the title and the remaining content below. |
| Keyboard filtering at 320 px | Type and Year disclosures open by keyboard; checkboxes update URL and result count. Conference papers show 3/15; adding 2026 produces the empty state. Its Reset restores 15/15 and focus to Search. Escape restores focus to the disclosure summary. |
| Long records at 390 px | `?q=PNPL&year=2026` restores two records. The 21-author disclosure expands into readable wrapped text; focus continues to Abstract. Expanded abstract text wraps within the card. |
| Figure preview at 320 px | Keyboard activation opens the native dialog with Close focused. Image, caption, attribution, and full-size link fit. Background content is excluded from the accessibility tree while open. Escape from inside the dialog restores the figure trigger. Tab can reach browser chrome after the final dialog link; underlying page controls remain inert. |
| Browser zoom | Chrome's zoom UI explicitly confirmed 200% and 400%. Sampled publication titles, author text, actions, header, and filters reflow. At 400%, the Type disclosure and its first checkbox remain reachable with visible keyboard focus. |
| JavaScript disabled at 320 px | All 15 publication headings remain exposed; inactive filters disappear. Server-rendered navigation and citation links remain available. The opening and first record fit. Figure-file navigation and citation downloads were not exercised in this browser sample. |

Chrome JavaScript and page zoom were restored after testing. Safari loaded the filtered thesis page successfully, but text-enlargement shortcuts produced no verified change and its View menu reported the text-size controls disabled. That check is **unverified**; the temporary Safari window was closed.

## Source and automated verification

The 15 scientific figures have descriptions of their depicted content, rather than only their paper titles. Captions, attribution, and full-resolution destinations remain intact. Search has an accessible label; results use a polite status region; abstracts and author disclosures use native `details` elements. These are source/accessibility-tree observations, not screen-reader results.

Passed after the language fix:

```sh
npm run bookshop-live
BUNDLE_GEMFILE=site/Gemfile JEKYLL_ENV=production bundle exec jekyll build --source site --destination _site
node --test scripts/test-publication-filters.cjs
ruby scripts/validate-content-links.rb
ruby scripts/validate-site-output.rb --cv-source _cv-src _site
git diff --check
```

Results: 16 publication tests passed, 92 bidirectional connections across 136 records validated, and 72 generated HTML files passed the strict output validator with zero warnings. Existing Sass deprecation warnings remain in the build. The tests cover URL/history restoration, search normalization, filter disclosure behavior, focus restoration, and citation-copy fallback; automated history and clipboard results should not be read as browser interaction coverage.

A generated-HTML spot check also confirmed 15 publication headings, 15 existing full-size figure destinations, 15 citation files, nonempty publication image alternatives, one French archive heading, and one related French title link. The English abstract does not inherit the title's French language.

## Remaining coverage

Safari text-only enlargement, physical touch devices, comprehensive screen-reader testing, measured contrast/target-size auditing, and an exhaustive browser/state matrix were not completed. Those limits remain under A11Y-05 and the color/typography findings in the [remaining review](../WEBSITE_REVIEW.md). No layout defect remains from the Chrome samples above. Further page work requires Hamza's confirmation.

On 22 October 2026, Hamza deferred Safari text-only enlargement, physical-device testing, and comprehensive screen-reader testing to the final pass after all pages are revised. These checks remain open.

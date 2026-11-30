# Home and Awards QA

**Status reconciliation, 28 November 2026:** this page remains closed for design review. Hamza confirmed a follow-up pass on previously closed pages. The dated checks below retain their original scope; this status update does not claim a new browser audit. Optional factual/material additions and deferred site-wide QA remain separate. See the [current handoff](SESSION-HANDOFF-2026-10-27.md).

Verified locally on 21 October 2026 against the production Jekyll build served at `http://127.0.0.1:8030/`. This records browser samples and regression checks, not deployment or a comprehensive accessibility certification.

## Fixes from this pass

- **Mobile navigation:** Chrome can report layout rectangles for links inside a closed `details` element. The focus loop incorrectly included those hidden More links, allowing Tab to escape the overlay. `site/js/common.js` now excludes descendants of closed disclosures except their summary. Two regression tests in `scripts/test-navigation-focus.cjs` cover both focus-loop directions, expanded More, Escape restoration, and the desktop transition.
- **Home title access:** publication previews and talk titles kept their two-line clamp on keyboard focus. Their CSS now expands the full title on focus or hover. Verified the long face-familiarity publication title in Safari with enlarged text: the full title appears inside its focus outline and the card grows naturally.

## Rendered coverage

| Check | Home | Awards |
| --- | --- | --- |
| Responsive layout | Chrome samples at 320, 390, 768, 1024, and 1440 CSS px; hero, compact portrait/spotlight, section transitions, activity columns, and footer | Current illustrated cards, filters, chronology, and footer sampled at 320–desktop widths across the implementation pass; renewed narrow fallback and zoom checks below |
| Keyboard | Mobile menu forward/reverse loop, collapsed/expanded More, nested Escape, opener focus restoration; background excluded while open; news region scroll; visible link focus and full-title access | Travel and distinctions filters, selected state/result count/URL agreement, and focus into card resources |
| Browser zoom | Chrome 200% and 400%: opening/header and introduction reflow | Chrome 200% and 400%: wrapped filters, readable card text/resources, keyboard filtering, and illustrated-card layout |
| Text-only enlargement | Safari, four Option–Command–Plus increments (approximately doubled text), with unchanged image/container widths: hero, research/publication cards, activity columns, and footer | Same Safari setting: opening/filter wrapping, staggered card clearance, funding/resources, and illustrated Ambassador/MAIN content |
| JavaScript disabled | Chrome at 320 and 1024 px: primary navigation remains visible; native More works; server-rendered spotlight content remains available without carousel controls | Chrome at 320 and 1024 px: all 17 records remain available; inactive filters hidden; sequential timeline, deep anchors, last card, and footer remain usable |
| Reduced motion | Chrome emulation: carousel holds its slide without automatic rotation; manual Next changes the slide | Chrome emulation: travel filter updates to five recognitions; no transition required to reach results |
| Back to top | Floating control in the 1440 px desktop gutter; footer return link and restored header keyboard position | Shared footer remains below the final record in narrow fallback |

Safari text enlargement is recorded by its reproducible keyboard increments, rather than claiming a browser-displayed exact 200% value. Chrome's 200% and 400% page zoom values were explicitly verified in its zoom UI. Browser settings were restored after testing.

## Automated verification

All passed after the fixes:

```sh
BUNDLE_GEMFILE=site/Gemfile JEKYLL_ENV=production bundle exec jekyll build --source site --destination _site
ruby scripts/validate-content-links.rb
ruby scripts/validate-site-output.rb --cv-source _cv-src _site
node --test scripts/test-awards-layout.cjs scripts/test-navigation-focus.cjs
git diff --check
```

Results: 92 bidirectional connections, 136 records, 72 generated HTML files, zero output-validator warnings, and five passing layout/navigation tests. The build still emits existing Sass deprecation warnings; those remain maintenance work.

## Limits

No physical touch-device testing, comprehensive screen-reader audit, or exhaustive browser/viewport/state matrix was performed. Responsive previews do not substitute for physical devices. Native accessibility-tree inspection verifies exposed names/states but is not a screen-reader test. Keep those broader checks under A11Y-05 in the [remaining review](../WEBSITE_REVIEW.md). No further Home/Awards defect remains from the sampled checks above.

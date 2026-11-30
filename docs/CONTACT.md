# Contact page handoff

**Status reconciliation, 28 November 2026:** this page remains closed for design review. Hamza confirmed a follow-up pass on previously closed pages. The dated checks below retain their original scope; this status update does not claim a new browser audit. Optional factual/material additions and deferred site-wide QA remain separate. See the [current handoff](SESSION-HANDOFF-2026-10-27.md).

Accepted as complete for this revision on 24 October 2026. Contact-page findings have been removed from the website review; project-page contact links remain under PROJ-13. Changes are local and have not been deployed.

## Layout and content

A short “Let’s talk” opening leads to an email panel and secondary profile links. The email remains visible, selectable, and a direct mailto link. Copy email is an optional enhancement. Location is ordinary text, with a separate “Territorial acknowledgment” link to the existing Concordia acknowledgment resource. The closing invitation preserves mutual support and welcomes students and people navigating academia, especially people minoritized in Neuro-AI. Introductory and supporting prose are limited to 64ch. The two columns stack at 680px.

No contact form, response-time promise, new availability claim, or new factual profile information was introduced. Contact links from project-page endings remain a separate review item for those pages; this revision does not redesign projects or the CV.

## Ownership and behavior

- `site/_includes/contact-content.html`: markup and editorial copy.
- `site/assets/_profile-pages.scss`: Contact-scoped styles; About styling remains separate.
- `site/_data/links.yml` and `site/_data/profile.yml`: canonical email, profiles, and location.
- `site/js/contact.js`: reveals Copy email when the Clipboard API is available, reports success through a polite status message, and gives manual-copy guidance on failure. The button is initially hidden; ordinary contact links remain available without JavaScript.
- `site/collections/_pages/contact.html`: page metadata and the page-specific script.

## Local checks

Production Jekyll build and strict generated-site validation with CV provenance passed: 72 HTML files and zero warnings. JavaScript syntax check passed. Chrome inspection covered desktop, 768px, and 320px layouts, including the full lower content at 320px. Email, location, and profile links fit within their columns. Copy email showed success feedback after mouse activation and keyboard Space activation; focus remained on the button with a visible outline.

The browser clipboard contents were not independently verified. The Clipboard API rejection path and no-JavaScript fallback were reviewed in source rather than separately exercised in a browser. Comprehensive screen-reader, Safari text-only enlargement, physical-device, and full zoom/reflow testing remain in the deferred site-wide pass. No email was sent.

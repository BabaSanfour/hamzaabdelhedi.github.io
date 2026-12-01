---
# Keep type and status separate. Omit status when it cannot be verified.
# Do not add synthetic publication dates; year is enough when the day is unknown.
id:
slug:
title:
# Optional language of the title only, when different from the English page (e.g. fr).
title_lang:
authors:
year:
venue:
date:
# Use year when no exact date is verified; use day with a verified date above.
# Jekyll supplies a build-time date for undated documents, so precision is explicit.
date_precision: year
type:
status:
featured:
# Stable IDs from site/_data/topics.yml (e.g. [meg, convolutional-neural-networks]).
# Parents are included automatically in filtering; use the most specific supported topics.
keywords: []
abstract:
summary:
doi:
# Optional primary reading destination; use the latest version, not a general index.
# Otherwise: published DOI, then paper/arXiv/preprint/DOI/PDF, in that order.
read_url:
paper_url:
# Retain earlier versions as source metadata; only the primary reading link is displayed.
preprint_url:
pdf_link:
code_url:
tutorial_url:
data_url:
project_url:
arxiv_url:
zenodo_url:
poster_url:
bibtex:
thumbnail:
banner:
image_alt:
# Optional verified scientific figure, shown as a full-frame thumbnail on Home
# and the publication index, opening an enlarged preview with caption and credits.
# Index search and filters use only the publication's text metadata.
# Include provenance (credit, source_label, source_url, license) and dimensions when adding a figure.
figure:
  src:
  # Optional small full-frame asset used only by the archive.
  preview_src:
  full_src:
  width:
  height:
  alt:
  title:
  caption:
  credit:
  source_label:
  source_url:
  license:
  license_url:
  sources: []
related_research:
related_software:
---

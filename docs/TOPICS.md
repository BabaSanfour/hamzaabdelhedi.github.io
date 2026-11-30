# Shared topics and keywords

[site/_data/topics.yml](../site/_data/topics.yml) is the single vocabulary for publication keywords, software tags, project method labels, and news tags. See the [complete hierarchy](topic-hierarchy.md) for the current list. These are curated website discovery labels, not a claim to reproduce publishers' official keywords.

## How filtering works

Each term has a stable `id`, a canonical `label`, optional `aliases` and `short_label`, and an optional broader `parent`. A root has a display `group`; groups organize the list but do not imply scientific equivalence. The registry’s `groups` list controls display order: AI & machine learning, Neuroimaging, Brain & cognition, Analysis methods, then Study types & resources. Review, Competition, and Open source describe the kind of work or resource and belong in that last group. Community/activity, training, and organization groups serve other parts of the website and only appear in a filter when matching records use them.

For example:

```text
Artificial intelligence
└── Machine learning
    ├── Artificial neural networks
    │   ├── Convolutional neural networks (CNNs)
    │   ├── Transformers
    │   ├── Large language models
    │   └── Task-optimized neural networks
    ├── Foundation models
    │   └── Foundation-model representations
    ├── Model evaluation
    ├── Representation learning
    └── Pretraining

Neuroimaging
├── M/EEG
│   ├── EEG
│   │   ├── High-density EEG
│   │   └── Clinical EEG
│   └── MEG
│       └── Resting-state MEG
├── fMRI
└── Brain atlases
```

Selecting Artificial neural networks includes records tagged directly with it or with any descendant. Selecting CNNs includes CNN records, not all ANN records or transformer records. Selecting multiple topics keeps the existing Any/All semantics. Parent matches never duplicate a publication in the result list.

Foundation models describe a modeling approach rather than one architecture; they are not automatically classified as transformers. Add only tags supported by the record. Transformers are registered for future/current use wherever supported, but no publication receives that tag merely because it mentions foundation models. The publication dropdown shows only terms with matching records, including their ancestors.

Aliases resolve to one ID: `ANN`, `ANNs`, and `Artificial neural networks` identify the same topic; `CNN`, `CNNs`, and `Convolutional neural networks` identify another. Capitalization and extra whitespace are normalized. Alias matching is exact after normalization, not fuzzy. Avoid ambiguous aliases whose meaning changes across disciplines.

## Adding or editing content

1. Find the existing term in `topics.yml`. Use its ID in publication `keywords`, for example `keywords: [meg, convolutional-neural-networks]`.
2. Prefer the most specific supported topic. Parent matching is automatic; repeating every ancestor is unnecessary. Multiple independent topics are welcome.
3. If the concept is new, add its ID, label, aliases, and an appropriate parent/group to the registry first. Add spelling variants to an existing term rather than creating duplicate topics. Keep IDs stable after publication.
4. Use `short_label` for compact previews; full names remain in the registry and archive filter. There are no page-specific CNN/ANN replacements to maintain.
5. Run `ruby scripts/validate-topics.rb --write-hierarchy`, the taxonomy/filter tests, then build the site. A missing term, ambiguous alias, invalid parent, or cycle fails validation/build.

The generic Research/Methods/Community tags are useful activity categories, but publication keywords should describe the actual work. The four papers that previously used generic placeholders now use topics supported by their stored abstracts/figures. Titles, abstracts, author lists, and citations remain unchanged.

## Integration contract

`scripts/lib/topic_taxonomy.rb` owns resolution, deduplication, hierarchy expansion, and validation. `site/_plugins/topics.rb` applies it before Jekyll generates pages to all collection documents and recursively to data records. Fields supported: `keywords`, `tags`, string-valued `methods` lists, optional `topic_ids`, and a single `category`. Structured Research map methods remain their own relationship records.

For any supported field, `record.taxonomy.FIELD` supplies:

| Field | Use |
| --- | --- |
| `ids` | Direct, deduplicated canonical IDs |
| `terms` | Canonical labels, short labels, parents, group, and depth |
| `labels` | Direct canonical labels for display |
| `filter_ids` | Direct IDs plus all ancestors, for inclusive parent filters |
| `filter_labels` | Canonical labels for direct topics and ancestors |
| `search` | Direct topic names and aliases for text search |

Keep display topics separate from ancestor-expanded filter data. This prevents a long row of inherited tags on every card. Search does not inherit aliases from parents: an EEG/MEG grouping must not make every MEG record match the word EEG.

Publication URLs use canonical IDs, e.g. `/publications/?keyword=artificial-neural-networks`. Old links with labels or aliases resolve to the canonical ID. JavaScript reads aliases generated from the registry; do not add a second alias table in page code. A future filter should consume the same `filter_ids` and registry alias data.

News uses canonical IDs and ancestors for category/topic filtering and direct aliases for search. Quick category pills filter the primary news categories, while `?category=` URLs (including old labels such as `?category=Teaching` and aliases such as `?category=Talk` or `?category=methods`) resolve through the registry and show any active non-pill topic explicitly so it can be cleared. Project method displays use canonical labels without changing their narrative source wording or the Research map's IDs. Software tags receive the same derived metadata for reuse by present/future templates.

## Checks

```sh
ruby scripts/validate-topics.rb --write-hierarchy
ruby scripts/test-topic-taxonomy.rb
node --test scripts/test-publication-filters.cjs
node --test scripts/test-news-topics.cjs
```

The production Jekyll build also validates registered terms. After template/component changes, use the Bookshop/build/output checks in [README.md](../README.md). The tests cover taxonomy behavior; rendered dropdown usability still requires a browser review.

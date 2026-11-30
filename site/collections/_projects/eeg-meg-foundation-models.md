---
id: eeg-meg-foundation-models
slug: eeg-meg-foundation-models
title: M/EEG representation learning and evaluation
short_title: M/EEG representation learning
category: research
status: Current methods line
last_reviewed: November 2026
role: Method developer, evaluator, and co-author
summary: I synthesize the emerging literature on neural networks and foundation models
  for M/EEG, benchmark pretrained representations and decoding metrics, and release
  open-source analysis packages so these methods remain inspectable and reusable.
contribution_line: "Led review synthesis (JNE 2025, second author on 2026 MEG roadmap), ran class-imbalance & benchmark analyses, and built MNE-Denoise, CoCo-PiPe & Coord2Region."
contribution_summary: "I synthesize the MEG–ANN and foundation-model literature (Journal of Neural Engineering 2025 review of 119 studies and second author on the 2026 MEG foundation-model roadmap), run benchmark and clinical evaluations (NeuroImage 2023 class-imbalance study, PNPL competitions, and CHU Sainte-Justine pediatric EEG), and build reusable open-source packages (MNE-Denoise, CoCo-PiPe, Coord2Region, and Jamica)."
image: /images/publications/meg-foundation-pathways.svg
image_alt: "Diagram of routes toward a reusable MEG foundation model, including MEG-native pretraining, EEG model adaptation and continued pretraining, cross-modal training, and transfer from generic time-series models, with trade-offs in data, compute, and MEG-specific expressiveness."
methods:
- Representation learning
- Foundation models
- Cross-dataset evaluation
- Brain decoding
- Reproducible analysis
collaborators:
- Philipp Thölke
- Yorguin Mantilla-Ramos
- Arthur Dehgan
- Sina Esmaeili
- Karim Jerbi
links:
- label: meeg-fm-workshop
  kind: Workshop & notebooks
  url: https://github.com/BabaSanfour/meeg-fm-workshop
  description: Hands-on Brainhack Montréal 2026 workshop notebooks comparing classical
    EEG decoding against frozen and fine-tuned foundation models.
- label: Class-imbalance study code
  kind: Companion study repository
  url: https://github.com/thecocolab/data-imbalance
  description: Shared code accompanying our NeuroImage 2023 paper on classifiers and
    evaluation metrics for imbalanced brain decoding.
related_software:
- coco-pipe
- mne-denoise
- coord2region
publication_ids:
- meg-foundation-roadmap
- meg-ann-review
- class-imbalance-brain-decoding
- pnpl-competition-2025
- pnpl-competition-reflections
- pnpl-competition-2026
- coord2region
paper_groups:
- title: Reviews & roadmaps
  contribution: "I led Section II of the 2025 Journal of Neural Engineering review of 119 MEG–ANN studies and contributed to Sections 3–5 as second author on the 2026 MEG foundation-model roadmap."
  publication_ids:
  - meg-foundation-roadmap
  - meg-ann-review
- title: Evaluation & benchmarks
  contribution: "I ran analyses for the NeuroImage 2023 class-imbalance study and contributed to the 2025 and 2026 PNPL speech-decoding competition benchmarks."
  publication_ids:
  - pnpl-competition-2026
  - pnpl-competition-reflections
  - pnpl-competition-2025
  - class-imbalance-brain-decoding
- title: Reusable tools
  contribution: "I am first author and creator of Coord2Region, alongside core development of MNE-Denoise, CoCo-PiPe, and contributions to Jamica."
  publication_ids:
  - coord2region
figures:
- src: /images/publications/meg-foundation-pathways.svg
  width: 1131
  height: 548
  alt: "Diagram of routes toward a reusable MEG foundation model, including MEG-native pretraining, EEG model adaptation and continued pretraining, cross-modal training, and transfer from generic time-series models, with trade-offs in data, compute, and MEG-specific expressiveness."
  caption: "Proposed development pathways for MEG foundation models from Thölke et al. (2026): MEG-native pretraining, EEG adaptation, cross-modal training, and generic time-series transfer (conceptual pathways rather than a benchmark ranking)."
  credit: "Thölke, Abdelhedi, Mantilla-Ramos et al. (2026), arXiv"
  source_url: "https://arxiv.org/html/2609.04461v1#S1.F1"
  license: "CC BY 4.0"
question: What do models learn from brain signals, and how should we evaluate whether those representations generalize across people and recordings?
method_ids:
- representations
- prediction
software_context:
  coco-pipe: Unified biosignal framework for feature extraction, foundation-model embeddings,
    dimensionality reduction, decoding, and reporting.
  mne-denoise: Open-source M/EEG artifact-removal and denoising toolbox built for
    the MNE-Python ecosystem.
  coord2region: Python package linking 3D brain coordinates and atlas regions to anatomical
    labels, literature, and summaries.
connections:
- project: pediatric-clinical-eeg
  note: Evaluates and adapts pretrained EEG foundation models against classical features
    on 1,218 routine hospital recordings.
- project: face-familiarity
  note: Uses matched untrained baselines and stimulus controls to test alignment between
    vision models and human M/EEG.
- project: dynamic-decision-making
  note: Applies time-resolved decoding and reusable source pipelines to track information
    before and after commitment.
---

## Three complementary tracks: synthesis, evaluation, and tools

Machine learning enters human electroencephalography (EEG) and magnetoencephalography (MEG) in several ways, and keeping those roles distinct avoids confusing a conceptual roadmap with a released pretrained model. My work in this line falls into three clear tracks:

- **Synthesizing the field (published & preprint):** In our [*Journal of Neural Engineering* (2025) review](https://doi.org/10.1088/1741-2552/addd4a), we systematically examined 119 studies applying artificial neural networks (ANNs) to MEG across decoding, brain–model comparison, and preprocessing (I led Section II). We extended that perspective in [*A Roadmap for MEG Foundation Models* (2026)](https://arxiv.org/abs/2609.04461), where as second author I contributed to recommendations on data representation, architecture design, cross-subject evaluation, and shared infrastructure.
- **Evaluating models and decoding benchmarks (published & active):** In our [*NeuroImage* (2023) study](https://doi.org/10.1016/j.neuroimage.2023.120253), we showed how class imbalance and metric choice can produce misleadingly high decoding scores. Through the 2025 and 2026 PNPL speech-decoding competitions, I contributed to shared non-invasive MEG benchmarks testing transfer across people. In active clinical work at [CHU Sainte-Justine](/project/pediatric-clinical-eeg.html), I evaluate and adapt four existing pretrained EEG foundation models (frozen, low-rank adaptation, and full fine-tuning) against a cohort-trained transformer and classical descriptors, rather than claiming a newly released general foundation model.
- **Building reusable open-source software (active):** Alongside studies and benchmarks, I co-create and maintain [MNE-Denoise](/software/#mne-denoise) (presented at the 2026 MNE-Python Maintainers Sprint in Paris), created [CoCo-PiPe](/software/#coco-pipe) and [Coord2Region](/software/#coord2region), contribute to [Jamica](https://github.com/snesmaeili/jamica) and the MNE ecosystem, and taught frozen-versus-fine-tuned EEG foundation-model workflows in an open [Brainhack Montréal 2026 workshop](https://github.com/BabaSanfour/meeg-fm-workshop).

## Why evaluation is part of the scientific question

Across clinical, perceptual, and speech-decoding tasks, a higher held-out score alone does not establish what a model learned. Practical evaluation choices, including which baseline receives equal hyperparameter effort, whether cross-validation splits by patient, how class imbalance is handled, and how much individual identity a representation leaks, decide whether a result transfers outside its training cohort. Making those pipelines inspectable in open code lets other laboratories verify and adapt the same benchmarks on their own recordings.

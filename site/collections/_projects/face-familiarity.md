---
id: face-familiarity
slug: face-familiarity
title: Visual perception in brains and models
short_title: Perception in brains & models
category: research
status: MSc thesis and follow-up collaboration
last_reviewed: November 2026
role: Lead author (face familiarity) and second author / research mentor (dynamic expressions)
summary: I compare human EEG and MEG responses with artificial neural networks during
  face familiarity and dynamic facial-expression perception to test how training objectives,
  pretraining, and video input shape brain–model alignment.
contribution_line: "First-author bioRxiv 2026 preprint (MSc thesis) & second-author NeurIPS 2026 paper (mentor) · M/EEG representational similarity analysis."
contribution_summary: "For the face-familiarity study (MSc thesis, supervised by Prof. Karim Jerbi and Prof. Shahab Bakhtiari), I led the source-resolved MEG processing, convolutional neural network (CNN) comparisons, figures, and manuscript. For the follow-up dynamic facial-expression study (accepted at NeurIPS 2026), I mentored first author Maryem Benslimane on study design, time-resolved EEG representational similarity analysis (RSA), statistical controls, and writing."
image: /images/publications/task-optimized-design-960.webp
image_alt: "Study design comparing source-resolved MEG responses with seven CNN architectures trained on face identity, object categories, or both, alongside untrained controls using time-resolved representational similarity analysis."
methods:
- EEG and MEG
- Source reconstruction
- Task-optimized neural networks
- Representational similarity analysis
collaborators:
- Karim Jerbi
- Shahab Bakhtiari
- Maryem Benslimane
- Vanessa Hadid
related_software: []
publication_ids:
- fer-neural-alignment-neurips-2026
- face-familiarity-preprint
- reconnaissance-faciale-ai-humains
- ccn-2024-face-dynamics
- ccn-2022-face-representations
question: What does a vision model need to learn to align with how humans perceive faces and dynamic expressions?
method_ids:
- representations
- dynamics
links:
- label: MFRS
  kind: Main MSc pipeline
  url: https://github.com/BabaSanfour/MFRS
  description: Full MSc workflow for the 2026 face-familiarity preprint, from model
    training and MEG source processing to time-resolved representational similarity
    analysis. Start here for the face-familiarity study.
- label: FER-timeresolved-rsa
  kind: NeurIPS 2026 repository
  url: https://github.com/thecocolab/FER-timeresolved-rsa
  description: Code accompanying our NeurIPS 2026 paper comparing 21 image, video,
    and video-language model variants with human EEG during dynamic facial-expression
    perception.
- label: CNN-MEG-FaceProcessing
  kind: Earlier analysis scripts (2021–2022)
  url: https://github.com/BabaSanfour/CNN-MEG-FaceProcessing
  description: Earlier engineering-graduation and CCN 2022 analysis scripts comparing
    face-processing CNNs with sensor-level MEG.
has_figures: true
connections:
- project: eeg-meg-foundation-models
  note: Both lines test what learned neural-network representations capture and which
    controls separate genuine alignment from confounds.
- project: dynamic-decision-making
  note: Changing facial expressions also serve as the evolving visual stimulus in
    Study 2 of my doctoral thesis.
---

## Face familiarity: specialized and broader visual learning

In everyday vision, a familiar face is recognized faster and more robustly than an unfamiliar one. A recurring question in visual neuroscience is whether that advantage depends on representations specialized for face identity or on broader visual mechanisms shared with object recognition.

Our [2026 bioRxiv preprint](https://doi.org/10.64898/2026.09.08.750266) suggests that the answer depends on the processing stage rather than being all-or-nothing. Using seven convolutional neural network (CNN) architectures trained on face identity, object categories, or both, alongside untrained controls, we compared model activations against source-resolved magnetoencephalography (MEG) using time-resolved representational similarity analysis (RSA). Across architectures, familiarity shifted brain–model alignment earlier in lateral occipital cortex (LOC) and strengthened alignment later in fusiform cortex. Face-identity training most consistently constrained the earlier LOC timing shift, whereas later fusiform representations remained compatible with broader visual-learning objectives.

This work began during my 2021 engineering graduation project ([CNN-MEG-FaceProcessing](https://github.com/BabaSanfour/CNN-MEG-FaceProcessing), presented at Cognitive Computational Neuroscience [CCN] 2022) and expanded into my MSc thesis pipeline ([MFRS](https://github.com/BabaSanfour/MFRS), presented at Computational and Systems Neuroscience [COSYNE] 2024 and CCN 2024).

<div class="research-figures research-figures--inline">
{% include project-figure.html
  src="/images/publications/task-optimized-design-960.webp"
  full_src="/images/publications/task-optimized-design-1280.webp"
  width="960"
  height="842"
  title="Face-familiarity study design"
  alt="Study design comparing source-resolved MEG responses with seven CNN architectures trained on face identity, object categories, or object categories including faces, alongside untrained controls via time-resolved representational similarity analysis."
  caption="Face-familiarity study design: comparing source-resolved MEG with seven CNN architectures trained under matched objectives alongside untrained controls across time and layers (explains the experimental setup rather than empirical outcomes)."
  credit="Abdelhedi, Bakhtiari, and Jerbi (2026), bioRxiv"
  source_url="https://doi.org/10.64898/2026.09.08.750266"
%}
</div>

## Dynamic facial expressions: NeurIPS 2026

A second study, led by MSc student Maryem Benslimane with me as second author and research mentor, asked a related question during dynamic video perception: which stage of model training raises alignment with human electroencephalography (EEG) when people watch moving facial expressions? Accepted at the [NeurIPS 2026 Main Track](https://openreview.net/forum?id=jMlzffZ5UW), the study compared EEG from 25 participants viewing 54 one-second fearful, happy, and neutral videos (unoccluded, with sunglasses, or with a mask) against 21 variants across six image, video, and video-language model families (random, generically pretrained, face-recognition-trained, and emotion-fine-tuned).

Every comparison was evaluated against matched untrained networks, a permutation null repeating layer and time-window selection, and low-level stimulus controls (identity, occlusion, pixels, optical flow, and motion energy). After those controls, effects converged at 187–250 ms over occipito-temporal electrodes: generic pretraining and video input raised EEG alignment, whereas face-identity training lowered alignment in several comparisons and emotion fine-tuning added little. Across 130 tested networks, higher emotion decodability did not predict stronger brain alignment.

<div class="research-figures research-figures--inline">
{% include project-figure.html
  src="/images/publications/fer-neural-alignment-design-960.webp"
  full_src="/images/publications/fer-neural-alignment-design-1600.webp"
  width="960"
  height="513"
  title="Dynamic facial-expression study design"
  alt="Six-panel study-design diagram showing 54 dynamic fear, happy, and neutral facial-expression videos (unoccluded, sunglasses, mask), EEG electrode regions across 13 time windows, 21 variants across six model families, RDMs, and layer-by-time Spearman RSA."
  caption="Dynamic facial-expression study design: 54 one-second expression videos (unoccluded, with sunglasses, or with a mask), scalp EEG across four regions, and 21 variants of six image, video, and video-language model families tested against permutation and stimulus controls."
  credit="Benslimane, Abdelhedi, Hadid, and Jerbi (2026), NeurIPS 2026"
  source_url="https://openreview.net/forum?id=jMlzffZ5UW"
%}
</div>

Across both studies, treating task accuracy and brain–model alignment as separate empirical questions, and testing every claim against untrained baselines and stimulus controls, helps distinguish learned neural correspondence from architecture or stimulus confounds.

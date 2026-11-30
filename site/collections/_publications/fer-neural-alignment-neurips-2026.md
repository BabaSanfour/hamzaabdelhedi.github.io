---
id: "fer-neural-alignment-neurips-2026"
slug: "fer-neural-alignment-neurips-2026"
title: "Training Vision Models to Recognize Faces and Emotions Does Not Consistently Improve Neural Alignment"
authors: "Maryem Benslimane, Hamza Abdelhedi, Vanessa Hadid, Karim Jerbi"
year: 2026
date: 2026-12-09
venue: "NeurIPS 2026 (Main Track)"
type: "conference-paper"
status: "accepted"
featured: false
home_summary: "Generic pretraining and video input raise EEG alignment during dynamic facial expression perception, whereas face-identity training and emotion fine-tuning do not consistently improve it."
read_url: "https://openreview.net/forum?id=jMlzffZ5UW"
paper_url: "https://openreview.net/forum?id=jMlzffZ5UW"
code_url: "https://github.com/thecocolab/FER-timeresolved-rsa"
poster_url: "https://neurips.cc/virtual/2026/loc/sydney/poster/150276"
figure:
  preview_src: /images/publications/fer-neural-alignment-design-preview.webp
  src: /images/publications/fer-neural-alignment-design-960.webp
  full_src: /images/publications/fer-neural-alignment-design-1600.webp
  width: 960
  height: 513
  sources:
    - {src: /images/publications/fer-neural-alignment-design-640.webp, width: 640}
    - {src: /images/publications/fer-neural-alignment-design-960.webp, width: 960}
    - {src: /images/publications/fer-neural-alignment-design-1600.webp, width: 1600}
  title: "Study design: dynamic facial expressions, EEG, models, and time-resolved RSA"
  alt: "Six-panel study-design diagram showing 54 dynamic fear, happy, and neutral facial expression video clips (including sunglasses and mask occlusions), EEG electrode regions across 13 time windows up to 800 ms, 21 variants across six image, video, and video-language model families, EEG and model RDMs, and layer-by-time Spearman RSA alignment."
  caption: "Figure 1 summarizes the study design: 54 one-second facial-expression videos (unoccluded, with sunglasses, or with a mask), time-resolved EEG across four scalp regions, 21 model variants across random, generic, face, and emotion training regimes, and layer-by-time representational similarity analysis."
  credit: "Benslimane, Abdelhedi, Hadid, and Jerbi (2026)"
  source_label: "NeurIPS 2026, Figure 1 (FER-timeresolved-rsa)"
  source_url: "https://github.com/thecocolab/FER-timeresolved-rsa"
keywords: ["eeg","face-recognition","rsa","pretraining","neural-representations","artificial-neural-networks"]
related_research: ["face-familiarity"]
abstract: |-
  Deep neural networks are increasingly evaluated by how closely their representations match brain activity, and better task performance is often thought to reflect stronger neural alignment. It remains unclear which steps of training (generic pretraining, domain experience, or task fine-tuning) produce this alignment, and where and when in the brain they do so. We compared time-resolved electroencephalography (EEG) from 25 participants watching 54 one-second videos of fearful, happy, and neutral faces, shown unoccluded, with sunglasses, or with a mask, with 21 variants of six model families: random, generically pretrained, face-recognition-trained, and emotion-fine-tuned versions of the same image, video, and video-language architectures. Alignment was assessed primarily using within-emotion representational similarity analysis. Every comparison was tested against a permutation null that repeats the selection of the best layer and time window, and against models of identity, occlusion, pixels, optical flow, and motion energy. Networks of every training regime, including untrained image networks, showed above-chance peak alignment with posterior EEG. Generic pretraining raised alignment over most of the scalp, but over occipito-temporal sites the gain of the image models was reduced after controlling for simpler stimulus structure: with the controls applied, their peaks no longer significantly exceeded those of their random versions, whereas the video-language model kept its advantage broadly. The remaining effects converged at 187–250 ms after onset predominantly over occipito-temporal sites. There, generic pretraining and video input raised alignment, whereas face-identity training lowered it, even below untrained networks in some comparisons. Emotion fine-tuning added little. Neither emotion decodability across 130 networks nor more face-recognition training predicted alignment, and the chance level of peak alignment differed between networks as much as the effects did. Measuring alignment as a gain over matched untrained baselines, against a null that repeats the selection, and after accounting for shared simple stimulus structure is essential: without these safeguards, architecture, chance, and stimulus confounds can pass for learned, brain-like representations.
bibtex: |-
  @inproceedings{benslimane2026training,
    title={Training Vision Models to Recognize Faces and Emotions Does Not Consistently Improve Neural Alignment},
    author={Benslimane, Maryem and Abdelhedi, Hamza and Hadid, Vanessa and Jerbi, Karim},
    booktitle={Advances in Neural Information Processing Systems (NeurIPS)},
    year={2026},
    url={https://openreview.net/forum?id=jMlzffZ5UW}
  }
---

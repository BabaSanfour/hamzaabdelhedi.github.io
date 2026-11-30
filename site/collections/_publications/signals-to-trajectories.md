---
id: "signals-to-trajectories"
slug: "signals-to-trajectories"
title: "From Signals to Trajectories: A Primer on Low-Dimensional Dynamics in Human EEG and MEG"
authors: "Vanessa Hadid, Hamza Abdelhedi, Annalisa Pascarella, Sara A. Solla, Paul Cisek, Karim Jerbi"
year: 2026
date: 2026-09-26
date_precision: "day"
venue: "arXiv"
type: "preprint"
status: "preprint"
featured: true
home_summary: A practical guide to tracing M/EEG activity through low-dimensional trajectories, with an EEG tutorial.
figure:
  preview_src: /images/publications/signals-to-trajectories-workflow-preview.webp
  title: "From neural signals to trajectories"
  src: /images/publications/signals-to-trajectories-workflow-960.webp
  full_src: /images/publications/signals-to-trajectories-workflow-1600.webp
  width: 960
  height: 890
  sources:
    - {src: /images/publications/signals-to-trajectories-workflow-640.webp, width: 640}
    - {src: /images/publications/signals-to-trajectories-workflow-960.webp, width: 960}
    - {src: /images/publications/signals-to-trajectories-workflow-1600.webp, width: 1600}
  alt: "Ten-step PCA workflow grouped into data preparation, dimensionality reduction, and analysis and interpretation, with neural representations, preprocessing, data matrices, principal components, scalp loadings, trajectories, behavioral measures, and validation."
  caption: "The primer’s ten-step guide moves from choosing and preparing an EEG/MEG representation to PCA, component selection, and projection into a shared state space. It then examines component loadings, trajectory geometry, links to behavior, and robustness checks. The illustrated trajectories and component choices explain the method; they are not empirical results."
  credit: "Hadid et al. (2026)"
  source_label: "Preprint v1, Figure 1 (PDF page 8)"
  source_url: "https://arxiv.org/pdf/2609.32315v1#page=8"
  license: "CC BY 4.0"
  license_url: "https://creativecommons.org/licenses/by/4.0/"
arxiv_url: "https://arxiv.org/abs/2609.32315"
code_url: "https://github.com/thecocolab/pca-neural-trajectories-eeg-meg"
tutorial_url: "https://thecocolab.github.io/pca-neural-trajectories-eeg-meg/"
pdf_link: "https://arxiv.org/pdf/2609.32315"
keywords: ["eeg","meg","pca","neural-trajectories"]
abstract: |-
  Neural activity unfolds not as a set of independent signals, but as a coordinated dynamical process that can be described as a point moving through a high-dimensional state space. This perspective has contributed substantially to recent developments in systems neuroscience, especially through studies of directly recorded neuronal population activity, but remains comparatively underused in non-invasive human recordings such as EEG and MEG. In this primer, we present a neural trajectory analysis based on Principal Component Analysis (PCA) as an accessible route into extending the concepts of neural trajectories in state space to human electrophysiology. We explain how EEG/MEG activity can be organized into neural state representations, projected onto axes organized by decreasing covariance, truncated into low-dimensional representations, and visualized as trajectories that capture how distributed activity evolves over time. We show how trajectory geometry can be used to compare conditions and relate neural dynamics to behavior or clinical outcomes. An example of EEG motor execution and imagery, accompanied by a tutorial notebook, illustrates the workflow from conventional EEG summaries to trajectory-based analysis. We also clarify the limits of PCA, including its linear, variance-driven nature, and discuss EEG/MEG-specific challenges such as spatial mixing, preprocessing sensitivity, validation, and overinterpretation. Finally, we situate PCA within a broader family of state-space methods. By making neural trajectories practical and interpretable, this primer offers a guide for bringing the conceptual framework of population-level dynamics into mainstream human cognitive neuroscience.
related_research: ["dynamic-decision-making"]
bibtex: |-
  @misc{hadid2026signalstrajectoriesprimerlowdimensional,
        title={From Signals to Trajectories: A Primer on Low-Dimensional Dynamics in Human EEG and MEG},
        author={Vanessa Hadid and Hamza Abdelhedi and Annalisa Pascarella and Sara A. Solla and Paul Cisek and Karim Jerbi},
        year={2026},
        eprint={2609.32315},
        archivePrefix={arXiv},
        primaryClass={q-bio.NC},
        url={https://arxiv.org/abs/2609.32315},
  }
---

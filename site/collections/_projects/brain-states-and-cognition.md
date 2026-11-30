---
id: brain-states-and-cognition
slug: brain-states-and-cognition
title: Brain states and individual differences
short_title: Brain states & cognition
category: research
status: Collaborative research
last_reviewed: November 2026
role: Co-author (machine-learning models and analyses)
summary: Collaborative studies on resting-state neural rhythms, verbal learning strategies,
  and auto-induced cognitive trance examine how ongoing brain activity varies across
  people and states of consciousness.
contribution_line: "Co-authored iScience 2026 & arXiv 2025 studies · machine-learning models and analyses on resting-state MEG and high-density EEG."
contribution_summary: "In the published iScience (2026) verbal-learning study, I built and ran the machine-learning models and analyses relating resting-state magnetoencephalography (MEG) rhythms to individual differences in encoding strategy. In the 2025 auto-induced cognitive trance preprint, I contributed the machine-learning analyses comparing resting and trance electroencephalography (EEG)."
methods:
- Resting-state MEG
- High-density EEG
- Spectral analysis
- Aperiodic activity
- Complexity and entropy
- Machine learning
collaborators:
- Victor Oswald
- Mathieu Landry
- Sarah Lippé
- Philippe Robaey
- Corine Sombrun
- Karim Jerbi
links: []
related_software: []
publication_ids:
- intrinsic-neural-oscillations
- aict-brain-changes
paper_notes:
  intrinsic-neural-oscillations: "Third author; contributed machine-learning models and analyses."
  aict-brain-changes: "Fourth author; contributed machine-learning analyses (2025 preprint, status checked November 2026)."
question: How do ongoing brain dynamics relate to individual differences in cognition and conscious experience?
method_ids:
- dynamics
- prediction
connections:
- project: dynamic-decision-making
  note: My PhD tests whether ongoing brain state before a trial also shapes how long
    a decision remains open.
- project: pediatric-clinical-eeg
  note: Spectral, aperiodic, and complexity descriptors provide a shared classical
    baseline in clinical EEG comparisons.
---

## Resting-state rhythms, verbal learning, and strategy use

Even before a cognitive task starts, people differ in how their ongoing brain activity is organized, and those differences can relate to how they approach a problem. In our published [*iScience* (2026) study](https://doi.org/10.1016/j.isci.2026.117377), led by Victor Oswald with Karim Jerbi and colleagues, we related resting-state magnetoencephalography (MEG) to verbal learning and the strategies people use to organize words during memory encoding.

My contribution focused on the machine-learning models and analyses testing how regional spectral features at rest predict individual differences in learning performance and encoding strategy. Studying spontaneous activity alongside behavior helps characterize why people adopt different cognitive strategies on the same task.

## Non-ordinary states of consciousness

A second collaboration, led by Victor Oswald with Karim Jerbi, Corine Sombrun, and colleagues ([2025 arXiv preprint](https://arxiv.org/abs/2509.19254), status checked November 2026), examines auto-induced cognitive trance, a self-induced non-ordinary state of consciousness recorded with high-density electroencephalography (EEG).

Beyond rhythmic band power, two families of features describe the broader temporal structure of brain activity: how steeply power falls across frequencies (the aperiodic spectral slope) and how irregular or unpredictable the signal is over time (measured through Lempel–Ziv complexity and sample entropy). I contributed the machine-learning analyses comparing resting and trance states across these spectral, aperiodic, and complexity features.

Across both collaborations, combining periodic rhythms with aperiodic and complexity descriptors provides complementary views of ongoing brain state that carry over into my doctoral decision-making studies and clinical EEG work, while keeping each population and experimental setting distinct.

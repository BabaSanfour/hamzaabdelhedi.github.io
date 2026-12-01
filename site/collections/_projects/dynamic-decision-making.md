---
id: dynamic-decision-making
slug: dynamic-decision-making
title: Decisions under a changing evidence signal
short_title: Decisions & commitment
category: research
status: Current doctoral research
last_reviewed: November 2026
role: PhD candidate (biomedical engineering)
summary: My PhD studies how large-scale human brain dynamics combine a changing evidence
  signal with growing urgency, up to and after commitment to an action, and why these
  dynamics vary across trials, people, and stimulants.
contribution_line: "PhD thesis (32 MEG adults, 74 EEG adults, planned stimulant/ADHD crossover) · source pipeline, behavioral models & decoders."
contribution_summary: "I built the magnetoencephalography (MEG) and electroencephalography (EEG) source-analysis pipeline, fit and compare competing behavioral models, run state-space trajectory and decoding analyses, and develop the supporting open-source tools (MNE-Denoise and CoCo-PiPe) under the supervision of Prof. Karim Jerbi and Prof. Paul Cisek."
methods:
- MEG and EEG
- Behavioral models
- Neural trajectories
- Oscillatory coupling
- Time-resolved decoding
collaborators:
- Karim Jerbi (director)
- Paul Cisek (co-director)
links:
- label: meg-tokens
  kind: Primary analysis repository
  url: https://github.com/BabaSanfour/meg-tokens
  description: Behavior, MEG preprocessing, source reconstruction, state-space trajectories,
    and tokens-task analyses.
related_software:
- mne-denoise
- coco-pipe
publication_ids:
- signals-to-trajectories
paper_notes:
  signals-to-trajectories: "Methods primer introducing the principal-component trajectory workflow used in this thesis, co-authored with Karim Jerbi and Paul Cisek."
question: When the evidence signal changes during deliberation, how do brain dynamics weigh new information against growing urgency, and how responsive do they remain after commitment?
method_ids:
- dynamics
- prediction
software_context:
  mne-denoise: Cleaning EEG and MEG recordings before estimating source-level dynamics.
  coco-pipe: Reusable pipelines for spectral features, neural trajectories, complexity, and decoding.
connections:
- project: brain-states-and-cognition
  note: Spectral slope, rhythms, and complexity connect decision timing with broader
    questions about ongoing brain state.
- project: eeg-meg-foundation-models
  note: Time-resolved decoding asks which information brain activity encodes before
    and after estimated commitment.
---

## Staying open to a changing evidence signal

A driver waiting to turn across oncoming traffic watches the gap between cars open and close. Going too early risks a collision, while waiting too long lets the gap pass, so the pressure to act grows with every second. In situations like this, humans and other animals seem to balance the value of a correct choice against the cost of waiting for it.

Most laboratory studies hold the evidence signal constant within each trial so that only random noise fluctuates around a fixed answer. Under a constant signal, competing behavioral models often predict similar choices and response times. Letting the evidence signal change or reverse while people decide whenever they are ready separates how long earlier evidence still counts, how growing urgency shapes competition between potential actions, and what the brain does with evidence that arrives after estimated commitment.

My doctoral thesis (synthesis exam passed in November 2026) organizes this work around three questions:

- During deliberation, does a growing urgency multiply low-pass filtered evidence in sensorimotor cortex, or does it push motor preparation toward a fixed threshold without changing the response to each piece of evidence?
- Does estimated commitment correspond to a transition of sensorimotor activity into a more stable, choice-specific state, and do motor regions become less responsive to new evidence afterwards while posterior cortex keeps encoding it?
- How do ongoing brain state, arousal, attention-deficit/hyperactivity disorder (ADHD), and stimulants shift how long a decision stays open?

<figure class="research-schematic" aria-labelledby="dm-schematic-title">
  <figcaption id="dm-schematic-title" class="research-schematic__title">Explanatory task schematic: two dynamic-decision designs</figcaption>
  <ol class="research-schematic__steps">
    <li>
      <div class="research-schematic__step-head"><span class="research-schematic__step-num">1</span><strong>Changing evidence signal</strong></div>
      <p><strong>Study 1 (MEG tokens, 32 adults):</strong> 15 tokens jump one by one every 200 ms toward two targets; early tokens can mislead and reverse.</p>
      <p><strong>Study 2 (EEG face-morph, 74 adults):</strong> a neutral face gradually morphs toward happy or sad, sometimes with informative cues arriving late.</p>
    </li>
    <li>
      <div class="research-schematic__step-head"><span class="research-schematic__step-num">2</span><strong>Deliberation &amp; urgency</strong></div>
      <p>Potential actions compete in frontoparietal and sensorimotor cortex while the cost of waiting grows. In Study 1, remaining tokens jump every 20 ms after a press in Fast blocks versus 170 ms in Slow blocks, so responding earlier saves more time in Fast blocks.</p>
    </li>
    <li>
      <div class="research-schematic__step-head"><span class="research-schematic__step-num">3</span><strong>Estimated commitment</strong></div>
      <p>Decision time is dated from behavior (press minus mean simple reaction time in Study 1; press minus fitted non-decision time in Study 2) to test neural trajectories, coupling, and across-trial variability around commitment.</p>
    </li>
    <li>
      <div class="research-schematic__step-head"><span class="research-schematic__step-num">4</span><strong>Post-commitment evidence</strong></div>
      <p>Tokens continue jumping after the choice, testing whether motor cortex becomes less responsive to late evidence while posterior regions keep encoding changes in the evidence signal.</p>
    </li>
  </ol>
  <p class="research-schematic__note">Conceptual overview of the experimental stages across Studies 1 and 2; not an empirical data plot.</p>
</figure>

## From behavior to large-scale brain dynamics

I follow source-reconstructed brain activity across 360 cortical regions using individual magnetic resonance imaging (MRI) models. Rather than isolating a single sensor signal, I track band-limited rhythms, low-dimensional neural trajectories, inter-regional coupling, across-trial variability, spectral slope, and long-range temporal correlations. Time-resolved decoders test what is encoded before and after commitment, while behavioral models (comparing urgency gating against fixed-threshold diffusion, falling-threshold, and additive-urgency accounts) supply trial-by-trial regressors tested directly against brain activity.

In Study 1 (32 adults, 275-sensor MEG, 16,324 trials), preliminary results presented at the Montreal AI and Neuroscience (MAIN) 2026 conference show that participants adapted to the cost of waiting. Decisions were about 10% faster in Fast than in Slow blocks (1,186 versus 1,314 ms in 28 of 32 participants) at similar accuracy (0.836 versus 0.839), and accuracy on misleading trials rose from 9% for the fastest decisions to 60% for the slowest.

Out-of-sample model fits favored urgency gating over a fixed-threshold diffusion account in 30 of 32 participants.

In source-reconstructed MEG, a beta “urgency” component rose across all conditions, choice became decodable from 0.4 s before estimated commitment in sensorimotor and premotor cortex, and motor beta power at estimated commitment varied with decision time rather than reaching a single fixed level.

To make this trajectory workflow reusable beyond the thesis, I implement the state-space analysis modules in [CoCo-PiPe](/software/#coco-pipe) and share an interactive walkthrough in the [PCA trajectories tutorial](/teaching/#pca-trajectories).

## Generalization and planned crossover study

Two additional studies extend these findings across paradigms, individuals, and pharmacology:

- **Study 2 (collected EEG, 74 adults):** 256-channel EEG recorded during a dynamic face-morph task tests whether early and late responders differ in the timing of motor beta changes relative to evidence-related activity, breaking the circularity of fitting urgency only to response times.
- **Study 3 (planned MEG crossover):** roughly 40 neurotypical adults and 40 adults with ADHD will complete a double-blind crossover comparing placebo, caffeine, and methylphenidate with MEG, pupil size, and eye tracking. This design tests whether arousal, ADHD, and stimulants move commitment by changing urgency or by changing how strongly evidence is weighted.

---
layout: project
lang: qc
project_slug: brain-states-and-cognition
base_route: /project/brain-states-and-cognition.html
permalink: /qc/project/brain-states-and-cognition.html
title: "États cérébraux et différences individuelles"
short_title: "États cérébraux et cognition"
description: "Des études collaboratives sur les rythmes cérébraux au repos, les stratégies d’apprentissage verbal et la transe cognitive auto-induite montrent comment l’activité cérébrale spontanée varie d’une personne et d’un état de conscience à l’autre."
status: "Recherche collaborative"
last_reviewed: "novembre 2026"
question: "Comment la dynamique cérébrale spontanée se relie-t-elle aux différences individuelles en cognition et dans l’expérience consciente ?"
contribution_summary: "Dans l’étude sur l’apprentissage verbal publiée dans iScience (2026), j’ai conçu et exécuté les modèles et analyses d’apprentissage automatique reliant les rythmes MEG au repos aux différences individuelles dans les stratégies d’encodage. Dans la prépublication de 2025 sur la transe cognitive auto-induite, j’ai contribué aux analyses d’apprentissage automatique comparant l’EEG au repos et en état de transe."
role: "Coauteur (modèles et analyses d’apprentissage automatique)"
collaborators:
  - "Victor Oswald"
  - "Mathieu Landry"
  - "Sarah Lippé"
  - "Philippe Robaey"
  - "Corine Sombrun"
  - "Karim Jerbi"
methods_display: "MEG au repos, EEG haute densité, analyse spectrale, activité apériodique, complexité et entropie, apprentissage automatique"
method_ids:
  - dynamics
  - prediction
links: []
related_software: []
publication_ids:
  - intrinsic-neural-oscillations
  - aict-brain-changes
paper_notes:
  intrinsic-neural-oscillations: "Troisième auteur : contribution aux modèles et aux analyses d’apprentissage automatique."
  aict-brain-changes: "Quatrième auteur : contribution aux analyses d’apprentissage automatique (prépublication 2025, statut vérifié en novembre 2026)."
connections:
  - project: dynamic-decision-making
    note: "Mon doctorat vérifie si l’état cérébral spontané avant un essai influence aussi le temps pendant lequel une décision reste ouverte."
  - project: pediatric-clinical-eeg
    note: "Les mesures spectrales, apériodiques et de complexité servent de référence classique et interprétable dans nos comparaisons en EEG clinique."
---

## Rythmes au repos, apprentissage verbal et stratégies cognitives

Avant même qu’une tâche cognitive commence, l’organisation de l’activité cérébrale spontanée diffère d’une personne à l’autre, et ces écarts peuvent se refléter dans la manière d’aborder un problème. Dans notre [étude publiée dans *iScience* (2026)](https://doi.org/10.1016/j.isci.2026.117377), menée par Victor Oswald avec Karim Jerbi et leurs collègues, nous avons mis en relation la MEG au repos, l’apprentissage verbal et les stratégies employées pour structurer des mots lors de la mémorisation.

Ma contribution portait sur les modèles et analyses d’apprentissage automatique servant à tester comment les caractéristiques spectrales régionales au repos prédisent les différences individuelles en performance d’apprentissage et en stratégie d’encodage. Étudier l’activité spontanée en lien avec le comportement aide à comprendre pourquoi deux personnes adoptent des stratégies cognitives différentes face à une même tâche.

## États de conscience non ordinaires

Une seconde collaboration, menée par Victor Oswald avec Karim Jerbi, Corine Sombrun et leurs collègues ([prépublication arXiv de 2025](https://arxiv.org/abs/2509.19254), statut vérifié en novembre 2026), porte sur la transe cognitive auto-induite, un état de conscience non ordinaire induit volontairement et mesuré en EEG haute densité.

Au-delà de la puissance dans les bandes rythmiques, deux familles de mesures décrivent la structure temporelle globale de l’activité cérébrale : la pente avec laquelle la puissance décroît selon la fréquence (la pente spectrale apériodique) et le degré d’irrégularité ou d’imprévisibilité du signal dans le temps (estimé par la complexité de Lempel-Ziv et l’entropie d’échantillon). J’ai contribué aux analyses d’apprentissage automatique comparant le repos et la transe à partir de ces mesures spectrales, apériodiques et de complexité.

Dans ces deux collaborations, combiner les rythmes périodiques avec les descripteurs apériodiques et de complexité offre des angles complémentaires sur l’état cérébral spontané. On retrouve directement cette approche dans mes travaux de doctorat sur la prise de décision et dans mes analyses en EEG clinique, tout en gardant chaque population et chaque cadre expérimental bien distincts.

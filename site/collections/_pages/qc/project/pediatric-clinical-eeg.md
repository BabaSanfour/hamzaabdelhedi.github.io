---
layout: project
lang: qc
project_slug: pediatric-clinical-eeg
base_route: /project/pediatric-clinical-eeg.html
permalink: /qc/project/pediatric-clinical-eeg.html
title: "EEG clinique et neurosciences computationnelles"
short_title: "EEG clinique et pédiatrique"
description: "Au CHU Sainte-Justine, j’évalue des descripteurs EEG classiques et des modèles de fondation EEG préentraînés sur 1 218 examens pédiatriques de routine touchant le TDAH, l’épilepsie, les comorbidités et la médication stimulante. Une autre collaboration chez l’adulte porte sur le déclin cognitif dans les synucléinopathies prodromiques."
status: "Collaboration clinique en cours"
last_reviewed: "novembre 2026"
question: "Sur des EEG hospitaliers de routine marqués par des comorbidités, les modèles de fondation EEG préentraînés surpassent-ils les descripteurs classiques, et quelle part d’identité du patient encodent-ils ?"
contribution_summary: "Au CHU Sainte-Justine, j’ai bâti le pipeline complet d’analyse d’EEG clinique : curation des données avec les métadonnées de médication et de comorbidités, contrôle de qualité, groupes contrôles appariés selon l’âge, le sexe et les comorbidités, descripteurs spectraux et de complexité, adaptation de modèles de fondation (représentations figées, adaptation de bas rang et affinage complet), validation croisée par patient et analyses d’identité."
role: "Collaborateur de recherche (EEG pédiatrique au CHU Sainte-Justine) et coauteur (déclin cognitif chez l’adulte)"
collaborators:
  - "Dr Alexander G. Weil"
  - "Dr Aristides Hadjinicolaou"
  - "Karim Jerbi"
methods_display: "EEG clinique, mesures spectrales et de complexité, représentations de modèles de fondation, réduction de dimensionnalité, apprentissage automatique"
method_ids:
  - dynamics
  - representations
  - prediction
related_software:
  - coco-pipe
software_context:
  coco-pipe: "Fournit le pipeline unifié pour les mesures spectrales et de complexité, les représentations de modèles de fondation, la réduction de dimensionnalité et le décodage."
links:
  - label: "eeg-analysis-adhd-epilepsy"
    kind: "Pipeline d’EEG clinique"
    url: https://github.com/BabaSanfour/eeg-analysis-adhd-epilepsy
    description: "Pipeline pour l’organisation des EEG de routine, le contrôle de qualité, les descripteurs classiques, les représentations de modèles de fondation, l’évaluation par patient et les tests d’identité."
publication_ids:
  - predicting-cognitive-decline
paper_notes:
  predicting-cognitive-decline: "Cohorte adulte distincte sur les synucléinopathies prodromiques (population et jeu de données cliniques indépendants de la collaboration en EEG pédiatrique au CHU Sainte-Justine)."
connections:
  - project: eeg-meg-foundation-models
    note: "L’EEG pédiatrique de routine offre un banc d’essai clinique exigeant pour comparer des représentations préentraînées à des mesures classiques plus simples."
  - project: brain-states-and-cognition
    note: "Les mesures spectrales, apériodiques et de complexité fournissent une base interprétable utilisée en parallèle des représentations apprises."
---

## Collaboration en EEG pédiatrique

Les hôpitaux conservent de vastes archives d’électroencéphalographie (EEG) de routine enregistrées d’abord pour le suivi de l’épilepsie. En neurologie pédiatrique, les enfants présentent souvent des diagnostics qui se recoupent (par exemple l’épilepsie accompagnée d’un trouble du déficit de l’attention avec ou sans hyperactivité [TDAH] ou d’un trouble du spectre de l’autisme) et prennent une médication. Dès qu’on isole une question clinique précise, comme l’effet d’un stimulant particulier chez des enfants sans comorbidités, il ne reste plus que quelques dizaines de patients par groupe, et les biomarqueurs EEG classiques du TDAH se sont montrés peu fiables même dans de grandes cohortes de recherche.

Au CHU Sainte-Justine, en collaboration avec les docteurs Alexander G. Weil et Aristides Hadjinicolaou, j’analyse **1 218 EEG de repos de routine** (19 électrodes, yeux ouverts et yeux fermés) provenant de **1 127 enfants âgés de 5 à 18 ans**, dont 463 enfants médicamentés avec un diagnostic de TDAH, 617 patients sans TDAH, 312 enfants prenant du méthylphénidate (MPH) et 129 prenant de la lisdexamfétamine (LDX). Nous ciblons deux comparaisons : les enfants avec TDAH sous médication face aux enfants sans TDAH, puis les enfants sous MPH face aux enfants sous LDX. Ces deux analyses sondent des signatures subtiles associées à la médication au sein de groupes cliniques hétérogènes, tout en gardant bien en tête que des associations observationnelles entre médication et tracé EEG ne suffisent pas à démontrer un effet causal du médicament.

<figure class="research-schematic" aria-labelledby="clin-schematic-title">
  <figcaption id="clin-schematic-title" class="research-schematic__title">Workflow d’évaluation en EEG clinique (cohorte du CHU Sainte-Justine)</figcaption>
  <ol class="research-schematic__steps">
    <li>
      <div class="research-schematic__step-head"><span class="research-schematic__step-num">1</span><strong>Enregistrements hospitaliers de routine</strong></div>
      <p>1 218 EEG au repos (19 canaux, yeux ouverts et fermés) issus de 1 127 enfants âgés de 5 à 18 ans, structurés avec leurs métadonnées de médication et de comorbidités.</p>
    </li>
    <li>
      <div class="research-schematic__step-head"><span class="research-schematic__step-num">2</span><strong>Contrôle de qualité et groupes appariés</strong></div>
      <p>Contrôles positifs (état des yeux, âge, sexe), stratification par âge et sexe, filtres de comorbidités appariés (par exemple en excluant l’épilepsie et l’autisme dans les deux groupes) et vérification des facteurs confondants.</p>
    </li>
    <li>
      <div class="research-schematic__step-head"><span class="research-schematic__step-num">3</span><strong>Descripteurs classiques contre modèles de fondation</strong></div>
      <p>Quatre modèles de fondation EEG préentraînés (représentations figées, adaptation de bas rang [LoRA], affinage complet) comparés à des modèles appariés à poids aléatoires, à un transformer entraîné sur la cohorte et à des mesures spectrales, apériodiques et de complexité, avec un prétraitement et des découpages identiques.</p>
    </li>
    <li>
      <div class="research-schematic__step-head"><span class="research-schematic__step-num">4</span><strong>Évaluation par patient et tests d’identité</strong></div>
      <p>Validation croisée regroupée par patient (précision équilibrée comparée au hasard par permutation avec intervalles de confiance par rééchantillonnage) et tests de retrait de l’identité du patient par alignement, effacement, entraînement adversarial ou objectifs contrastifs.</p>
    </li>
  </ol>
  <p class="research-schematic__note">Workflow méthodologique de l’évaluation en EEG clinique pédiatrique ; le code et le protocole d’évaluation seront publiés en accès libre.</p>
</figure>

### Évaluation des représentations et identité du patient

Les modèles de fondation EEG préentraînés sur des milliers d’heures d’enregistrements pourraient demander moins de patients étiquetés que des modèles entraînés à partir de zéro, à condition que leurs représentations reflètent un signal clinique partagé plutôt que la signature individuelle de chaque patient. Comme les modèles de fondation encodent souvent l’identité d’une personne plus fortement que l’étiquette clinique, des méthodes naïves de retrait d’identité risquent aussi d’effacer des étiquettes constantes chez un même patient, comme le diagnostic.

Nous mesurons donc quelle part d’identité individuelle chaque représentation encode et nous testons des stratégies d’alignement, d’effacement, d’apprentissage adversarial et d’objectifs contrastifs inter-patients afin de réduire les fuites d’identité tout en préservant le signal clinique commun. Avant toute utilisation clinique, vérifier si les modèles préentraînés battent des références plus simples à effort égal et s’assurer que l’âge, le sexe ou l’épilepsie ne dictent pas les prédictions contribue autant à la confidentialité des patients qu’à la rigueur de l’évaluation.

## Collaboration distincte sur le déclin cognitif chez l’adulte

En marge du projet d’EEG pédiatrique au CHU Sainte-Justine, j’ai cosigné une [prépublication de 2025](https://doi.org/10.21203/rs.3.rs-7814492/v2) portant sur la prédiction du déclin cognitif dans les synucléinopathies prodromiques chez l’adulte à l’aide de marqueurs cliniques et de l’apprentissage automatique, afin d’étudier les trajectoires vers la démence à corps de Lewy et la maladie de Parkinson. Il s’agit d’une population adulte et d’un jeu de données cliniques complètement distincts, liés au travail pédiatrique par un même souci des différences individuelles et de l’évaluation rigoureuse hors échantillon.

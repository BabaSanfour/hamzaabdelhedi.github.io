---
layout: project
lang: qc
project_slug: eeg-meg-foundation-models
base_route: /project/eeg-meg-foundation-models.html
permalink: /qc/project/eeg-meg-foundation-models.html
title: "Apprentissage de représentations et évaluation en M/EEG"
short_title: "Apprentissage de représentations M/EEG"
description: "Je synthétise la littérature émergente sur les réseaux de neurones et les modèles de fondation pour le M/EEG, j’évalue des représentations préentraînées et des métriques de décodage, et je publie des outils open-source pour garder ces méthodes inspectables et réutilisables."
status: "Volet méthodologique en cours"
last_reviewed: "novembre 2026"
question: "Qu’est-ce que les modèles apprennent vraiment des signaux cérébraux, et comment vérifier si ces représentations se généralisent d’une personne et d’un enregistrement à l’autre ?"
contribution_summary: "Je synthétise la littérature sur les réseaux de neurones et les modèles de fondation en MEG (revue de 119 études dans Journal of Neural Engineering en 2025 et deuxième auteur de la feuille de route 2026 sur les modèles de fondation MEG), je réalise des évaluations sur benchmarks et données cliniques (étude NeuroImage 2023 sur le déséquilibre des classes, compétitions PNPL et EEG pédiatrique au CHU Sainte-Justine), et je développe des bibliothèques open-source réutilisables (MNE-Denoise, CoCo-PiPe, Coord2Region et Jamica)."
role: "Développeur de méthodes, évaluateur et coauteur"
collaborators:
  - "Philipp Thölke"
  - "Yorguin Mantilla-Ramos"
  - "Arthur Dehgan"
  - "Sina Esmaeili"
  - "Karim Jerbi"
methods_display: "Apprentissage de représentations, modèles de fondation, évaluation inter-jeux de données, décodage cérébral, analyse reproductible"
method_ids:
  - representations
  - prediction
related_software:
  - coco-pipe
  - mne-denoise
  - coord2region
software_context:
  coco-pipe: "Cadre unifié pour les biosignaux couvrant l’extraction de caractéristiques, les représentations de modèles de fondation, la réduction de dimensionnalité, le décodage et la production de rapports."
  mne-denoise: "Boîte à outils open-source de débruitage et de retrait d’artefacts M/EEG conçue pour l’écosystème MNE-Python."
  coord2region: "Bibliothèque Python qui relie des coordonnées cérébrales 3D et des régions d’atlas à des étiquettes anatomiques, à la littérature et à des résumés."
image: /images/publications/meg-foundation-pathways.svg
image_alt: "Schéma des voies proposées vers un modèle de fondation MEG réutilisable, incluant le préentraînement natif en MEG, l’adaptation et la poursuite du préentraînement de modèles EEG, l’entraînement multimodal et le transfert depuis des modèles génériques de séries temporelles, avec leurs compromis en données, en calcul et en expressivité propre à la MEG."
links:
  - label: "meeg-fm-workshop"
    kind: "Atelier et notebooks"
    url: https://github.com/BabaSanfour/meeg-fm-workshop
    description: "Notebooks pratiques de l’atelier Brainhack Montréal 2026 comparant le décodage EEG classique aux modèles de fondation figés et affinés."
  - label: "Code sur le déséquilibre des classes"
    kind: "Dépôt compagnon de l’étude"
    url: https://github.com/thecocolab/data-imbalance
    description: "Code partagé accompagnant notre article NeuroImage 2023 sur les classifieurs et les métriques d’évaluation en décodage cérébral avec classes déséquilibrées."
publication_ids:
  - meg-foundation-roadmap
  - meg-ann-review
  - class-imbalance-brain-decoding
  - pnpl-competition-2025
  - pnpl-competition-reflections
  - pnpl-competition-2026
  - coord2region
paper_groups:
  - title: "Revues et feuilles de route"
    contribution: "J’ai dirigé la section II de la revue 2025 dans Journal of Neural Engineering portant sur 119 études MEG-ANN et contribué aux sections 3 à 5 comme deuxième auteur de la feuille de route 2026 sur les modèles de fondation MEG."
    publication_ids:
      - meg-foundation-roadmap
      - meg-ann-review
  - title: "Évaluation et benchmarks"
    contribution: "J’ai mené des analyses pour l’étude NeuroImage 2023 sur le déséquilibre des classes et contribué aux benchmarks des compétitions PNPL 2025 et 2026 de décodage de la parole."
    publication_ids:
      - pnpl-competition-2026
      - pnpl-competition-reflections
      - pnpl-competition-2025
      - class-imbalance-brain-decoding
  - title: "Outils réutilisables"
    contribution: "Je suis premier auteur et créateur de Coord2Region, en plus de contribuer au développement central de MNE-Denoise et CoCo-PiPe ainsi qu’à Jamica."
    publication_ids:
      - coord2region
figures:
  - src: /images/publications/meg-foundation-pathways.svg
    width: 1131
    height: 548
    alt: "Schéma des voies proposées vers un modèle de fondation MEG réutilisable, incluant le préentraînement natif en MEG, l’adaptation et la poursuite du préentraînement de modèles EEG, l’entraînement multimodal et le transfert depuis des modèles génériques de séries temporelles, avec leurs compromis en données, en calcul et en expressivité propre à la MEG."
    caption: "Voies de développement proposées pour les modèles de fondation MEG selon Thölke et al. (2026) : préentraînement natif en MEG, adaptation depuis l’EEG, entraînement multimodal et transfert depuis des séries temporelles génériques (pistes conceptuelles plutôt qu’un classement de performance)."
    credit: "Thölke, Abdelhedi, Mantilla-Ramos et al. (2026), arXiv"
    source_url: "https://arxiv.org/html/2609.04461v1#S1.F1"
    license: "CC BY 4.0"
connections:
  - project: pediatric-clinical-eeg
    note: "Évalue et adapte des modèles de fondation EEG préentraînés face à des descripteurs classiques sur 1 218 enregistrements hospitaliers de routine."
  - project: face-familiarity
    note: "S’appuie sur des modèles non entraînés appariés et des contrôles de stimuli pour évaluer l’alignement entre des modèles de vision et le M/EEG humain."
  - project: dynamic-decision-making
    note: "Met à profit le décodage résolu dans le temps et des pipelines réutilisables en espace des sources pour suivre l’information avant et après l’engagement."
---

## Trois chantiers complémentaires : synthèse, évaluation et outils

Mon travail dans ce volet s’articule autour de trois chantiers en EEG et en MEG chez l’humain : la synthèse de la littérature, l’évaluation des modèles existants et des benchmarks, ainsi que le développement de logiciels open-source réutilisables.

- **Synthétiser le domaine (publié et prépublication) :** dans notre [revue publiée dans *Journal of Neural Engineering* (2025)](https://doi.org/10.1088/1741-2552/addd4a), nous avons passé en revue de façon systématique 119 études appliquant des réseaux de neurones artificiels (ANN) à la MEG pour le décodage, la comparaison cerveau-modèle et le prétraitement (j’ai dirigé la section II). Nous avons prolongé cette réflexion dans [*A Roadmap for MEG Foundation Models* (2026)](https://arxiv.org/abs/2609.04461), où j’ai contribué comme deuxième auteur aux recommandations sur la représentation des données, le choix d’architectures, l’évaluation inter-sujets et l’infrastructure partagée.
- **Évaluer les modèles et les benchmarks de décodage (publié et en cours) :** dans notre [étude publiée dans *NeuroImage* (2023)](https://doi.org/10.1016/j.neuroimage.2023.120253), nous avons montré comment le déséquilibre des classes et le choix des métriques peuvent gonfler artificiellement les scores de décodage. Dans le cadre des compétitions PNPL 2025 et 2026 sur le décodage de la parole, j’ai contribué à des benchmarks MEG non invasifs testant le transfert d’une personne à l’autre. En clinique au [CHU Sainte-Justine](/qc/project/pediatric-clinical-eeg.html), j’évalue et j’adapte quatre modèles de fondation EEG préentraînés (représentations figées, adaptation de bas rang et affinage complet) face à un transformer entraîné sur la cohorte et à des descripteurs classiques.
- **Bâtir des logiciels open-source réutilisables (en cours) :** en parallèle des articles et benchmarks, je cocrée et maintiens [MNE-Denoise](/qc/software/#mne-denoise) (présenté au sprint des mainteneurs de MNE-Python 2026 à Paris), j’ai créé [CoCo-PiPe](/qc/software/#coco-pipe) et [Coord2Region](/qc/software/#coord2region), je contribue à [Jamica](https://github.com/snesmaeili/jamica) et à l’écosystème MNE, et j’ai enseigné les workflows de modèles de fondation EEG figés contre affinés dans un [atelier ouvert à Brainhack Montréal 2026](https://github.com/BabaSanfour/meeg-fm-workshop).

## Pourquoi l’évaluation fait partie intégrante de la question scientifique

En clinique, en perception comme en décodage de la parole, un meilleur score sur un jeu de test ne suffit pas à dire ce qu’un modèle a réellement appris. Des choix d’évaluation très concrets (quelles références reçoivent le même effort de réglage d’hyperparamètres, si la validation croisée sépare bien les patients, comment le déséquilibre des classes est traité et quelle part d’identité individuelle transpire des représentations) décident si un résultat tient la route hors de sa cohorte d’entraînement. Rendre ces pipelines inspectables en code ouvert permet à d’autres laboratoires de vérifier et d’adapter les mêmes benchmarks sur leurs propres enregistrements.

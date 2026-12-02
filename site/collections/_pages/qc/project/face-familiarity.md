---
layout: project
lang: qc
project_slug: face-familiarity
base_route: /project/face-familiarity.html
permalink: /qc/project/face-familiarity.html
title: "Perception visuelle dans le cerveau et dans les modèles"
short_title: "Perception : cerveau et modèles"
description: "Je compare les réponses EEG et MEG humaines à des réseaux de neurones artificiels pendant la perception de visages familiers et d’expressions faciales dynamiques afin de voir comment les objectifs d’entraînement, le préentraînement et la vidéo façonnent l’alignement cerveau-modèle."
status: "Mémoire de maîtrise et collaboration subséquente"
last_reviewed: "novembre 2026"
question: "Qu’est-ce qu’un modèle de vision doit apprendre pour s’aligner sur la façon dont le cerveau humain perçoit les visages et les expressions en mouvement ?"
contribution_summary: "Pour l’étude sur la familiarité des visages (mémoire de maîtrise sous la direction des professeurs Karim Jerbi et Shahab Bakhtiari), j’ai mené le traitement MEG en espace des sources, les comparaisons avec des réseaux de neurones convolutifs (CNN), les figures et la rédaction du manuscrit. Pour l’étude de suivi sur les expressions faciales dynamiques (acceptée à NeurIPS 2026), j’ai encadré la première auteure, Maryem Benslimane, pour le protocole d’analyse, la RSA EEG résolue dans le temps, les contrôles statistiques et la rédaction."
role: "Premier auteur (familiarité des visages) et deuxième auteur / mentor de recherche (expressions dynamiques)"
collaborators:
  - "Karim Jerbi"
  - "Shahab Bakhtiari"
  - "Maryem Benslimane"
  - "Vanessa Hadid"
methods_display: "EEG et MEG, reconstruction de sources, réseaux de neurones optimisés par tâche, analyse de similarité représentationnelle (RSA)"
method_ids:
  - representations
  - dynamics
related_software: []
image: /images/publications/task-optimized-design-960.webp
image_alt: "Schéma de l’étude comparant des réponses MEG reconstruites en espace des sources à sept architectures CNN entraînées sur l’identité faciale, les catégories d’objets ou les deux, ainsi qu’à des modèles non entraînés, par analyse de similarité représentationnelle dans le temps."
has_figures: true
links:
  - label: "MFRS"
    kind: "Pipeline principal de maîtrise"
    url: https://github.com/BabaSanfour/MFRS
    description: "Workflow complet de ma maîtrise pour la prépublication de 2026 sur la familiarité des visages, de l’entraînement des modèles et du traitement MEG en espace des sources jusqu’à la RSA résolue dans le temps. C’est le meilleur point de départ pour cette étude."
  - label: "FER-timeresolved-rsa"
    kind: "Dépôt NeurIPS 2026"
    url: https://github.com/thecocolab/FER-timeresolved-rsa
    description: "Code accompagnant notre article NeurIPS 2026 qui compare 21 variantes de modèles image, vidéo et vidéo-langage à l’EEG humain pendant la perception d’expressions faciales dynamiques."
  - label: "CNN-MEG-FaceProcessing"
    kind: "Scripts d’analyse antérieurs (2021-2022)"
    url: https://github.com/BabaSanfour/CNN-MEG-FaceProcessing
    description: "Premiers scripts issus de mon projet de fin d’études d’ingénieur et de CCN 2022, comparant des CNN dédiés aux visages à des données MEG au niveau des capteurs."
publication_ids:
  - fer-neural-alignment-neurips-2026
  - face-familiarity-preprint
  - reconnaissance-faciale-ai-humains
  - ccn-2024-face-dynamics
  - ccn-2022-face-representations
connections:
  - project: eeg-meg-foundation-models
    note: "Les deux volets vérifient ce que capturent réellement les représentations apprises par les réseaux de neurones et quels contrôles distinguent un véritable alignement d’un facteur confondant."
  - project: dynamic-decision-making
    note: "Les expressions faciales qui évoluent graduellement servent aussi de stimulus visuel dynamique dans l’étude 2 de ma thèse de doctorat."
---

## Familiarité des visages : apprentissage spécialisé et vision plus générale

Dans la vie de tous les jours, on reconnaît un visage familier plus vite et plus facilement qu’un visage inconnu. Une question classique en neurosciences visuelles est de savoir si cet avantage repose sur des représentations spécialisées pour l’identité faciale ou sur des mécanismes visuels plus généraux partagés avec la reconnaissance d’objets.

Notre [prépublication bioRxiv de 2026](https://doi.org/10.64898/2026.09.08.750266) montre que la réponse dépend de l’étape du traitement visuel plutôt que d’être tout ou rien. À l’aide de sept architectures de réseaux de neurones convolutifs (CNN) entraînées sur l’identité faciale, sur des catégories d’objets ou sur les deux, en parallèle de modèles non entraînés, nous avons comparé leurs activations à des données MEG reconstruites en espace des sources par analyse de similarité représentationnelle (RSA) dans le temps. D’une architecture à l’autre, la familiarité devançait l’alignement cerveau-modèle dans le cortex occipital latéral (LOC) et le renforçait plus tard dans le cortex fusiforme. L’entraînement sur l’identité faciale contraignait le plus systématiquement ce décalage temporel précoce dans le LOC, alors que les représentations plus tardives du cortex fusiforme restaient compatibles avec des objectifs d’apprentissage visuel plus larges.

Ce travail a démarré lors de mon projet de fin d’études d’ingénieur en 2021 ([CNN-MEG-FaceProcessing](https://github.com/BabaSanfour/CNN-MEG-FaceProcessing), présenté à Cognitive Computational Neuroscience [CCN] 2022) avant de prendre de l’ampleur dans le pipeline de mon mémoire de maîtrise ([MFRS](https://github.com/BabaSanfour/MFRS), présenté à COSYNE 2024 et à CCN 2024).

<div class="research-figures research-figures--inline">
{% include project-figure.html
  src="/images/publications/task-optimized-design-960.webp"
  full_src="/images/publications/task-optimized-design-1280.webp"
  width="960"
  height="842"
  title="Protocole de l’étude sur la familiarité des visages"
  alt="Schéma de l’étude comparant des réponses MEG reconstruites en espace des sources à sept architectures CNN entraînées sur l’identité faciale, les catégories d’objets ou les catégories d’objets incluant des visages, en plus de modèles non entraînés, par analyse de similarité représentationnelle dans le temps."
  caption="Protocole de l’étude sur la familiarité des visages : comparaison entre des données MEG en espace des sources et sept architectures CNN entraînées selon des objectifs appariés ainsi que des modèles non entraînés, couche par couche et au fil du temps (illustre le dispositif expérimental plutôt que les résultats empiriques)."
  credit="Abdelhedi, Bakhtiari, and Jerbi (2026), bioRxiv"
  source_url="https://doi.org/10.64898/2026.09.08.750266"
%}
</div>

## Expressions faciales dynamiques : NeurIPS 2026

Une deuxième étude, dirigée par l’étudiante à la maîtrise Maryem Benslimane et dans laquelle j’agissais comme deuxième auteur et mentor de recherche, pose une question voisine sur la perception vidéo : quelle étape de l’entraînement d’un modèle fait progresser son alignement avec l’EEG humain quand des personnes regardent des expressions faciales en mouvement ? Acceptée dans la [piste principale de NeurIPS 2026](https://openreview.net/forum?id=jMlzffZ5UW), l’étude compare l’EEG de 25 participant·es regardant 54 vidéos d’une seconde exprimant la peur, la joie ou la neutralité (visage découvert, avec lunettes de soleil ou avec masque) à 21 variantes issues de six familles de modèles image, vidéo et vidéo-langage (poids aléatoires, préentraînement générique, reconnaissance faciale et affinage sur les émotions).

Chaque comparaison a été testée face à des réseaux non entraînés appariés, une distribution nulle par permutation répétant la sélection de couches et de fenêtres temporelles, ainsi que des contrôles de bas niveau sur les stimuli (identité, occlusion, pixels, flux optique et énergie du mouvement). Une fois ces contrôles appliqués, les effets convergeaient entre 187 et 250 ms au-dessus des électrodes occipito-temporales : le préentraînement générique et l’entrée vidéo augmentaient l’alignement avec l’EEG, tandis que l’entraînement sur l’identité faciale le faisait baisser dans plusieurs comparaisons et que l’affinage sur les émotions n’ajoutait presque rien. Sur les 130 réseaux testés, une meilleure décodabilité des émotions ne prédisait pas un meilleur alignement avec le cerveau.

<div class="research-figures research-figures--inline">
{% include project-figure.html
  src="/images/publications/fer-neural-alignment-design-960.webp"
  full_src="/images/publications/fer-neural-alignment-design-1600.webp"
  width="960"
  height="513"
  title="Protocole de l’étude sur les expressions faciales dynamiques"
  alt="Schéma en six volets montrant 54 vidéos d’expressions faciales dynamiques de peur, de joie et neutres (visage découvert, lunettes de soleil, masque), les régions d’électrodes EEG sur 13 fenêtres temporelles, 21 variantes issues de six familles de modèles, les matrices de dissimilarité représentationnelle et la RSA de Spearman par couche et dans le temps."
  caption="Protocole de l’étude sur les expressions faciales dynamiques : 54 vidéos d’une seconde (visage découvert, avec lunettes de soleil ou avec masque), EEG de surface réparti en quatre régions et 21 variantes de six familles de modèles image, vidéo et vidéo-langage évaluées avec contrôles par permutation et contrôles de stimuli."
  credit="Benslimane, Abdelhedi, Hadid, and Jerbi (2026), NeurIPS 2026"
  source_url="https://openreview.net/forum?id=jMlzffZ5UW"
%}
</div>

Dans ces deux études, traiter la performance sur une tâche et l’alignement cerveau-modèle comme deux questions empiriques distinctes, tout en testant chaque résultat contre des modèles non entraînés et des contrôles de stimuli, permet de séparer une vraie correspondance apprise des biais d’architecture ou des propriétés visuelles de bas niveau.

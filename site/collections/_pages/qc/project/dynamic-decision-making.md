---
layout: project
lang: qc
project_slug: dynamic-decision-making
base_route: /project/dynamic-decision-making.html
permalink: /qc/project/dynamic-decision-making.html
title: "Décider quand l’information change"
short_title: "Décisions et engagement"
description: "Mon doctorat porte sur la façon dont la dynamique cérébrale humaine combine des indices sensoriels qui changent en continu avec la pression du temps qui monte, jusqu’à l’engagement dans une action et même après, ainsi que sur les variations entre essais, personnes et stimulants."
status: "Doctorat en cours"
last_reviewed: "novembre 2026"
question: "Quand les indices sensoriels changent pendant la délibération, comment l’activité cérébrale pèse-t-elle la nouvelle information face à la pression du temps qui monte, et jusqu’à quel point reste-t-elle réactive une fois le choix engagé ?"
contribution_summary: "J’ai bâti le pipeline d’analyse en espace des sources pour la magnétoencéphalographie (MEG) et l’électroencéphalographie (EEG), ajusté et comparé des modèles comportementaux concurrents, mené les analyses de trajectoires en espace d’états et de décodage, et développé les outils open-source associés (MNE-Denoise et CoCo-PiPe) sous la direction des professeurs Karim Jerbi et Paul Cisek."
role: "Doctorant en génie biomédical"
collaborators:
  - "Karim Jerbi (directeur)"
  - "Paul Cisek (codirecteur)"
methods_display: "MEG et EEG, modèles comportementaux, trajectoires neuronales, couplage oscillatoire, décodage résolu dans le temps"
method_ids:
  - dynamics
  - prediction
related_software:
  - mne-denoise
  - coco-pipe
software_context:
  mne-denoise: "Nettoyage des enregistrements EEG et MEG avant d’estimer la dynamique au niveau des sources."
  coco-pipe: "Pipelines réutilisables pour les mesures spectrales, les trajectoires neuronales, la complexité et le décodage."
links:
  - label: "meg-tokens"
    kind: "Dépôt d’analyse principal"
    url: https://github.com/BabaSanfour/meg-tokens
    description: "Analyse comportementale, prétraitement MEG, reconstruction de sources, trajectoires en espace d’états et analyses de la tâche des jetons."
publication_ids:
  - signals-to-trajectories
paper_notes:
  signals-to-trajectories: "Guide méthodologique présentant le workflow de trajectoires par analyse en composantes principales (PCA) utilisé dans cette thèse, cosigné avec Karim Jerbi et Paul Cisek."
connections:
  - project: brain-states-and-cognition
    note: "La pente spectrale, les rythmes et la complexité relient le moment où une décision se prend à des questions plus larges sur l’état cérébral du moment."
  - project: eeg-meg-foundation-models
    note: "Le décodage résolu dans le temps permet de tester quelle information l’activité cérébrale encode avant et après l’engagement estimé."
---

## Rester ouvert à une information qui change

Une personne au volant qui attend pour tourner à gauche devant la circulation en sens inverse regarde l’espace entre les voitures s’ouvrir et se refermer. S’élancer trop tôt comporte un risque de collision, alors qu’attendre trop longtemps fait rater l’ouverture : la pression d’agir monte à chaque seconde. Dans ce genre de situation, l’humain et les autres animaux doivent soupeser la valeur d’un bon choix face au coût du temps passé à attendre.

La plupart des tâches de laboratoire gardent le signal sensoriel constant pendant tout l’essai, de sorte que seul du bruit aléatoire fluctue autour d’une bonne réponse fixe. Dans ces conditions, des modèles comportementaux concurrents prédisent souvent des choix et des temps de réponse très semblables. En laissant plutôt les indices sensoriels évoluer ou s’inverser pendant que la personne décide au moment où elle se sent prête, on arrive à départager combien de temps les premiers indices comptent encore, comment la pression du temps qui monte façonne la compétition entre les actions possibles, et ce que le cerveau fait des nouveaux indices qui arrivent après l’engagement estimé.

Ma thèse de doctorat (examen de synthèse réussi en novembre 2026) s’articule autour de trois questions :

- Pendant la délibération, est-ce qu’un signal de pression du temps multiplie les indices sensoriels filtrés dans le cortex sensorimoteur, ou pousse-t-il simplement la préparation motrice vers un seuil fixe sans modifier la réponse à chaque nouvel indice ?
- L’engagement estimé correspond-il au passage de l’activité sensorimotrice vers un état plus stable et spécifique au choix, après quoi les régions motrices répondent moins aux nouveaux indices pendant que le cortex postérieur continue de les encoder ?
- Comment l’état cérébral spontané, le niveau d’éveil, le trouble du déficit de l’attention avec ou sans hyperactivité (TDAH) et les stimulants déplacent-ils le temps pendant lequel une décision reste ouverte ?

<figure class="research-schematic" aria-labelledby="dm-schematic-title">
  <figcaption id="dm-schematic-title" class="research-schematic__title">Schéma explicatif : deux protocoles de prise de décision dynamique</figcaption>
  <ol class="research-schematic__steps">
    <li>
      <div class="research-schematic__step-head"><span class="research-schematic__step-num">1</span><strong>Indices sensoriels qui changent</strong></div>
      <p><strong>Étude 1 (tâche des jetons en MEG, 32 adultes) :</strong> 15 jetons sautent un à un toutes les 200 ms vers deux cibles ; les premiers jetons peuvent induire en erreur puis la tendance s’inverse.</p>
      <p><strong>Étude 2 (visages en transformation en EEG, 74 adultes) :</strong> un visage neutre se transforme graduellement en expression joyeuse ou triste, parfois avec des indices déterminants qui n’arrivent que tardivement.</p>
    </li>
    <li>
      <div class="research-schematic__step-head"><span class="research-schematic__step-num">2</span><strong>Délibération et pression du temps</strong></div>
      <p>Les actions possibles rivalisent dans le cortex frontopariétal et sensorimoteur pendant que le coût d’attente augmente. Dans l’étude 1, les jetons restants sautent toutes les 20 ms après la réponse dans les blocs rapides contre 170 ms dans les blocs lents, si bien que répondre plus tôt fait gagner davantage de temps en bloc rapide.</p>
    </li>
    <li>
      <div class="research-schematic__step-head"><span class="research-schematic__step-num">3</span><strong>Engagement estimé</strong></div>
      <p>Le moment de la décision est estimé à partir du comportement (temps de réponse moins temps de réaction simple moyen dans l’étude 1 ; temps de réponse moins temps non décisionnel ajusté dans l’étude 2) afin d’analyser les trajectoires neuronales, le couplage et la variabilité inter-essais autour de l’engagement.</p>
    </li>
    <li>
      <div class="research-schematic__step-head"><span class="research-schematic__step-num">4</span><strong>Indices après l’engagement</strong></div>
      <p>Les jetons continuent de sauter après le choix, ce qui permet de vérifier si le cortex moteur devient moins sensible aux indices tardifs alors que les régions postérieures continuent d’encoder les changements du signal.</p>
    </li>
  </ol>
  <p class="research-schematic__note">Vue conceptuelle des étapes expérimentales des études 1 et 2 ; il ne s’agit pas d’un graphique de données empiriques.</p>
</figure>

## Du comportement à la dynamique cérébrale à grande échelle

Je suis l’activité cérébrale reconstruite en espace des sources à travers 360 régions corticales à partir des modèles d’imagerie par résonance magnétique (IRM) individuels. Plutôt que d’isoler un seul capteur, je combine rythmes par bande de fréquences, trajectoires neuronales de faible dimension, couplage entre régions, variabilité d’un essai à l’autre, pente spectrale et corrélations temporelles à longue portée. Des décodeurs résolus dans le temps testent ce qui est encodé avant et après l’engagement, tandis que les modèles comportementaux (comparant la modulation par l’urgence aux modèles de diffusion à seuil fixe, à seuil décroissant et à urgence additive) fournissent des régresseurs essai par essai confrontés directement à l’activité cérébrale.

Dans l’étude 1 (32 adultes, MEG à 275 capteurs, 16 324 essais), les résultats préliminaires présentés au congrès Montreal AI and Neuroscience (MAIN) 2026 montrent que les participant·es s’adaptent bel et bien au coût de l’attente. Les décisions étaient environ 10 % plus rapides dans les blocs rapides que dans les blocs lents (1 186 contre 1 314 ms chez 28 des 32 participant·es) pour une précision comparable (0,836 contre 0,839), et la précision sur les essais trompeurs passait de 9 % pour les décisions les plus rapides à 60 % pour les plus lentes.

En validation hors échantillon, le modèle de modulation par l’urgence (*urgency gating*) a surpassé le modèle de diffusion à seuil fixe chez 30 des 32 participant·es.

En MEG reconstruite en espace des sources, une composante bêta liée à la pression du temps montait dans toutes les conditions, le choix devenait décodable dès 0,4 s avant l’engagement estimé dans les cortex sensorimoteur et prémoteur, et la puissance bêta motrice au moment de l’engagement variait selon le temps de décision plutôt que d’atteindre un niveau fixe unique.

Pour que ce workflow de trajectoires soit réutilisable au-delà de ma thèse, j’intègre les modules d’analyse en espace d’états dans [CoCo-PiPe](/qc/software/#coco-pipe) et je partage un parcours interactif dans le [tutoriel sur les trajectoires PCA](/qc/teaching/#pca-trajectories).

## Généralisation et étude croisée à venir

Deux autres études prolongent ces résultats vers d’autres paradigmes, d’autres populations et la pharmacologie :

- **Étude 2 (données EEG déjà recueillies, 74 adultes) :** un EEG à 256 électrodes enregistré pendant une tâche de visages qui se transforment dynamiquement vérifie si les personnes qui répondent tôt ou tard diffèrent par la chronologie des modulations bêta motrices par rapport à l’activité liée aux indices sensoriels, ce qui évite la circularité d’estimer la pression du temps uniquement à partir des temps de réponse.
- **Étude 3 (étude croisée en MEG prévue) :** environ 40 adultes neurotypiques et 40 adultes vivant avec un TDAH prendront part à un protocole croisé à double insu comparant placebo, caféine et méthylphénidate, combinant MEG, pupillométrie et oculométrie. Ce dispositif permettra de voir si l’éveil, le TDAH et les stimulants déplacent le moment de l’engagement en modulant la pression du temps ou en changeant le poids accordé aux indices sensoriels.

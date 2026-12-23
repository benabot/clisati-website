# P6.5.5d — Écoconception et performances du 22 décembre 2026

**Avis favorable en laboratoire** sur `e44b66e9a0a7bafa99eab7accc99cb38ff04d408`.
Les plafonds réseau et DOM tiennent. L’accueil sur ordinateur utilise les dix
requêtes permises. Aucun changement de code ni de média. La recette publique
et les Core Web Vitals de terrain restent ouverts.

**Note du 23 décembre 2026.** Les mesures ci-dessous sont historiques et
antérieures à l’intégration de GoatCounter. Aucun nouveau relevé complet ni
résultat de production n’est disponible ; les budgets actuels figurent dans
le cahier des charges.

## Conditions et preuves

[Protocole](SPEC_WEBSITE.md#budgets-et-protocole-décoconception) appliqué à
`.output/public` après `npm run generate`. Apple M2, macOS 27.3 arm64,
Node 24.24.0, npm 11.21.3, Nuxt 4.7.1, Playwright 1.66.1 pilotant
Chrome stable 159.0.8154.113 sans interface, thème système sombre.

- Ordinateur 1 280 × 800 DPR 1, réseau local et CPU sans limitation.
  Mobile émulé 390 × 844 DPR 2, 1,6 Mbit/s descendant, 0,8 montant,
  latence 150 ms et CPU ×4 via DevTools.
- Serveur local HTTP/1.1 à la racine, textes gzip, images brutes.
  HTML revalidé par ETag, ressources fraîches pendant une heure.
  Ces paramètres de laboratoire ne préjugent pas de ceux de Netlify.
- Cinq contextes neufs par page et profil, chacun suivi d’un rechargement
  avec cache. Fenêtre de navigation jusqu’à `load` + 2 s sans action,
  prolongée de 600 ms pour détecter les départs tardifs. Aucun départ tardif.
  Les temps de trace incluent cette observation et l’instrumentation.
  Plusieurs séries distinctes ont partagé la machine.
- [Relevé des 100 navigations](PERFORMANCE.csv). `en/fr` désignent les
  accueils, `pe/pf` les politiques EN/FR, `err` le fichier /404.html servi
  directement. D/M pour ordinateur/mobile et c/w pour froid/chaud.
  Les HAR, traces Chromium compressées, journaux et scripts de mesure
  restent en local dans `.cache/p655d/`, hors Git.
- Total des réponses HTTP, en-têtes et favicon compris, contrôlé par
  `ResourceFinish.encodedDataLength` et les octets écrits par le serveur.
  Hors en-têtes sortants et transport. Les catégories utilisent le corps
  encodé. Les octets de fichier sont présentés séparément.

## Transferts initiaux

Octets à froid, invariants sur les cinq essais. À chaud, une seule requête
réseau par page, réponse HTML 304 de 152 octets (151 pour la 404), zéro octet de corps.
Les autres ressources sont réutilisées localement.

| Page | Fichiers bruts | Corps encodés | Total HTTP | Requêtes | Éléments |
| --- | ---: | ---: | ---: | ---: | ---: |
| Accueil EN ordinateur | 178 352 | 142 225 | 144 371 | 10 | 346 |
| Accueil FR ordinateur | 179 782 | 142 645 | 144 791 | 10 | 346 |
| Accueil EN mobile | 149 302 | 113 175 | 115 117 | 9 | 346 |
| Accueil FR mobile | 150 732 | 113 595 | 115 537 | 9 | 346 |
| Politique EN | 33 454 | 14 121 | 15 220 | 5 | 110 |
| Politique FR | 33 969 | 14 329 | 15 428 | 5 | 110 |
| 404 | 8 423 | 7 508 | 8 374 | 4 | 21 |
| Plafond | — | — | 245 760 | 10 | 550 |

| Ressource | Brut (octets) | Corps (octets) | Plafond (Kio) |
| --- | ---: | ---: | ---: |
| HTML accueil EN / FR | 24 866 / 26 296 | 6 417 / 6 837 | 28 |
| HTML politique EN / FR | 7 191 / 7 706 | 2 428 / 2 636 | 28 |
| CSS commun | 17 796 | 4 390 | 20 |
| JS accueil / politique | 6 546 / 2 063 | 2 274 / 899 | 8 |
| Images accueil ordinateur / mobile | 129 144 / 100 094 | 129 144 / 100 094 | 180 |
| Favicon seul hors accueil | 6 404 | 6 404 | 180 |
| 404 HTML / CSS / JS | 831 / 924 / 264 | 443 / 472 / 189 | 28 / 20 / 8 |

Aucun script incorporé, runtime Vue/Nuxt, téléchargement de police, tiers ou
GIF initial. Les trois scripts natifs de l’accueil pèsent 189 octets pour
`theme-init.js`, 710 pour `theme.js` et 1 375 pour `demos.js` après gzip.
Le HTML conserve les contenus et liens sans hydratation.

## Rendu des accueils

Médiane [minimum–maximum] en ms. La dernière colonne donne le maximum de CLS.
Les mesures par passage, y compris les pages secondaires, figurent dans le CSV.

| Profil | LCP froid | LCP chaud | Thread principal froid | Thread principal chaud | CLS max |
| --- | ---: | ---: | ---: | ---: | ---: |
| EN ordinateur | 72 [64–976] | 52 [40–56] | 55,7 [48,1–127,3] | 30 [28,5–34,7] | 0,00308 |
| FR ordinateur | 72 [56–112] | 32 [28–44] | 51,7 [49,9–102,8] | 26,1 [24,5–26,4] | 0,00363 |
| EN mobile | 660 [640–668] | 248 [212–256] | 200,3 [188–223,3] | 83,4 [71,2–85,9] | 0 |
| FR mobile | 660 [648–668] | 216 [208–252] | 199,4 [191,9–206,2] | 71,6 [70,2–88] | 0 |

Les petits décalages concernent l’en-tête lorsque le sélecteur de thème
apparaît. Le temps principal cumule les tâches `RunTask` du rendu.
Il ne mesure pas une tâche bloquante unique. Médianes à froid en ms, EN / FR.

| Événement de trace | Ordinateur | Mobile |
| --- | ---: | ---: |
| Évaluation des scripts du site | 2,0 / 1,5 | 4,9 / 4,6 |
| Recalcul des styles | 6,8 / 6,0 | 24,5 / 25,6 |
| Mise en page | 17,0 / 15,5 | 64,4 / 66,9 |
| Peinture | 3,3 / 3,0 | 19,6 / 20,7 |
| Dont images CSS de TerminalFrame | 0,10 / 0,08 | 0,4 / 0,7 |
| Décodage WebP observé | 10,1 / 8,6 | 2,6 / 2,8 |

Les événements peuvent se chevaucher ou relever de threads différents.
Les trois dégradés radiaux et l’ombre du cadre sont statiques. Aucun mouvement
continu observé au repos. Les événements `PaintImage` CSS du cadre ne
permettent pas d’isoler le coût GPU ni celui de l’ombre. Aucun motif mesuré
de retirer les effets Signature.

## Médias et interactions

Sur les 40 navigations d’accueil, le candidat LCP est toujours
`/images/screenshots/clisati-home.webp`, présent dans le HTML avec priorité
haute. Largeur rendue de 642 px sur ordinateur et 334 px sur mobile.
Les trois affiches sont en chargement différé et décodage asynchrone.
Les `currentSrc` relevés sous le même chemin correspondent à
`clisati-corrected-exercise.webp`, `clisati-shortcut.webp` et, sur ordinateur,
`clisati-progress.webp`. Sur mobile avec JS, cette dernière reste sans source
courante à l’entrée. Elle ajoute 29 254 octets en revenant aux démos ou
en réaffichant le poster lors de l’agrandissement de la progression.

Dans chaque langue et profil, arrivée à froid distincte par GIF, navigation
vers Installation sans transfert supplémentaire, lecture, agrandissement
et fermeture. Une seule requête GIF, aucune seconde copie au passage en
modale. Chaque réponse tient dans les 3 Mio autorisés.

| Démo | Fichier (octets) | Réponse HTTP (octets) |
| --- | ---: | ---: |
| Première séance | 2 066 693 | 2 066 900 |
| Raccourci | 846 459 | 846 664 |
| Progression | 1 891 507 | 1 891 714 |

Les sept captures ont été ouvertes et décodées à 1 120 × 742. Les quatre
images déjà chargées sont réutilisées. Seuls le QCM, les chapitres et les
préférences nécessitent un nouveau fichier à l’ouverture, respectivement
23 622, 51 274 et 32 342 octets en HTTP. Aucune URL téléchargée deux fois
dans ces parcours.

Sans JS, les sept liens WebP et trois liens GIF, les commandes, les déroulés
et l’installation restent accessibles. Ouverture directe du QCM et du GIF
de raccourci vérifiée. Les quatre WebP de la page sont alors chargés dès
l’entrée, même sur mobile (7 requêtes avec favicon). Contrôle complémentaire
en thème clair sur mobile sans bridage, aucun départ supplémentaire entre
2 et 10 s après chargement, avec ou sans JS.

## Réactivité et limites

Sur les 100 navigations, les totaux serveur et Chromium concordent.
LCP maximal de 1 020 ms et CLS maximal de 0,003625, sous les repères
de 2,5 s et 0,1. Les cibles terrain portent sur le 75ᵉ percentile.
Aucun INP terrain ne peut être établi avant publication et disponibilité
de données publiques suffisantes.

**Réserve mobile FR.** Après le saut vers Installation, le clic de lecture
de la première séance atteint 224 ms dans Event Timing. Les cinq reprises
à froid donnent 224, 40, 24, 24 et 24 ms (médiane 24 ms). Les deux pics
dépassent le repère de 200 ms au premier passage de chaque série.
Le traitement du clic dure environ 3 ms, sans tâche longue observée.
La première peinture démarre dans les 30 ms après le clic. La cause du
délai de présentation reste incertaine. Les autres parcours initiaux
restent à 128 ms ou moins. Aucun gain ciblé démontré. Revoir cette
interaction sur mobile réel lors de la recette publique avec le cache et
la compression de l’hébergeur.

## Contrôles complémentaires

Lighthouse CLI 13.7.0 lancé ponctuellement via npx dans un cache isolé,
sans ajout au projet. Un passage Performance par accueil et profil,
mêmes dimensions, bridage DevTools sur mobile. Les résultats indépendants
de la série principale fluctuent, surtout au premier lancement.

| Profil | Performance / 100 | LCP (ms) | CLS | TBT (ms) |
| --- | ---: | ---: | ---: | ---: |
| EN ordinateur | 95 | 1 145 | 0 | 26 |
| FR ordinateur | 100 | 88 | 0 | 0 |
| EN mobile | 100 | 680 | 0 | 0 |
| FR mobile | 100 | 669 | 0 | 0 |

Estimation EcoIndex locale de **81/100 (A)** sur les quatre entrées
d’accueil. Calcul par interpolation des [quantiles CNUMR](https://github.com/cnumr/ecoindex_node/blob/master/ecoindex.js)
sur 346 éléments, 9 ou 10 requêtes et le total HTTP en Kio, sans défilement.
Aucune soumission externe. Cet indicateur et Lighthouse ne mesurent ni
l’énergie ni l’empreinte carbone.

Génération statique, typage, 81 tests statiques et 20 tests Chromium
(`home`, `resources`, `progressive-enhancement`) réussis. Les avertissements
de configuration npm et de dépréciation CSS de l’outillage restent hors lot.

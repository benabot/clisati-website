# Décisions — Site officiel Clisati

## Références produit approuvées

Le dépôt logiciel reste maître des décisions communes. Les références
suivantes sont épinglées au SHA documentaire `254645e4ee5a52ce0cee24721523267d3570a13b` :

- [Direction artistique P6.5.2](https://github.com/benabot/clisati/blob/254645e4ee5a52ce0cee24721523267d3570a13b/docs/DECISIONS.md#decision-p652-direction-artistique).
- [Séparation des dépôts et Netlify](https://github.com/benabot/clisati/blob/254645e4ee5a52ce0cee24721523267d3570a13b/docs/DECISIONS.md#decision-p65-site-depot-independant).
- [Article technique, ancien périmètre P7](https://github.com/benabot/clisati/blob/254645e4ee5a52ce0cee24721523267d3570a13b/docs/DECISIONS.md#decision-p7-article-technique).
- [Maquettes définitives Penpot](https://design.penpot.app/?screen=workspace&team-id=b4ce4fde-fc7c-81a2-8004-36a16bafb1db&file-id=6609c272-5279-8153-8009-1c18850bd3d9&page-id=21720f31-2d83-8024-8009-1c55fef1b71d).

Ces décisions ne sont pas réécrites ici. Le [cahier des charges](SPEC_WEBSITE.md)
et la [charte](BRAND.md) sont des références locales de travail.

## 18 décembre 2026 — Initialisation du dépôt web

Constats : dépôt indépendant public MIT, Nuxt 4 et configuration minimale,
Node 24.24.0 épinglé localement, npm 11.21.3, génération statique fonctionnelle.
Le logiciel conserve son nom de dossier historique ; aucun changement de la
configuration globale Node ni de la chaîne de distribution Go n'est requis.

Organisation de travail : branches atomiques depuis `dev`, intégration
fast-forward sans PR obligatoire, publication explicite depuis `main`.
À cette date, la politique de CI web restait à établir indépendamment de celle de Go.

## Arbitrages à venir (non actés)

- Maintenir les scripts de recette et la CI web ; définir la configuration Netlify minimale.
- Arbitrer les risques npm recensés dans [SECURITY](SECURITY.md#securite-p655e).

Ajouter les futures décisions datées ici, sans effacer leur historique.

<a id="finition-654"></a>

## 20 décembre 2026 — Finitions après recette du mainteneur

Direction graphique et structure éditoriale approuvées. Le menu principal
se limite à Installation, Documentation et GitHub dans la langue active.
Les démos restent accessibles depuis le hero et le programme depuis la méthode.

Sur l’accueil français, les slogans deviennent « Faites du terminal une seconde
nature. » et « Apprenez le terminal par la pratique. ». Cette décision remplace
la consigne initiale de conserver les slogans en anglais sur cette page.
La charte logicielle et les captures restent intactes.

## 20 décembre 2026 — Recette globale P6.5.4j

L’approbation du mainteneur sur l’accueil P6.5.4b–g est acquise. Les
corrections de recette portent sur le maintien de l’ancre au changement
de langue, le repli des démonstrations en erreur, les précisions
d’installation et le thème de la page 404.
La conservation de l’ancre utilise le script de préférences existant
pour éviter une requête supplémentaire.

Le périmètre intégré est prêt pour la qualification P6.5.5 ; son intégration
ultérieure est consignée dans PROJECT_STATE. Les résultats et les réserves sont
consignés dans la [recette historique](#recette-p654j).
Le renouvellement des médias reste différé. Les informations juridiques
et les vérifications sur l’hébergement restent des prérequis à la
publication. GoatCounter reste désactivé.

## 20 décembre 2026 — Orientation éditoriale et responsabilités

Publier rapidement la landing page actuelle après qualification et autorisation,
puis développer progressivement une ressource pédagogique de référence sur
l’apprentissage du terminal. Le backlog post-publication du site ne préjuge
pas de la numérotation des évolutions et exclut la génération massive de pages
d’exercices. Voir [TODO](../TODO.md#backlog-apres-publication).

`benabot/clisati` reste maître de la stratégie globale, du produit, de la
distribution, du lancement communautaire et des objectifs de croissance GitHub.
Clisati Website pilote le référencement web, le trafic qualifié, la conversion
vers GitHub, l’accessibilité, l’écoconception et l’hébergement.

`noScripts` a été retenu en P6.5.3 et la CI web indépendante est en place ;
leurs qualifications sont conservées dans [PROJECT_STATE](../PROJECT_STATE.md).
GoatCounter reste désactivé jusqu’à validation explicite, après examen des
conditions de confidentialité et mesure comparative des coûts avec et sans.

## 22 décembre 2026 — Finalisation accessibilité

Le propriétaire retire le raccourci Programme / Curriculum depuis la méthode
prévu le 20 décembre. La section et son ancre restent disponibles, ainsi que
le lien vers le QCM. Les sept liens de capture ouvrent une visionneuse native
avec repli direct. La recette manuelle VoiceOver et NVDA est écartée pour ce
lot, sans conclusion de conformité WCAG complète.

<a id="ordre-publication"></a>

## 22 décembre 2026 — Ordre de publication approuvé par le mainteneur

La numérotation historique est conservée. L’ordre d’exécution fait foi,
en particulier pour P6.6 avant P6.5.6.

1. P6.5.5e — Sécurité des dépendances et maintenance CI.
2. P6.5.5f — GoatCounter, confidentialité, RGPD et CNIL.
3. P6.5.5g — Conversion vers GitHub avec « Star on GitHub ».
4. P6.5.5h — Qualification finale du site.
5. P6.6a — Déclinaison des médias Clisati Signature pour GitHub.
6. P6.6b — Actualisation des README EN/FR et du Wiki GitHub.
7. P6.6c — Qualification finale du logiciel Go.
8. P6.6d — Release stable `v1.0.0` depuis `main` du dépôt logiciel.
9. P6.6e — Synchronisation et requalification du site.
10. P6.5.6 — Publication Netlify, DNS, HTTPS et indexation.
11. P7 — Lancement communautaire et communication.
12. P8 — SEO multipage et contenus pédagogiques.

En P6.6a, réutiliser les sept captures et trois GIF approuvés en intégrant
le cadre Clisati Signature dans les médias GitHub, indépendamment du CSS
du site. En P6.6d, vérifier les archives, sommes de contrôle, attestations
et canaux de distribution réellement publics. En P6.6e, reporter uniquement
ces informations vérifiées dans `app/data/distribution.ts` et les références
RC2 du site, puis requalifier le résultat. La recette P6.5.5h seule ne
permet pas de publier. La stable disponible, la requalification et
l’autorisation explicite du mainteneur sont nécessaires.

Les deux dépôts restent indépendants. Cette séquence remplace pour le site
l’ancien périmètre P7 de la référence épinglée. Le dépôt Go sera aligné lors
de sa prochaine intervention documentaire. La croissance GitHub reste un
objectif stratégique. Hébergement et DNS Netlify pour `clisati.beabot.fr`,
sans modification de la messagerie. GoatCounter reste désactivé jusqu’à
validation explicite.

## 22 décembre 2026 — Maintenance de Website CI

Les deux jobs utilisent des SHA complets vérifiés des actions officielles
sous Node 24, sans conserver les identifiants Git après checkout. Aucun
changement de la chaîne Nuxt. Les versions corrigées sortent des plages des
parents. [Diagnostic et arbitrage en attente](SECURITY.md#securite-p655e).

## Arbitrage de sécurité du 22 décembre 2026

Décision approuvée : clôturer P6.5.5e avec acceptation
temporaire et conditionnelle du risque résiduel.

Conserver les dépendances actuelles et séparer temporairement
la construction de la publication Netlify.

La construction doit être isolée, sans secrets de publication.
Seul un artefact statique vérifié issu d'un SHA qualifié
pourra être publié.

Réexamen avant publication et au plus tard le 22 janvier 2027.

Voir [SECURITY.md](SECURITY.md) pour le périmètre,
les justifications et les mesures compensatoires.

Cette décision ne modifie ni l'hébergement Netlify,
ni le DNS, ni l'ordre de publication validé.

## 23 décembre 2026 — Mesure d’audience du site

Retenir GoatCounter Cloud pour le seul site, selon un modèle inspiré de
Bordur : mesure des pages uniquement à cette date, opposition locale et respect des signaux
DNT/GPC. L’intégration est limitée au domaine de production ; son fonctionnement
effectif et son coût restent à qualifier. Une absence de bannière est envisagée,
mais l’exemption de consentement CNIL n’est pas formellement établie. Les
conditions de confidentialité et la nécessité éventuelle d’un consentement
restent à vérifier avant publication. Voir [SECURITY](SECURITY.md).

## P6.5.5g — Conversion vers GitHub

Retenir un CTA bilingue « Star on GitHub » / « Donner une étoile sur GitHub »
dans le hero et le footer, pointant directement vers le dépôt logiciel.
L’installation reste l’action principale. Le rendu Safari desktop et mobile
est approuvé en anglais sombre et français clair ; la qualification finale
du site a été qualifiée localement en P6.5.5h.

## 24 décembre 2026 — Qualification P6.5.5h et événements

La qualification locale est validée, sous réserve du commit, de la CI et de
l’intégration dans `dev`. La mesure GoatCounter s’étend aux événements de
[parcours instrumentés](SPEC_WEBSITE.md#mesure-daudience-et-budgets), sans
nouvelle dépendance et avec les protections existantes. Les clics GitHub et
téléchargements indiquent des intentions. La réception en production, les coûts
réseau et les conditions CNIL restent à vérifier. L’acceptation conditionnelle
du risque de la chaîne de build et ses mesures compensatoires sont maintenues.


---

> Archive historique déplacée depuis PROJECT_STATE.md. Les statuts, prochaines étapes et réserves ci-dessous décrivent la situation au 24 décembre 2026 ; pour l’état actuel, consulter [PROJECT_STATE](../PROJECT_STATE.md) et [TODO](../TODO.md).

## Archive — état du projet au 24 décembre 2026

Dernière mise à jour : 24 décembre 2026.

### État général

- P6.5.1 — Cahier des charges : validé.
- P6.5.2 — Maquettes Penpot : validées.
- P6.5.3 — Fondations techniques : validées.
- P6.5.4 — Intégration de la vitrine bilingue : clôturée et intégrée dans `dev`.
- P6.5.5 — Qualification locale achevée ; commit, CI et intégration dans `dev` en attente.
- P6.5.6 — Publication Netlify : non autorisée à ce stade.

P6.5.5a à e validées. [Ordre approuvé](DECISIONS.md#ordre-publication)
pour la suite du projet, en conservant la numérotation historique.

- P6.6a → b → c → d → e — médias Signature GitHub, README EN/FR et Wiki,
  qualification Go, stable `v1.0.0` depuis `main`, synchronisation et
  requalification du site.
- P6.5.6 → P7 → P8 — publication Netlify, DNS, HTTPS et indexation,
  lancement communautaire et communication, SEO multipage et pédagogie.

### P6.5.5h — Qualification locale du 24 décembre 2026

Selon les résultats validés par le mainteneur, `npm run test:all` a réussi
entièrement, avec quelques avertissements non bloquants ; génération statique
et budgets locaux validés. GoatCounter instrumente 14 événements distincts et
20 liens sur chaque accueil, avec parité EN/FR, sans nouvelle dépendance.
[Inventaire et limites](SPEC_WEBSITE.md#mesure-daudience-et-budgets).
Les clics GitHub et téléchargements mesurent des intentions, pas des étoiles
attribuées ni des installations effectives. La réception des événements et
les coûts réels restent à vérifier en production ; l’exemption CNIL n’est pas
établie. Aucune certification WCAG complète n’est revendiquée.

L’audit npm du 24 décembre relève 10 vulnérabilités : 9 modérées et 1 élevée,
avec les mêmes 24 avis qu’au 22 décembre. L’acceptation conditionnelle et les
mesures compensatoires sont maintenues ; voir [SECURITY](SECURITY.md).
Qualification locale acquise, commit, CI et intégration dans `dev` en attente.

### P6.5.5g — Conversion vers GitHub, clôturée

CTA « Star on GitHub » / « Donner une étoile sur GitHub » dans le hero et
le footer, avec lien direct vers le dépôt logiciel ; l’installation reste
l’action principale. Rendu approuvé dans Safari sur desktop et mobile, en
anglais sombre et français clair. Selon la validation communiquée : `npm test`,
`resources.spec.ts`, `responsive.spec.ts` et `git diff --check` réussis.
La qualification locale P6.5.5h est consignée ci-dessus.

### P6.5.5f — GoatCounter et confidentialité, bilan local du 23 décembre 2026

GoatCounter Cloud est configuré pour `clisati.goatcounter.com` ; le script
natif charge le service uniquement sur le domaine de production, avec opposition
locale et respect de DNT/GPC. Les politiques EN/FR indiquent `hello@beabot.fr`. Interface claire
et sombre validée dans Safari ; génération statique réussie, 81 tests statiques
et 12 tests Playwright ciblés réussis. Budget initial local : plafond de 11 requêtes,
zéro tiers, plafonds de 240 Kio transférés et 8 Kio de JavaScript.

Le fonctionnement effectif et le coût réseau en production restent à qualifier.
L’exemption de consentement CNIL n’est pas formellement démontrée ; les
vérifications de confidentialité restent ouvertes avant publication.

### P6.5.5e — Sécurité et maintenance CI, clôturée le 22 décembre 2026

Travail local sur la base de `3d858cd`. **Acceptation conditionnelle du risque approuvée par le mainteneur.**
Les deux audits npm avant et après donnent les mêmes dix alertes, neuf
modérées et une élevée. Aucun correctif compatible pour les deux chaînes.
Manifeste et verrou inchangés. [Avis, exposition et options](SECURITY.md#securite-p655e).

- Les deux jobs passent à checkout 7.0.1 et setup-node 7.2.0 sous Node 24,
  épinglés par SHA. `actionlint` 1.7.12 réussi. Qualification GitHub Actions
  réussie sur `2b5c082` (Website CI #8).
- `npm test` réussi avec l’installation existante, typage, 31 tests unitaires,
  génération et 81 tests statiques. [Sondage Chromium avec en-têtes
  proposés](SECURITY.md#entetes-p655e) réussi sur cinq pages.
  Aucun changement de configuration distante.
- Échec de Website CI #7 : 152 tests navigateur réussis sur 153.
- Débordement interne du raccourci sous Firefox/Linux.
- Correction CSS et augmentation du timeout CI.
- Qualification distante du nouveau SHA réussie : Website CI #8.

### P6.5.5d — Écoconception et performances, validée le 22 décembre 2026

[Recette locale et mesures](PERFORMANCE.md) sur le build de `e44b66e`.
Sur les deux accueils, au plus 144 791 octets de réponses HTTP à froid,
10 requêtes (plafond alors atteint sur ordinateur), 346 éléments et aucun GIF
avant action. Le LCP médian à froid est de 72 ms sur ordinateur et 660 ms
sur mobile émulé. Deux pics de 224 ms sur six lectures du premier GIF en
mobile FR restent à surveiller. Aucune correction du site justifiée par ces mesures.
Bilan local accepté par le mainteneur. Rejouer sur l’URL déployée en
P6.5.6. Aucune donnée terrain disponible.

### P6.5.5c — Accessibilité, clôturée le 22 décembre 2026

Travaux sur la base de `482b679`, clôturés au commit `e44b66e`.

- Survol du bouton secondaire en clair de 4,20 à 4,62 pour 1. Texte alternatif
  sur fond de terminal de 1,07 à 15,16 pour 1 en clair. Rapports sRGB calculés
  sur les styles Chromium, hors pixels des captures. Les actions cyan, menthe
  et fuchsia donnent respectivement 5,16 / 5,34 / 6,32 en clair et
  12,35 / 11,74 / 7,27 en sombre.
- Ctrl+B se replie à 320 px avec la racine à 200 % (largeur du document
  passée de 363 à 320 px). La décoration ASCII ne reçoit plus le focus.
  [Déroulés et erreurs GIF](ARCHITECTURE.md#accessibilite-demos).
- Avant la visionneuse, Node 24.24.0, npm 11.21.3. Typage, 31 tests unitaires, génération et
  81 tests statiques réussis. 93 E2E ciblés (home, responsive, resources,
  navigation et progressive-enhancement) réussis. Budgets contrôlés par les
  tests existants, sans hydratation ni GIF initial.
- Chromium 161.0.8219.4, Firefox 162.0.1 et WebKit 27.2 via Playwright.
  84 scénarios axe réussis à 390 et 1280 px dans les deux thèmes, dont
  404 bilingue, raccourci EN et progression FR en lecture. Zéro violation
  détectée. Les 72 résultats incomplets concernent uniquement le contraste
  du dégradé ASCII décoratif, masqué aux aides techniques et sans information
  exclusive. Aucune exclusion de règle.
- Chromium sur les cinq pages statiques, un h1 et un main par page,
  titres sans saut de niveau. Parcours Tab à 320 × 200 avec couleurs forcées
  émulées, contour et intersection du focus avec la fenêtre contrôlés.
  FAQ et déroulés actionnés au clavier sur les deux accueils. Zoom natif
  à 400 % (1280 → 320 px CSS, détails ouverts), racine à 200 % et espacement
  personnalisé testés séparément sans débordement horizontal global.

<a id="recette-p655c"></a>

##### Recette et finalisation du 22 décembre 2026

Benoît confirme dans Safari au clavier le lien d’évitement, l’en-tête,
le thème, la lecture et la fermeture des GIF avec retour du focus, la FAQ,
les déroulés et l’installation. Version non précisée. Sur décision du
propriétaire, VoiceOver et NVDA ne sont pas testés manuellement à ce stade.
Aucune conformité WCAG complète revendiquée.

Après cette recette, retrait du lien Programme / Curriculum, maintien du QCM
et de la cible #curriculum, ajout de la [visionneuse](ARCHITECTURE.md#visionneuse).
Typage, génération, 31 tests unitaires et 81 statiques réussis. 60 E2E réussis
(home, navigation, resources) sur les trois moteurs avec le serveur local
4173 vérifié et réutilisé. Axe ciblé sur le dialogue QCM ouvert dans Chromium
(EN clair et FR sombre), aucune violation ni résultat incomplet.
À 1280 × 720 dans Chromium, 9 requêtes par accueil. Estimation locale des
corps de réponse avec textes gzip et images brutes, hors en-têtes,
135 619 octets EN et 136 038 FR dont 2 130 de JS. Benoît a ensuite confirmé la recette
Safari de la visionneuse des captures.

Le dialogue accepte désormais les trois GIF après lancement intégré.
L’agrandissement conserve la même image et la fermeture arrête la lecture
avec retour au lien de lecture. Benoît confirme la recette manuelle dans
Safari des captures et des trois GIF en modale. Version non précisée.
Typage et génération réussis, 19 tests unitaires
et 44 statiques ciblés réussis, 39 E2E (home et resources) réussis sur
Chromium, Firefox et WebKit. En EN/FR, aucune requête GIF initiale,
une par lecture et aucune requête supplémentaire à l’agrandissement.

### P6.5.5b — Clôturée le 22 décembre 2026

Sept WebP et trois [GIF Signature](ARCHITECTURE.md#production-des-gif-signature--22-décembre-2026)
sans barre intégrée dans le cadre validé. Déroulés EN/FR corrigés.
La progression affiche 8 acquis sur le poster et 3 dans le GIF. L’alternative
commune décrit les indicateurs, le déroulé détaille les résultats filmés.

Validation finale ciblée sur la branche de travail. `npm test` réussi
(typage, 31 tests unitaires, génération, 81 tests statiques), 21 tests E2E
sur Chromium, Firefox et WebKit (home et resources). Contrôle des trois
animations dans Chromium à 320 et 1440 px, clair et sombre. Aucun GIF initial.
Une requête par lecture, respectivement 2 066 993, 846 759 et 1 891 807 octets
selon Resource Timing en local à froid. Qualification exhaustive en P6.5.5h.

##### Étape intermédiaire — captures et cadre (d398166)

Typage et génération statique réussis. 9 tests unitaires des démonstrations,
81 tests statiques et 20 tests Chromium ciblés réussis. Contrôle visuel du
hero, de la première affiche et du GIF à 320 et 1440 px, clair et sombre.
À froid en local avec gzip, Resource Timing indique 9 requêtes et
137 722 octets en anglais clair, 138 131 en français sombre aux deux largeurs.
Mesure indicative hors production. Qualification exhaustive à venir.

### Dépôts et références

- Logiciel Go : `benabot/clisati`.
- Site officiel : `benabot/clisati-website`, dépôt public sous licence MIT.
- Répertoire local du site : `~/Sites/clisati-website`.
- Séparation documentaire intégrée au dépôt logiciel au SHA
  `254645e4ee5a52ce0cee24721523267d3570a13b`.
- Branche de production : `main`.
- Branche de développement : `dev`.
- Branche de travail : `feat/p655-website-qualification`.
- Fusion fast-forward uniquement, après qualification CI.
- Aucun déploiement ni changement DNS effectué.

### Environnement technique

| Composant            | Version |
| -------------------- | ------- |
| Node.js              | 24.24.0 |
| npm                  | 11.21.3 |
| Nuxt                 | 4.7.1   |
| Vue                  | 3.5.48  |
| Nitro                | 2.14.0  |
| Vite                 | 8.4.4   |
| TypeScript           | 6.0.3   |
| vue-tsc              | 3.4.3   |
| Playwright           | 1.66.1  |
| @axe-core/playwright | 4.14.1  |

Les versions transitives sont déterminées par le lockfile.

Node est isolé au projet par `.node-version`. La version fnm par défaut
du mainteneur reste 22.21.1. Aucune modification globale de npm n'est requise.

### P6.5.3 — Fondations techniques

##### Initialisation et architecture

- Nuxt 4 avec SSR et génération statique.
- TypeScript strict.
- Base URL `/`.
- Devtools et télémétrie Nuxt désactivés.
- Génération dans `.output/public`.
- Aperçu statique local avec Python sur `127.0.0.1:4173`.
- Aucun serveur Node.js requis pour servir le site publié.
- CI indépendante du dépôt logiciel.

##### JavaScript et amélioration progressive

- Hydratation cliente désactivée avec `noScripts`.
- Navigation spéculative désactivée.
- Aucun runtime Nuxt chargé par les pages de fondation.
- Navigation et contenu fonctionnels sans JavaScript.
- Deux scripts natifs dédiés à la gestion des thèmes.
- Aucun téléchargement initial de GIF ou de police.
- Aucune requête tierce initiale détectée.

##### Architecture CSS

Cascade organisée en six couches :

1. reset ;
2. tokens ;
3. base ;
4. compositions ;
5. components ;
6. utilities.

Les tokens reprennent la charte graphique approuvée.

- Polices système sans-serif et monospace.
- Propriétés logiques et dimensions fluides.
- Primitives de mise en page responsive.
- États de focus visibles.
- Contrôles natifs et cibles interactives adaptées.

##### Thèmes

- Système par défaut.
- Choix explicite clair ou sombre.
- Persistance locale du choix explicite uniquement.
- Suppression de la préférence au retour au mode système.
- Synchronisation entre onglets.
- Repli fonctionnel si le stockage local est indisponible.
- Thème système fonctionnel sans JavaScript.

##### Internationalisation et SEO

Quatre routes statiques :

| Page               | Route                  |
| ------------------ | ---------------------- |
| Accueil EN         | `/`                    |
| Accueil FR         | `/fr/`                 |
| Confidentialité EN | `/privacy/`            |
| Confidentialité FR | `/fr/confidentialite/` |

- Catalogues TypeScript EN/FR avec contrôle de parité.
- Navigation linguistique native.
- Gabarit commun.
- Attribut `lang` localisé.
- Titres et descriptions propres aux pages.
- Canonical et hreflang réciproques, avec x-default anglais.
- Métadonnées Open Graph de fondation.
- Favicon officiel.

Les contenus de fondation étaient provisoires ; les contenus et métadonnées
intégrés en P6.5.4 sont décrits ci-dessous.

##### Composants et ressources

Composants partagés :

- AppLogo
- SiteHeader
- SiteFooter
- LanguageSelector
- ThemeSelector
- AppButton
- AppBadge
- CommandBlock

Ressources officielles importées depuis le dépôt logiciel :

- variantes du logo ;
- favicon ;
- visuel social ;
- sept captures d'écran ;
- trois démonstrations GIF.

Le registre TypeScript de distribution centralise la version
`v1.0.0-rc.2`, les commandes d'installation et les noms exacts
des ressources publiées sur GitHub.

Aucun appel à l'API GitHub depuis le navigateur.

### Qualification automatisée P6.5.3 (historique)

Résultats cumulés des suites locales au 19 décembre 2026 :

| Suite                    | Tests réussis |
| ------------------------ | ------------: |
| Distribution             |            12 |
| Internationalisation     |            10 |
| Structure HTML           |            26 |
| SEO                      |            34 |
| Ressources statiques     |            17 |
| Navigation               |            24 |
| Thèmes                   |            42 |
| Responsive               |            18 |
| Amélioration progressive |            21 |
| Réseau et écoconception  |            12 |
| Accessibilité axe-core   |            48 |
| **Total**                |       **264** |

TypeScript et génération statique validés.

Les tests navigateur couvrent Chromium, Firefox et WebKit.
Les tests responsive couvrent les largeurs 320, 390 et 1280 px.

Aucune violation axe-core détectée dans les scénarios exécutés.
Ce résultat ne constitue pas une certification WCAG 2.2 AA.

##### Commandes de qualification

```bash
npm test
npm run test:all
```

La première commande exécute le typage, les tests unitaires,
la génération et les tests statiques.

La seconde ajoute les tests fonctionnels Playwright et axe-core.

##### Intégration continue

Le workflow Website CI comprend deux jobs :

- TypeScript, unit and static checks ;
- Browser and accessibility tests.

Qualification GitHub Actions réussie sur le SHA `0dbc5ff` :

- Website CI #3 : branche de travail, succès en 3 min 01 s.
- Website CI #4 : dev, succès en 3 min 17 s.
- 264 tests automatisés validés localement et en CI.
- Fusion fast-forward effectuée.
- Branche de travail P6.5.3 supprimée.

### Réserves techniques issues des fondations (historique)

##### Sécurité

Audit npm du 19 décembre 2026 :

- 9 vulnérabilités modérées ;
- 1 vulnérabilité élevée ;
- aucune nouvelle vulnérabilité signalée après ajout des outils de test.

Les deux chaînes transitives concernent `minimatch@10.2.6`
et `tar@7.5.24`.

Aucun downgrade, override non qualifié ni correction forcée appliqués.
Audit actualisé en P6.5.5e. Risque résiduel accepté sous conditions.
Réexamen obligatoire avant publication.

Voir [SECURITY.md](SECURITY.md).

##### Avertissements de l'outillage

- Configuration npm utilisateur `python` hors périmètre.
- Avertissements concernant les scripts d'installation esbuild et fsevents.
- Dépréciation `css.devSourcemap` pendant la génération.
- Réinitialisations ponctuelles de connexions du serveur Python pendant
  les tests WebKit, sans échec des suites concernées.
- Dépréciation du runtime Node.js 20 des actions GitHub @v4.
  Actions remplacées en P6.5.5e et validées par Website CI #8.

##### Qualification identifiée à la clôture des fondations (historique)

- Fidélité graphique aux maquettes Penpot.
- Vérification manuelle WCAG 2.2 AA, lecteurs d'écran et zoom.
- Examen des éventuels résultats axe-core nécessitant une vérification humaine.
- Qualification du repli 404 et des états d'interaction définitifs.
- Mesures réelles de transfert compressé et Core Web Vitals.
- EcoIndex et audits du site complet.
- Vérification des en-têtes HTTP et de la CSP.
- Traçabilité complète des ressources et liens documentaires.

Les budgets statiques gzip et les requêtes observées localement
ne constituent pas des mesures de production Netlify.
Le suivi actuel figure dans la recette P6.5.4j ci-dessous et dans [TODO](../TODO.md).

### P6.5.4 — Intégration de la vitrine bilingue

Direction artistique : Terminal Premium enrichie de Creative Terminal.

Branche de travail historique : `feat/p654-website-integration`.

##### P6.5.4b — Structure commune et navigation

Implémentation et qualification locale terminées.

- Catalogues de traduction EN/FR étendus.
- Navigation principale bilingue.
- Sélecteur de langue simplifié.
- Header responsive avec CSS Grid.
- Footer bilingue avec version, licence et identité ASCII officielle.
- Gabarit commun indépendant des compositions de contenu.
- Adaptation des tests responsive.
- Aucune nouvelle dépendance.
- Aucun JavaScript client supplémentaire.

##### Qualification locale

- TypeScript : aucune erreur.
- Génération statique : réussie.
- Tests unitaires : 22/22.
- Tests statiques : 77/77.
- Tests fonctionnels Playwright : 117/117.
- Tests d'accessibilité axe-core : 48/48.
- Total : 264/264.
- `git diff --check` : aucune erreur.

Recette visuelle effectuée dans Safari :

- Header : 320, 390, 758, 1024 et 1440 px.
- Footer : 320, 390 et 1440 px.
- Versions anglaise et française.
- Thèmes clair et sombre.

##### Réserves non bloquantes de cette étape (historiques)

- Ordre des éléments du header différent de la maquette Penpot.
- Densité verticale du header et du footer mobiles à réévaluer.
- Destination `#install` à intégrer en P6.5.4f.
- Vérification des liens externes, notamment la licence MIT.
- Qualification manuelle à fort niveau de zoom.
- Fidélité graphique globale à qualifier après intégration.

##### P6.5.4c — Hero et appels à l'action

Statut : validé.

- Composant partagé `HomeHero.vue`.
- Contenus bilingues centralisés dans les dictionnaires.
- Version et commande Homebrew issues de `distribution.ts`.
- CTA d'installation et de démonstration.
- Présentation des garanties : open source, fonctionnement hors ligne
  et absence de télémétrie.
- Composition responsive et adaptation aux thèmes clair et sombre.
- Capture principale : `clisati-home.png`.
- Aucun ajout de dépendance ou de JavaScript client.

Qualification :

- 264 tests réussis avant le changement de capture principale.
- 111 tests ciblés réussis après ce changement.
- Recette visuelle desktop et mobile, en français et en anglais,
  dans les thèmes clair et sombre.

Réserves non bloquantes :

- Ancres `#demos` et `#install` en attente des sections correspondantes.
- Renouvellement des captures avec CleanShot X lors de la recette
  graphique globale, avec Atuin comme référence de présentation.
- Vérification finale des budgets cumulés de ressources.
- Comparaison finale avec les maquettes Penpot.
- Ajustement éventuel de la densité verticale sur mobile.

##### P6.5.4d — Démonstrations interactives

Qualification antérieure à la reprise, communiquée par le mainteneur le
20 décembre 2026 — **31 tests unitaires, 78 tests statiques et 12 tests
navigateur réussis**. Ces résultats portent sur le lot initial. Les 12 tests
navigateur de ressources ne qualifient pas les interactions de la page finale.

##### P6.5.4b à P6.5.4g — Reprise du 20 décembre 2026

À cette étape, l’accueil intégré en anglais et français attendait sa recette complète.
Les réserves des étapes b et c ci-dessus décrivent les versions antérieures.

- Comparaison directe avec les deux PNG de « 04 — Final mockups », identiques
  aux entrées du ZIP. En-tête dans l’ordre logo, navigation, langue et thème.
  Hero en deux colonnes, actions côte à côte sur ordinateur, légende et accès
  au PNG. La commande Homebrew rejoint les autres canaux d’installation.
- Trois démonstrations de même largeur avec durée, poids, descriptif, déroulé
  et lien direct sans script. Un seul GIF actif. En mouvement réduit, le
  script place le déroulé avant la lecture au chargement.
- Méthode, exemple Ctrl+B, trois familles, compatibilité, données locales,
  cinq canaux RC2, première séance, six questions, documentation, communauté,
  origine du nom et crédit. Les ancres courtes et celles du cahier des charges
  coexistent. Sources et médias détaillés dans [ARCHITECTURE](ARCHITECTURE.md).

**Validation locale.** Une exécution de `npm test` réussie sous Node 24.24.0
et npm 11.21.3, typage, 31 tests unitaires, génération, 78 tests statiques.
Comparaison visuelle dans Chromium du rendu complet EN sombre à 1 440 px
avec la référence et inspection du premier écran FR clair à 390 px.
Après ajustements CSS des actions, des titres, du menu mobile et de la FAQ,
nouvelle génération réussie et relecture visuelle des deux premiers écrans.
La suite npm n’a pas été répétée. Avertissements npm `python` et Nuxt
`css.devSourcemap` inchangés.

Deux parcours ciblés ajoutés dans `tests/e2e/home.spec.ts`, réussis chacun
sur Chromium, Firefox et WebKit (6 résultats, distincts des 12 historiques).
Le premier passage a révélé que le reset gardait visible l’affiche masquée.
Après correction CSS et régénération, le parcours FR sans JavaScript a validé
les ancres, le déroulé et les liens de téléchargement sur les trois moteurs.
L’assertion du parcours clavier a été adaptée à l’URL absolue du GIF injecté,
puis ce parcours seul a été rejoué avec succès sur les trois moteurs
(lecture exclusive, affiches, fermeture et restitution du focus).

**Écarts et limites.** Le menu principal reste dans le hero selon P6.5.4c,
la réponse `pwd` est expliquée dans sa légende et illustrée dans la démo.
La navigation conserve Documentation et GitHub, le thème utilise un sélecteur
natif. Les déroulés, précisions de compilation, origine du nom et liens du
pied de page allongent la page. Les polices système font varier les retours
à la ligne. Le renouvellement des médias reste différé.

Sur les deux aperçus locaux, 316 éléments DOM et quatre WebP totalisant
93 304 octets au lieu de 267 939 pour les quatre PNG. Trois scripts natifs,
aucun GIF, police externe, tiers ou runtime Vue observé au chargement.
Ces observations ne qualifient ni les transferts Netlify ni le coût énergétique.
Recette multi-navigateurs complète, clavier et lecteurs d’écran, zoom, audit
des liens et des commandes, SEO, confidentialité et 404 restent à terminer.

##### P6.5.4b à P6.5.4g — Finitions du 20 décembre 2026

Direction graphique et structure éditoriale approuvées par le mainteneur.
Finitions intégrées selon la [décision web](DECISIONS.md#finition-654).
Les filets de la méthode, de l’installation et des sections étaient présents
mais peu visibles. Leur contraste est renforcé. Les trois commandes ont
désormais un fond distinct du panneau. Espacement après la confidentialité
aligné sur celui des autres sections. Contenus enrichis et WebP conservés.

Validation locale après finitions — `npm test` réussi (typage, 31 tests
unitaires, génération et 78 tests statiques). Comparaison Chromium des pages
complètes EN sombre et FR claire à 1 440 px et du haut de page EN clair à
320 px et FR sombre à 390 px. Aucun débordement horizontal dans ces vues,
314 éléments DOM par accueil. Contraste calculé des commandes de première
séance en clair de 5,12:1. La qualification P6.5.5 reste à effectuer.

##### P6.5.4h–i — 20 décembre 2026

Le mainteneur a approuvé la recette visuelle et fonctionnelle de l’accueil
P6.5.4b à P6.5.4g. Seul le libellé auteur visible y change pour Beabot.
Politiques EN/FR intégrées, stockage du thème expliqué, GoatCounter inactif.
404 bilingue statique, métadonnées des quatre pages, Open Graph, cartes X,
visuel officiel 1280 × 640, robots et sitemap intégrés.

Validation locale — `npm test` réussi, typage, génération, 31 tests unitaires
et 81 statiques dont canonical, hreflang, partage social et repli 404.
Rendus Chromium vérifiés sans débordement horizontal pour la politique EN
sombre à 1 280 px, FR claire à 390 px et la 404 sombre sans JS à 320 px.
Aucun chargement du PNG social ni requête tierce observé sur ces vues.

Avant publication, confirmer l’éditeur et son contact, les prestataires,
les durées de conservation, les transferts et l’exercice des droits.
Tester le statut HTTP 404 sur URL inconnue et les aperçus sociaux hébergés.
La recette exhaustive P6.5.5 reste ouverte.

<a id="recette-p654j"></a>

##### P6.5.4j — Recette globale d’intégration du 20 décembre 2026

Base web `ad1ce78`, branche `feat/p654-website-integration` avec les
corrections de recette locales. L’approbation visuelle de l’accueil par le
mainteneur demeure la référence. Les validations de b à i et de P6.5.3
ci-dessus restent historiques.

**Contrôles de l’intégration**

- Les quatre routes, le repli bilingue 404 et toutes les sections prévues
  sont présents. Les éditions EN/FR couvrent les mêmes parcours, les cinq
  canaux d’installation, six FAQ et trois démos. Les 56 occurrences de
  liens internes et les ancres, y compris les alias `#demo`/`#demos` et
  `#installation`/`#install`, ont été contrôlés dans le HTML généré.
- Le changement de langue conserve désormais l’ancre partagée avec script.
  Sans script, le lien ouvre la page de même nature dans l’autre langue.
- Les dimensions et tailles des trois enregistrements correspondent au
  registre et les durées annoncées concordent avec la fiche média.
  Lecture volontaire et exclusive, retour
  au poster et au focus, ordre du déroulé en mouvement réduit et repli
  sans script vérifiés. Une erreur de chargement affiche désormais un
  message localisé et ouvre le déroulé textuel, avec possibilité de réessayer.
- Le registre RC2 concorde avec le README EN/FR, `go.mod` au tag
  `6139de00920f6e5a03ba39ddb8b5d50b281993c3`, la documentation
  épinglée à `254645e4ee5a52ce0cee24721523267d3570a13b` et la release
  publique GitHub. Les sept fichiers (quatre archives, deux .deb et
  `checksums.txt`) sont disponibles, le manifeste liste les six binaires.
  Le Cask candidat public vise cette version et les quatre archives.
  Les commandes, le prérequis Go 1.26.0 et le statut RC concordent.
  Les précisions d’utilisation des archives et les prérequis de terminal
  et de stockage ont été complétés en EN/FR. Les preuves d’installation
  du 15 décembre restent celles du dépôt Go.
- Les 23 URL externes distinctes ont répondu HTTP 200 après redirection
  (HEAD, notamment les téléchargements et beabot.fr). Les deux pages Wiki
  ont été confirmées par leur titre HTML, les ancres documentaires par les
  sources épinglées. Discussions est désactivé sur le dépôt public.
  La signature visible est Beabot sur les quatre pages.
- Les politiques EN/FR réutilisent le gabarit commun. Inspection Chromium
  de la politique EN claire à 1 280 px, FR sombre à 390 px et de la 404
  sombre à 1 280 px, claire à 320 px, sans débordement horizontal constaté.
  La 404 applique également `color-scheme` en accord avec le thème.
  Ses deux liens et le repli système sans JavaScript sont fonctionnels.
- Titres, descriptions, canonical, hreflang, Open Graph, cartes X,
  favicon, sitemap des deux accueils, robots.txt et noindex de la 404
  contrôlés. Les scripts exécutés sont locaux et natifs.
  Aucun runtime Vue/Nuxt, GIF, téléchargement de police ou appel tiers
  au chargement initial. GoatCounter reste désactivé.

**Qualification locale actuelle**

Une exécution de `npm run test:all` sous Node 24.24.0 et npm 11.21.3,
réussie au premier passage. TypeScript et génération statique réussis.

| Suite | Tests réussis |
| --- | ---: |
| Unitaires | 31 |
| Statiques | 81 |
| Fonctionnels Playwright (Chromium, Firefox, WebKit) | 132 |
| Accessibilité axe-core (trois moteurs) | 48 |
| **Total** | **292** |

Neuf résultats supplémentaires couvrent trois régressions sur les trois
moteurs (ancre, erreur de démo/reprise et thème 404). Le contrôle clavier
de la FAQ sans JavaScript a également été rejoué dans Chromium.
Aucune violation axe-core détectée dans les scénarios au repos.
`git diff --check` réussi. Avertissements npm `python`, Nuxt
`css.devSourcemap` et variables de couleur de l’outillage sans échec.
La qualification CI et l’intégration ultérieures sont consignées ci-dessous.

**Sondage réseau local**

Chromium Playwright 161.0.8219.4, serveur Python sans compression,
contexte neuf puis rechargement dans le même contexte, relevé 2 s après
`load` et avant interaction. Un passage par page à 1 280 × 800, DPR 1,
et les deux accueils à 390 × 844, DPR 2, sans limitation réseau/CPU.
Taille observée via Resource Timing, favicon hors relevé (6 404 octets
de corps, une requête supplémentaire visible dans les journaux du serveur).

| Page | Octets à froid avant → après | Octets à chaud après | Requêtes à froid hors favicon | DOM après |
| --- | ---: | ---: | ---: | ---: |
| Accueil EN | 138 310 → 139 726 | 300 | 9 | 327 |
| Accueil FR | 139 472 → 140 999 | 300 | 9 | 327 |
| Confidentialité EN | 25 782 → 26 393 | 300 | 4 | 110 |
| Confidentialité FR | 26 297 → 26 908 | 300 | 4 | 110 |
| 404 | 2 850 → 2 919 | 300 | 3 | 21 |

À froid, les deux profils d’accueil ont chargé les quatre WebP (93 304
octets), 15 939 octets de CSS et 4 454 octets de JS natif (corps bruts
après correction). La variation du total correspond aux corrections
éditoriales et aux contrôles. Les requêtes initiales, les GIF et les tiers
restent au niveau observé avant correction. Les plafonds locaux sont
respectés dans ces scénarios. Ces mesures ponctuelles ne constituent pas
la campagne de transferts compressés ni une mesure d’empreinte carbone.

**Verdict et réserves**

Recette d’intégration réussie. Aucune anomalie bloquante connue pour
ouvrir P6.5.5 ; voir la clôture ci-dessous.

- Le menu de Clisati reste la capture d’ouverture selon l’accueil
  approuvé. La correction de `pwd` est expliquée dans la légende et
  illustrée dans la première démo. Les écarts visuels déjà approuvés
  restent documentés dans les étapes précédentes. Renouvellement
  éventuel des captures et GIF différé.
- P6.5.5 conserve la qualification manuelle WCAG, les états démo ouverte,
  les résultats axe incomplets, les lecteurs d’écran, Safari réel,
  zoom 400 %, texte 200 %, couleurs forcées, la provenance complète,
  les mesures comparatives compressées, Core Web Vitals, Lighthouse,
  EcoIndex, l’audit npm, l’inventaire publiable et les en-têtes de sécurité.
- Avant publication, confirmer les informations juridiques des politiques
  et les prestataires sans inventer de données. Le statut HTTP 404 sur
  URL inconnue, la compression, les en-têtes et les aperçus sociaux sur
  l’hébergeur restent à qualifier. GoatCounter reste inactif.

##### Clôture P6.5.4 — confirmée par le mainteneur

- Commit qualifié : `6bf5e3d` ; 292/292 tests locaux réussis.
- Website CI #5 : branche de travail, succès en 3 min 19 s.
- Website CI #6 : `dev`, succès en 3 min 36 s.
- Intégration fast-forward réussie. `dev` et la nouvelle branche
  `feat/p655-website-qualification` pointent localement sur ce commit.
- L’ancienne branche `feat/p654-website-integration` est absente des
  branches locales ; sa suppression distante n’a pas été vérifiée.

### Publication et confidentialité

- GoatCounter intégré pour le domaine de production ; fonctionnement réel et
  conditions de confidentialité à vérifier avant publication.
- Aucun compte, backend, profilage ou télémétrie logicielle.
- Aucun déploiement Netlify effectué.
- Aucun changement DNS effectué.
- Domaine cible : `clisati.beabot.fr`.
- Publication soumise à autorisation explicite.
- Migration mail indépendante du projet website.

Publication bloquée jusqu’à la disponibilité effective de la stable,
la vérification de sa distribution et la requalification du site synchronisé.
Le dépôt logiciel pilote la release et le lancement communautaire.
Sa feuille de route sera alignée lors de sa prochaine intervention documentaire.

[Backlog](../TODO.md) · [Cahier des charges](SPEC_WEBSITE.md) ·
[Décisions](DECISIONS.md) · [Sécurité](SECURITY.md)

### Arbitrage de sécurité du 22 décembre 2026

- P6.5.5e : clôturée avec acceptation conditionnelle du risque.
- Website CI #8 : réussie sur 2b5c082.
- Maintenance GitHub Actions : validée.
- Dépendances et lockfile : inchangés.
- Publication : non encore autorisée.
- Prochaine étape : P6.6a — décliner les sept captures et trois GIF Clisati Signature pour GitHub.
- Réexamen de sécurité avant publication et au plus tard
  le 22 janvier 2027.

Voir [docs/SECURITY.md](SECURITY.md).

Le quota Codex est réservé prioritairement à la qualification
du logiciel Go et à la release stable v1.0.0 depuis main.

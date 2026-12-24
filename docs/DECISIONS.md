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
consignés dans [PROJECT_STATE](../PROJECT_STATE.md#recette-p654j).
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

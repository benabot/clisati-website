# Décisions — Site officiel Clisati

## Références produit approuvées

Le dépôt logiciel reste maître des décisions communes. Les références
suivantes sont épinglées au SHA documentaire `254645e4ee5a52ce0cee24721523267d3570a13b` :

- [Direction artistique P6.5.2](https://github.com/benabot/clisati/blob/254645e4ee5a52ce0cee24721523267d3570a13b/docs/DECISIONS.md#decision-p652-direction-artistique).
- [Séparation des dépôts et Netlify](https://github.com/benabot/clisati/blob/254645e4ee5a52ce0cee24721523267d3570a13b/docs/DECISIONS.md#decision-p65-site-depot-independant).
- [Article technique P7](https://github.com/benabot/clisati/blob/254645e4ee5a52ce0cee24721523267d3570a13b/docs/DECISIONS.md#decision-p7-article-technique).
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
- Qualifier les vulnérabilités des dépendances de build et leur remédiation.
- Décider de l'activation éventuelle de GoatCounter après les vérifications
  applicables et acceptation des budgets de transfert, sans modifier la CLI.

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

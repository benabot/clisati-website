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
La politique de CI web reste à établir indépendamment de celle de Go.

## Arbitrages à venir (non actés)

- Valider ou écarter `noScripts` sur la sortie Nuxt réelle ; comparer les coûts.
- Fixer les scripts de recette et la configuration CI/Netlify minimale.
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

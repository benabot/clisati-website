---
name: clisati-website-spec
description: Appliquer le cahier des charges du site officiel Clisati lors des travaux Nuxt, Vue, CSS natif, intégration EN/FR, éco-conception, accessibilité, recette et déploiement Netlify.
---

# Clisati Website

## Avant de travailler

Depuis la racine du dépôt web, lire `AGENTS.md`, `PROJECT_STATE.md`, `TODO.md`,
`docs/SPEC_WEBSITE.md`, `docs/BRAND.md`, `docs/ARCHITECTURE.md`,
`docs/DECISIONS.md` et `docs/SECURITY.md`. Vérifier le périmètre, la branche et
l'état du code. Pour des références au logiciel, suivre les liens épinglés ;
ne pas modifier le dépôt Go.

## Contraintes

- Respecter les maquettes P6.5.2, les contenus bilingues et les ancres établies.
- Nuxt statique, CSS natif, TypeScript strict, polices système ; pas de module
  supplémentaire sans besoin démontré. Vérifier la sortie réellement générée.
- Respecter les budgets détaillés dans SPEC_WEBSITE, dont 240 Kio de transfert
  initial, 8 Kio de JS, zéro police et zéro requête tierce ou GIF avant action.
- Les GIF sont volontaires ; liens et contenu essentiels disponibles sans JS.
- Thème système par défaut, choix explicite facultativement mémorisé.
- Ressources versionnées avec provenance ; aucune dépendance au dépôt Go au build.
- Pas de débat de conception rouvert sans motif, pas de télémétrie logicielle,
  pas d'analytics web actifs avant autorisation. Ne toucher ni DNS ni production.

## Valider et rendre compte

Choisir seulement les skills et outils utiles (modern-css, éco-conception,
accessibilité, documentation Nuxt selon le besoin). Utiliser les versions
verrouillées, tester précisément le lot, signaler les limites. Mettre à jour
état, backlog et décisions pertinentes. Proposer le commit, ne pas indexer,
commiter ou pousser. Pas de PR imposée ; intégration fast-forward par le mainteneur.

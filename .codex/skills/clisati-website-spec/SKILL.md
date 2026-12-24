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
- Respecter les budgets détaillés dans SPEC_WEBSITE : 240 Kio de transfert
  initial, 8 Kio de JS, zéro police, au plus 11 requêtes initiales et zéro tiers
  en local, aucun GIF avant action. L’exception GoatCounter en production reste
  à qualifier sans augmenter les plafonds de transfert.
- Les GIF sont volontaires ; liens et contenu essentiels disponibles sans JS.
- Thème système par défaut, choix explicite facultativement mémorisé.
- Ressources versionnées avec provenance ; aucune dépendance au dépôt Go au build.
- GoatCounter Cloud mesure les pages et 14 événements de parcours du site ;
  voir l’inventaire et ses limites dans SPEC_WEBSITE. Chargement distant
  limité à l’origine de production, opposition locale et respect de DNT/GPC.
  Son fonctionnement réel et son coût en production restent à qualifier ;
  l’exemption de consentement CNIL n’est pas établie. Vérifier les conditions
  de confidentialité avant publication ; voir SECURITY.
- P6.5.5h est qualifiée localement, en attente du commit, de la CI et de
  l’intégration dans `dev` ; voir PROJECT_STATE.
- Pas de débat de conception rouvert sans motif, pas de télémétrie logicielle.
  Ne toucher ni DNS ni production sans autorisation.

## Valider et rendre compte

Choisir seulement les skills et outils utiles (modern-css, éco-conception,
accessibilité, documentation Nuxt selon le besoin). Utiliser les versions
verrouillées, tester précisément le lot, signaler les limites. Mettre à jour
état, backlog et décisions pertinentes. Proposer le commit, ne pas indexer,
commiter ou pousser. Pas de PR imposée ; intégration fast-forward par le mainteneur.

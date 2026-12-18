# Clisati Website — État du projet

Dernière mise à jour : 18 décembre 2026.

## Point de départ vérifié par le mainteneur

- P6.5.1 et P6.5.2 approuvées dans le dépôt logiciel (`f310206`). Séparation
  documentaire intégrée au SHA `254645e4ee5a52ce0cee24721523267d3570a13b`.
- Nouveau dépôt public MIT `benabot/clisati-website`, `main` et `dev` à
  `5280e0a` (`chore: initialize Clisati website with Nuxt 4`).
- Branche documentaire `docs/p653-website-foundations` créée ; ce lot prépare
  les références et consignes de travail, pas l'intégration graphique.
- Node 24.24.0, npm 11.21.3, `.node-version` locale et moteur `^24.15.0`.
  Le défaut fnm reste 22.21.1. Le package privé npm a sa propre version 0.1.0.
- Nuxt 4.7.1, Vue 3.5.48, Nitro 2.14.0, Vite 8.4.4 observés pendant la génération.
  Vue Router déclaré `^5.5.3`. Lockfile présent.
- Configuration : SSR, TypeScript strict, base `/`, devtools et télémétrie Nuxt
  désactivés dans la configuration. Starter minimal ; aucun module ajouté.
- `npm ci` terminé ; `npm run generate` réussi sous Node 24 (2,04 s, quatre
  sorties prérendues dont `/`, `/200.html`, `/404.html`). Aperçu statique local
  validé par le mainteneur avec `npm run preview` (serveur Python sur 127.0.0.1:4173).
  Le précédent `nuxt preview` cherchait un serveur absent après génération.
- Bundle client annoncé : 206,40 kB (76,38 kB gzip). Ce chiffre n'est pas une
  mesure réseau du site final et ne démontre pas le respect des budgets.

## Réserves techniques connues

- Audit npm signalé : 10 vulnérabilités agrégées (9 modérées, 1 élevée).
  Chaînes identifiées : `readdir-glob@3.0.0` → `minimatch@10.2.6` via
  `archiver@8.0.0` ; `@mapbox/node-pre-gyp@2.0.3` → `tar@7.5.24` via
  `@vercel/nft`. La simulation `npm audit fix --dry-run --ignore-scripts`
  propose notamment un changement de version Nuxt par `--force`.
  Aucun downgrade, override ni correction forcée appliqués. Requalifier les
  dépendances et la chaîne de build avant publication (voir SECURITY).
- Avertissement de configuration npm utilisateur `python` hors périmètre ;
  avertissements d'install scripts (esbuild, fsevents optionnel selon installation)
  et de dépréciation `css.devSourcemap` à examiner si pertinents. Aucune
  approbation automatique des scripts ni modification globale.
- Le typage autonome, les quatre routes cibles, les catalogues, le design
  system, les tests et la stratégie `noScripts` restent à réaliser.

## À venir

P6.5.3 technique → P6.5.4 contenus EN/FR → P6.5.5 recette → P6.5.6 Netlify.
Aucun déploiement, DNS, mesure d'audience ou conformité finale attestés.
P6.6 (release stable Go) et P7 (article technique original sur beabot.fr)
restent pilotés dans le dépôt logiciel.

[Backlog](TODO.md) · [Cahier des charges](docs/SPEC_WEBSITE.md) ·
[Décisions](docs/DECISIONS.md)

# AGENTS.md — Clisati Website

## Périmètre et références

Site officiel indépendant, `benabot/clisati-website` (licence MIT), dans
`~/Sites/clisati-website`. Nuxt 4, Vue 3, TypeScript strict, CSS natif,
génération statique, anglais par défaut, français sous `/fr/`. Domaine cible
`https://clisati.beabot.fr/`, hébergement Netlify distinct du portfolio.
Le logiciel Go reste dans `~/Sites/cli-drill` (`benabot/clisati`). Ne pas le modifier
ni importer sa CI, ses données utilisateur ou ses dépendances.

Avant toute modification, lire [PROJECT_STATE.md](PROJECT_STATE.md),
[TODO.md](TODO.md), [cahier des charges](docs/SPEC_WEBSITE.md),
[marque](docs/BRAND.md), [architecture](docs/ARCHITECTURE.md),
[décisions](docs/DECISIONS.md), [sécurité](docs/SECURITY.md),
[skill projet](.codex/skills/clisati-website-spec/SKILL.md) et les instructions
plus proches. Examiner les fichiers existants avant de proposer un changement.
Les maquettes P6.5.2 approuvées sont la référence visuelle ; ne pas relancer
la conception ni modifier les décisions validées sans accord.

## Développement

- Respecter `.node-version`, `packageManager` et le lockfile ; travailler dans
  ce répertoire uniquement. Ne pas changer le Node par défaut de fnm, les
  fichiers parents, les dotfiles, ni les réglages npm globaux.
- Préférer HTML sémantique, CSS natif, propriétés logiques, composants simples,
  catalogues EN/FR typés, polices système et interactions progressives.
- Vérifier le HTML réellement généré ; conserver `noScripts`, retenu en P6.5.3.
  Conserver les liens et contenus essentiels sans JavaScript.
- Respecter les budgets et critères du cahier des charges. Aucun GIF avant
  activation, aucun runtime ou module ajouté par anticipation.
- Copier seulement les médias autorisés, documenter provenance et SHA, ne pas
  dépendre du dépôt Go pendant le build ni pendant la lecture du site.
- Consulter les docs officielles correspondant aux versions installées lorsque
  nécessaire. Utiliser les skills modern-css et écoconception si disponibles et
  pertinents ; limiter MCP, audits redondants et appels coûteux. Ne pas lancer
  d'agents parallèles sans demande explicite.

## Git et sécurité

- `main` : production ; `dev` : intégration. Branche temporaire atomique depuis
  `dev` à jour. Pas de PR obligatoire, intégration par `git merge --ff-only`.
- Le mainteneur seul indexe, commit, push, intègre, supprime les branches et
  autorise les publications. Ne pas modifier les protections, forcer un push,
  réécrire l'historique, stasher ou effacer des changements existants.
- Qualifier le SHA exact avant intégration ; CI web indépendante déjà en place.
- Ne pas lire de secrets, ni modifier les DNS ou déployer sans autorisation.
- GoatCounter Cloud mesure les pages et 14 événements de parcours du site :
  inventaire et limites dans [SPEC_WEBSITE](docs/SPEC_WEBSITE.md#mesure-daudience-et-budgets). Chargement
  distant limité à l’origine de production, opposition locale et respect de
  DNT/GPC. Aucune télémétrie du logiciel. Son fonctionnement réel et son coût
  en production restent à qualifier ; l’exemption de consentement CNIL n’est pas
  établie. Vérifier les conditions de confidentialité avant publication. Voir
  [SECURITY](docs/SECURITY.md).
- P6.5.5h est qualifiée localement ; commit, CI et intégration dans `dev`
  restent en attente. Voir [PROJECT_STATE](PROJECT_STATE.md).

## Fin de tâche

Exécuter les contrôles pertinents du lot (build statique, typage et tests
lorsqu'ils existent, puis `git diff --check`). Distinguer preuves, hypothèses,
limites et tâches restantes. Mettre à jour PROJECT_STATE, TODO et les décisions
si nécessaire. Proposer un message de commit et un verdict. Laisser le travail
non indexé, non commité. Ne pas inventer une validation non effectuée.

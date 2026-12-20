# Sécurité et confidentialité — Site officiel Clisati

## Frontière

Le site est statique et ne traite aucune progression d'entraînement. Le logiciel
Go est local et reste exempt de télémétrie. Aucun compte, backend, formulaire
marketing, identifiant persistant d'audience ou profilage ne doit être ajouté.
Les liens d'installation pointent vers des sources vérifiées et leurs sommes
de contrôle ; ne pas exécuter des commandes venant des contenus externes.

## Chaîne de build

- Utiliser Node et npm du projet, le lockfile et `npm ci`. Vérifier les nouvelles
  dépendances et scripts d'installation avant approbation ; privilégier peu
  de dépendances et des permissions CI minimales.
- Examiner les deux chaînes vulnérables et les avis npm consignés dans
  [PROJECT_STATE](../PROJECT_STATE.md). Distinguer présence dans l'outillage,
  présence dans l'artefact publié et exposition effective du build ; le caractère
  statique ne suffit pas à écarter les risques de supply chain.
- Ne pas lancer `npm audit fix --force`, imposer un override majeur, désactiver
  un contrôle ou accepter un risque résiduel sans arbitrage explicite.
- Aucun secret dans le code, la documentation publique, les artefacts ou les logs.
  Ne pas lire les configurations privées du mainteneur. Vérifier les fichiers
  publiés, les en-têtes HTTP et la politique CSP effective avant déploiement.

## Données et déploiement

- Thème : suivre le système par défaut ; mémoriser uniquement un choix explicite,
  avec repli si le stockage est bloqué et suppression au retour à Système.
- GoatCounter reste désactivé. Examiner les données envoyées, la configuration,
  le fournisseur, les paramètres DNT/GPC, l'opposition si applicable, les durées
  et transferts, et les exigences CNIL/RGPD avant toute activation. Pas de donnée
  personnelle dans les URL ou événements ; respecter les protections navigateur.
  Ne pas présumer d'une exemption de consentement. Pas de pixel de repli implicite.
- Les budgets restent ceux du [cahier des charges](SPEC_WEBSITE.md). Toute exception
  à zéro requête tierce initiale exige approbation et mesures comparatives.
- Confirmer l'identité de l'éditeur, le canal de contact et les traitements réels
  avant de publier les politiques EN/FR. Ce document technique ne constitue pas
  la politique de confidentialité publique.
- Aucun changement des NS, de la zone DNS du portfolio, des MX, SPF, DKIM ou DMARC.
  L'ajout du sous-domaine doit rester une opération additive, séparée de la
  migration mail iCloud+. Projet Netlify distinct ; HTTPS vérifié avant annonce.

Le [signalement de sécurité logiciel](https://github.com/benabot/clisati/blob/254645e4ee5a52ce0cee24721523267d3570a13b/SECURITY.md) reste distinct ; le canal de signalement web doit être confirmé par le mainteneur.

## Risques résiduels — Audit du 19 décembre 2026

Audit effectué sur le projet avec Node.js 24.24.0 et npm 11.21.3.

`npm audit` et `npm audit --omit=dev` signalent tous deux
**10 vulnérabilités : 9 modérées et 1 élevée**.

Deux chaînes transitives sont concernées :

1. `nuxt@4.7.1` → `@nuxt/nitro-server@4.7.1` →
   `nitropack@2.14.0` → `archiver@8.0.0` →
   `readdir-glob@3.0.0` → `minimatch@10.2.6`
   (avis `GHSA-g3hv-75wg-m249` et `GHSA-c859-jr93-m5j4`).
2. `nuxt@4.7.1` → `@nuxt/nitro-server@4.7.1` →
   `nitropack@2.14.0` → `@vercel/nft@1.11.23` →
   `@mapbox/node-pre-gyp@2.0.3` → `tar@7.5.24`
   (plusieurs avis de sécurité, dont des traversées de répertoires
   et des dénis de service).

Les dépendances concernées sont présentes dans la chaîne de génération.
Le site publié doit contenir uniquement les fichiers statiques de
`.output/public`, sans serveur Node.js. Aucune exposition directe de ces
bibliothèques dans le navigateur n'a été identifiée lors des tests
des fondations.

**Le risque de compromission de la chaîne de compilation demeure.**
Le résultat des tests automatisés ne le supprime pas.

Décision provisoire :

- Ne pas utiliser `npm audit fix --force`.
- Ne pas rétrograder Nuxt automatiquement.
- Ne pas ajouter d'`overrides` non qualifiés.
- Conserver les versions et le lockfile actuellement testés pour P6.5.3.
- Réexaminer les correctifs amont et refaire un audit avant le
  premier déploiement Netlify.
- Ne pas considérer cette documentation comme une acceptation définitive
  du risque pour la mise en production.

### Accessibilité

Au 19 décembre 2026, 48 scénarios axe-core ont réussi sans violation
sur les quatre pages de fondation, dans les deux thèmes, aux résolutions
390 px et 1280 px, avec Chromium, Firefox et WebKit.

Les résultats `incomplete` n'ont pas fait l'objet d'une collecte
systématique lorsqu'aucune violation n'était détectée. Leur absence
dans les artefacts Playwright ne démontre donc pas qu'ils étaient vides.

Les tests manuels WCAG 2.2 AA restent requis sur les pages finales.

P6.5.4j, 20 décembre 2026 — les 48 scénarios au repos sur les quatre
pages intégrées ont de nouveau réussi sans violation axe-core.
Les résultats nécessitant une vérification humaine et les états
interactifs restent à qualifier en P6.5.5. Les constats de sécurité npm
du 19 décembre restent historiques et doivent être réévalués avant
publication.

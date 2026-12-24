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
- GoatCounter Cloud (`clisati.goatcounter.com`) est intégré pour la mesure des
  pages et des événements de parcours du site, sans nouvelle dépendance. Le script
  natif charge le script distant uniquement sur l’origine
  `https://clisati.beabot.fr`, si le stockage local est lisible, sans opposition
  `analytics_optout=1` et sans signal DNT/GPC reconnu. Si le stockage est
  inaccessible, aucune collecte n’est lancée. Les politiques EN/FR permettent
  de désactiver ou réactiver la mesure ; un signal de confidentialité reste
  prioritaire. Aucun pixel de repli n’est prévu et aucune télémétrie du logiciel
  n’est ajoutée.
- Avant publication, vérifier les traitements réels, la configuration du service,
  les données et URL transmises, les durées, transferts et droits, ainsi que les
  exigences CNIL/RGPD et la nécessité éventuelle d’un consentement. L’exemption
  de consentement n’est pas établie. Le fonctionnement réel en production,
  la réception des événements, l’opposition et DNT/GPC restent à qualifier.
- Les budgets du [cahier des charges](SPEC_WEBSITE.md) prévoient zéro tiers en
  local et une exception GoatCounter en production à qualifier, avec mesure
  comparative et sans augmentation des plafonds de transfert.
- Confirmer l'identité de l'éditeur, le canal de contact et les traitements réels
  avant de publier les politiques EN/FR. Ce document technique ne constitue pas
  la politique de confidentialité publique.
- Aucun changement des NS, de la zone DNS du portfolio, des MX, SPF, DKIM ou DMARC.
  L'ajout du sous-domaine doit rester une opération additive, séparée de la
  migration mail iCloud+. Projet Netlify distinct ; HTTPS vérifié avant annonce.

Le [signalement de sécurité logiciel](https://github.com/benabot/clisati/blob/254645e4ee5a52ce0cee24721523267d3570a13b/SECURITY.md) reste distinct ; le canal de signalement web doit être confirmé par le mainteneur.

<a id="securite-p655e"></a>

## P6.5.5h — Actualisation du 24 décembre 2026

Selon l’audit validé par le mainteneur, 10 vulnérabilités demeurent : 9 modérées
et 1 élevée, avec les mêmes 24 avis qu’au 22 décembre (2 `minimatch` et 22
`tar`). L’acceptation conditionnelle et les mesures compensatoires ci-dessous
restent applicables, notamment construction isolée sans secrets de publication
et publication d’un artefact statique vérifié. Réexamen avant publication.

## P6.5.5e — Diagnostic du 22 décembre 2026

**Diagnostic historique : arbitrage initialement ouvert. Voir la décision de clôture ci-dessous.** Le constat du 19 décembre
est confirmé sur `3d858cd`, avec Node 24.24.0 et npm 11.21.3. Les quatre
rapports JSON sont identiques, code de sortie 1 pour alertes.

| Commande | Avant | Après maintenance CI |
| --- | --- | --- |
| `npm audit` | 9 modérées, 1 élevée | 9 modérées, 1 élevée |
| `npm audit --omit=dev` | 9 modérées, 1 élevée | 9 modérées, 1 élevée |

[npm audit](https://docs.npmjs.com/cli/v11/commands/npm-audit/) compte ici
dix paquets affectés pour **24 avis distincts** sur deux paquets transitifs.
Les deux avis de `minimatch` sont modérés. Pour `tar`, 21 sont élevés et
`GHSA-p96f-8xj2-g85p` est modéré.
Nuxt est déclaré dans `dependencies`, ce qui conserve sa chaîne de build
avec `--omit=dev`. Les huit alertes indirectes modérées se propagent depuis
`minimatch` à `readdir-glob`, `archiver`, `nitropack`, `nuxt` (seule racine
directe affectée) et aux quatre paquets `@nuxt/{nitro-server,nitro-v3-server,vite-builder,vite-server}`
en 4.7.1. Elles héritent des conditions ci-dessous.

### Versions et résolution

`npm ls --depth=0` confirme Nuxt 4.7.1, Vue 3.5.48, vue-router 5.7.6,
TypeScript 6.0.3, vue-tsc 3.4.3, @playwright/test 1.66.1 et
@axe-core/playwright 4.14.1. `npm ls tar minimatch --all` donne un tronc
commun `nuxt@4.7.1 → @nuxt/nitro-server@4.7.1 → nitropack@2.14.0`.

- `archiver@8.0.0 → readdir-glob@3.0.0 → minimatch@10.2.6`.
  [readdir-glob 3](https://registry.npmjs.org/readdir-glob/3.0.0) exige
  `^10.2.2`. La 4 accepte `^11.0.1` mais sort de la plage `^3.0.0`
  d’[archiver](https://registry.npmjs.org/archiver/8.0.0). La branche
  parallèle `@vercel/nft → glob@14.0.9 → minimatch@11.0.18` est corrigée
  pour les deux avis.
- `@vercel/nft@1.11.23 → @mapbox/node-pre-gyp@2.0.3 → tar@7.5.24`.
  [node-pre-gyp](https://registry.npmjs.org/@mapbox%2fnode-pre-gyp/2.0.3)
  exige `^7.4.0`. La mention `fixAvailable: true` de npm pour `tar`
  ne donne aucune résolution compatible dans cet arbre.

Le registre npm fournit au plus 10.2.6 et 7.5.24 dans ces plages.
Les versions récentes 11.0.21 et 8.1.12 sont compatibles avec Node 24,
mais sortent des plages des parents. Nuxt, Nitro, archiver et node-pre-gyp
sont déjà aux versions stables courantes lors du relevé. Sur copie du
manifeste et du verrou, `npm update tar minimatch --package-lock-only --dry-run`
ne propose aucun changement et `npm audit fix --dry-run` conserve les dix
alertes. Rétrogradation suggérée vers Nuxt 4.6.3 écartée. Aucun override,
aucune modification du manifeste ni du verrou.

### Avis GitHub et conditions d’exposition

Chaque lien renvoie à l’avis officiel. Les versions indiquées sont les
premiers correctifs pour ces avis. Pour couvrir l’ensemble relevé, il faut
au minimum **minimatch 11.0.8** et **tar 8.0.2** dans les branches corrigées.

| Paquet | Condition et conséquence | Avis GHSA | Correctif |
| --- | --- | --- | --- |
| minimatch | Motif non fiable avec optimisation ≥ 2, amplification et déni de service | [GHSA-g3hv-75wg-m249](https://github.com/advisories/GHSA-g3hv-75wg-m249) | 11.0.1 |
| minimatch | Usage de `escape()` pour une entrée littérale, sélection excessive ou insuffisante de chemins | [GHSA-c859-jr93-m5j4](https://github.com/advisories/GHSA-c859-jr93-m5j4) | 11.0.8 |
| tar | Extraction de liens symboliques imbriqués ou chaînés, cibles hors répertoire | [GHSA-mhqm-9wj8-w7r4](https://github.com/advisories/GHSA-mhqm-9wj8-w7r4) [GHSA-gvrf-jx37-rjv5](https://github.com/advisories/GHSA-gvrf-jx37-rjv5) [GHSA-6wwr-g865-f46r](https://github.com/advisories/GHSA-6wwr-g865-f46r) [GHSA-4pf9-5fpx-xmr6](https://github.com/advisories/GHSA-4pf9-5fpx-xmr6) [GHSA-3wwj-8j6r-q339](https://github.com/advisories/GHSA-3wwj-8j6r-q339) | 8.0.0 |
| tar | Contournement du confinement par suffixe de chemin ou séparateur hors Windows | [GHSA-jmj2-9c5q-vw73](https://github.com/advisories/GHSA-jmj2-9c5q-vw73) [GHSA-hqgx-p3r3-2cfg](https://github.com/advisories/GHSA-hqgx-p3r3-2cfg) | 8.0.0 |
| tar | Flux synchrone avec entrée en erreur ou extraction asynchrone avec chemins interdépendants, blocage | [GHSA-25mm-r35j-6hgm](https://github.com/advisories/GHSA-25mm-r35j-6hgm) [GHSA-98v3-7xjr-fg83](https://github.com/advisories/GHSA-98v3-7xjr-fg83) | 8.0.0 |
| tar | Noms contenant un NUL, interprétations divergentes ou arrêt du processus | [GHSA-wpwg-r92p-fjjh](https://github.com/advisories/GHSA-wpwg-r92p-fjjh) | 8.0.0 |
| tar | Enregistrements PAX mal délimités, attributs falsifiés ou écrasement de chemin, exécution via postinstall démontrée sous Windows | [GHSA-rgjp-p5j7-w36x](https://github.com/advisories/GHSA-rgjp-p5j7-w36x) [GHSA-mpg7-vg3p-wc3m](https://github.com/advisories/GHSA-mpg7-vg3p-wc3m) | 8.0.0 |
| tar | Tailles PAX et en-têtes GNU/PAX incohérents, interprétation divergente ou contenu dissimulé | [GHSA-qv2w-fc3h-pm27](https://github.com/advisories/GHSA-qv2w-fc3h-pm27) [GHSA-p96f-8xj2-g85p](https://github.com/advisories/GHSA-p96f-8xj2-g85p) | 8.0.0 |
| tar | Consommateur du parseur faisant confiance à une cible de lien injectée par en-tête global PAX | [GHSA-ffhw-4r4q-5cwv](https://github.com/advisories/GHSA-ffhw-4r4q-5cwv) | 8.0.0 |
| tar | Réservation des chemins à l’extraction asynchrone, épuisement mémoire par profondeur des cibles de liens | [GHSA-xm6h-2993-3ch9](https://github.com/advisories/GHSA-xm6h-2993-3ch9) [GHSA-5qxq-cgm8-6j7r](https://github.com/advisories/GHSA-5qxq-cgm8-6j7r) [GHSA-343g-5v7x-x325](https://github.com/advisories/GHSA-343g-5v7x-x325) | 8.0.0 |
| tar | Coût cumulé des réservations de chemins longs ou profonds, saturation CPU ou mémoire | [GHSA-7c32-79xj-j3jp](https://github.com/advisories/GHSA-7c32-79xj-j3jp) | 8.0.2 |
| tar | Décompression ou mise en file sans bornes suffisantes, épuisement mémoire | [GHSA-9hmx-4f52-v64x](https://github.com/advisories/GHSA-9hmx-4f52-v64x) [GHSA-9239-v992-p74f](https://github.com/advisories/GHSA-9239-v992-p74f) | 8.0.0 |
| tar | Entrée zstd sans prise en charge native, arrêt du processus. API zstd présente sur le Node local vérifié | [GHSA-72fp-85cc-g945](https://github.com/advisories/GHSA-72fp-85cc-g945) | 8.0.0 |

### Exposition par environnement

- **Développement et génération.** Nitro importe `archiver` dans son
  utilitaire Azure, hors du prérendu statique retenu. `readdir-glob/src/index.ts`
  construit des motifs sans `escape()` ni niveau d’optimisation 2
  (défaut 1). Aucun motif fourni par un visiteur. Le traçage Nitro via
  `@vercel/nft` utilise la localisation de modules natifs de node-pre-gyp.
  Ses commandes `install` et `testpackage` extraient des archives avec
  `tar`. Aucun appel à ces commandes identifié dans le projet.
- **Installation, y compris en CI.** Le npm 11.21.3 local embarque aussi
  `minimatch@10.2.5` et `tar@7.5.22`, hors verrou et comptage du projet.
  Son `pacote@21.5.2` utilise réellement `tar.x` pour extraire les paquets
  et filtre les liens dans `lib/fetcher.js`. Ce filtre limite les scénarios
  de liens. Les risques de traitement d’archives malveillantes, notamment
  PAX et saturation, restent à examiner même si le chemin Nitro est inactif.
  Aucun usage vulnérable des motifs démontré dans le CLI. Une mise à jour
  du seul verrou ne corrigerait pas l’installateur. Le registre indique
  11.21.3 comme dernière version de la série 11. Le manifeste de npm
  12.2.3 déclare encore `tar@^7.5.22` et `minimatch@^10.2.5`.
- **GitHub Actions.** Chaque job réinstalle les paquets et exécute du code
  du commit poussé. Une dépendance ou un changement de workflow compromis
  pourrait altérer le résultat ou bloquer le job. Les délais de 10 et 15 min
  limitent la durée, sans prévenir une modification de fichiers.
- **Netlify.** Si l’hébergeur installe et construit, mêmes risques selon
  son installateur, ses scripts, caches et droits effectifs. Vérifier ces
  paramètres, la provenance du SHA et la sortie avant publication. Aucun
  build distant inspecté ou déclenché.
- **Site statique.** Aucun de ces chemins Node identifié dans les pages
  servies. Le visiteur ne fournit ni motif ni archive au build. Un build
  compromis pourrait néanmoins introduire des scripts ou modifier les
  liens de téléchargement. Cette analyse de chemins ne prouve pas
  l’inexploitabilité.

### Installation et Website CI

Les 578 URL de téléchargement du verrou référencent le registre npm en HTTPS
avec intégrité SHA-512. `napi-wasm` est fourni dans `@parcel/watcher-wasm`.
[`npm ci`](https://docs.npmjs.com/cli/v11/commands/npm-ci/) conserve le
verrou et rejette un manifeste incohérent. L’intégrité ne garantit pas
l’innocuité d’une version admise dans le verrou.

Le projet exécute `nuxt prepare` en postinstall. `npm install-scripts ls`
signale deux dépendances sans décision `allowScripts` sous npm 11.
`esbuild@0.28.2` exécute `node install.js` pour son binaire avec possibilité
de téléchargement de secours. `fsevents@2.3.3` est optionnel, réservé à
macOS et marqué dans le verrou, sans commande install explicite dans son
manifeste installé. Aucun script approuvé ou bloqué par ce lot. Examiner
tout changement de script ou d’intégrité avant intégration.

Dans [ci.yml](../.github/workflows/ci.yml), les tags officiels ont été
résolus par `git ls-remote`. GitHub indique une signature valide pour les
deux commits. Leurs manifestes déclarent `node24`.

- [checkout v7.0.1](https://github.com/actions/checkout/releases/tag/v7.0.1) · [SHA et manifeste](https://github.com/actions/checkout/blob/3d3c42e5aac5ba805825da76410c181273ba90b1/action.yml). `persist-credentials: false` dans les deux jobs.
- [setup-node v7.2.0](https://github.com/actions/setup-node/releases/tag/v7.2.0) · [SHA et manifeste](https://github.com/actions/setup-node/blob/8fccf151e3ba8038c300f83b40c8fd1e94f9c5ce/action.yml). Cache npm explicite indexé par le verrou à la racine, sans réutilisation de `node_modules`.

Le [runner 2.327.1](https://github.com/actions/runner/releases/tag/v2.327.1)
introduit Node 24 pour les actions. [ubuntu-latest](https://github.com/actions/runner-images)
désigne Ubuntu 26.04 x64 chez GitHub à la date du relevé. Compatibilité
attendue, version effective du runner et succès des jobs à vérifier après
push. Pour le projet, `.node-version` fixe Node 24.24.0 et chaque job installe
npm 11.21.3 sur le runner, en accord avec `packageManager`. Le téléchargement
de npm et celui des navigateurs Playwright restent hors verrou du site.

Déclenchement sur push de branches, droits `contents: read`, aucun secret
métier référencé, aucun droit de publication. Les actions disposent du jeton
GitHub de job à droits restreints. Conserver les caches sans secrets et
réexaminer les SHA à chaque mise à jour. Validations et dépendance entre
jobs conservées. `actionlint` 1.7.12 réussi localement.

### Arbitrage demandé au mainteneur

Il est recommandé de **différer la publication** et de suivre les mises à
jour des paquets parents et de npm. Rejouer les deux audits, contrôler les
copies de l’installateur et requalifier toute correction avec installation propre,
tests et CI. Si le calendrier l’exige, le mainteneur peut autoriser une
étude isolée de compatibilité des versions majeures transitives ou statuer
sur une exception temporaire documentée (périmètre, isolation du build,
revue des entrées et artefacts, responsable et échéance). Aucune exception
ni dérogation au verrou n’est acquise.

<a id="entetes-p655e"></a>

### Artefact et en-têtes proposés, sans déploiement

49 fichiers dans `.output/public`, sans lien symbolique, source map,
manifeste npm ou serveur Node. Outre les quatre pages et la 404, vérifier
avant publication la coquille vide `200.html`, les payloads JSON et les
six fichiers JavaScript générés sous `_nuxt/`. Ils restent accessibles
par URL si toute la sortie est publiée. Aucune référence aux scripts
d’hydratation dans les six fichiers HTML. Préserver la vraie 404.

[Politique CSP](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CSP)
et en-têtes testés avec un serveur HTTP local uniquement.

```http
Content-Security-Policy: default-src 'none'; script-src 'self'; style-src 'self'; img-src 'self'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'
X-Content-Type-Options: nosniff
Referrer-Policy: strict-origin-when-cross-origin
```

Chromium 161.0.8219.4, 1280 × 800, un contexte neuf par page, textes gzip,
mesure à `load` + 2 s. Sur les quatre pages et `/404.html`, aucune violation
CSP observée, aucun tiers, GIF initial ou runtime d’hydratation chargé.
Thème vérifié sur les quatre routes et première démo lue dans les deux
langues. Maximum de 139 912 octets de réponses avec en-têtes, 9 requêtes,
2 274 octets de JS et 346 éléments. Favicon non demandé par ce navigateur.
La [campagne P6.5.5d](PERFORMANCE.md) avec favicon reste la référence.
Vérifier sur l’hébergeur les en-têtes effectifs et les réponses 404 en P6.5.6.

## Accessibilité (historique)

Au 19 décembre 2026, 48 scénarios axe-core ont réussi sans violation
sur les quatre pages de fondation, dans les deux thèmes, aux résolutions
390 px et 1280 px, avec Chromium, Firefox et WebKit.

Les résultats `incomplete` n'ont pas fait l'objet d'une collecte
systématique lorsqu'aucune violation n'était détectée. Leur absence
dans les artefacts Playwright ne démontre donc pas qu'ils étaient vides.

La recette automatisée seule ne démontre pas la conformité WCAG 2.2 AA.

P6.5.4j, 20 décembre 2026 — les 48 scénarios au repos sur les quatre
pages intégrées ont de nouveau réussi sans violation axe-core.
Les contrôles ultérieurs sont consignés dans la
[recette P6.5.5c](../PROJECT_STATE.md#recette-p655c).

## Arbitrage de sécurité du 22 décembre 2026

**Décision approuvée par le mainteneur : acceptation temporaire
et conditionnelle du risque résiduel.**

P6.5.5e est clôturée. La publication reste soumise à la
qualification finale et aux conditions ci-dessous.

### Justification

- Aucun chemin d'exploitation directe identifié dans les
  pages statiques publiques.
- Aucun usage vulnérable de minimatch identifié dans le
  parcours de génération retenu.
- Aucun appel aux fonctions d'extraction concernées de
  node-pre-gyp identifié pendant la génération.
- Risque résiduel réel dans l'installateur npm, notamment
  lors du traitement des archives.
- Aucun correctif compatible identifié au dernier audit.
- Website CI #8 réussie sur le commit 2b5c082.
- Les deux jobs CI, dont les tests navigateur et
  d'accessibilité, sont validés.

### Décision technique

Conserver les versions actuelles de Node, npm et des
dépendances, ainsi que le manifeste et le lockfile.

Aucune rétrogradation de Nuxt, aucun override majeur,
aucun npm audit fix --force.

### Mesures compensatoires

- Maintenir npm ci, le lockfile et les contrôles d'intégrité.
- Contrôler les nouvelles dépendances et scripts d'installation.
- Maintenir les actions GitHub épinglées par SHA complet.
- Maintenir les permissions CI minimales.
- Construire l'artefact publiable depuis un SHA qualifié,
  dans un environnement isolé sans secrets de publication.
- Inspecter les fichiers statiques, les scripts, les liens
  de distribution et l'intégrité de l'artefact.
- Publier l'artefact vérifié sur Netlify sans reconstruction
  distante tant que les risques identifiés persistent.
- Vérifier les en-têtes HTTP et la CSP en production.

### Périmètre et échéance

Responsable : Benoît Abot, mainteneur du projet.

Cette exception concerne uniquement les vulnérabilités
identifiées dans le diagnostic P6.5.5e.

Réexaminer la décision avant publication, lors de toute
nouvelle alerte significative et au plus tard le
22 janvier 2027.

Toute nouvelle exposition significative ou modification
de la chaîne de construction impose un nouvel arbitrage.

Un résultat nul de npm audit n'est pas une condition
automatique de publication. L'exposition effective,
les correctifs disponibles et les mesures compensatoires
doivent guider la décision.

Cette acceptation ne constitue ni une preuve
d'inexploitabilité ni une autorisation immédiate
de publication.

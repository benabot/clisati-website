# Architecture — Site officiel Clisati

## État et cible

Le site est généré statiquement. La recette d’intégration P6.5.4j a réussi
localement. La qualification exhaustive P6.5.5 reste à effectuer. Le
[cahier des charges](SPEC_WEBSITE.md) reste normatif.

| Responsabilité | Cible |
| --- | --- |
| Routes | `app/pages/index.vue`, `app/pages/fr/index.vue`, `app/pages/privacy.vue`, `app/pages/fr/confidentialite.vue` ; 404 bilingue |
| Composition | Composants Vue partagés dans `app/components/`, HTML sémantique |
| Contenus | Deux catalogues TypeScript stricts, identifiants communs, parité contrôlée |
| Distribution | Registre typé unique : version, statut, canaux, plateformes, URL et preuves |
| CSS | `app/assets/css/`, couches reset, tokens, base, compositions, composants, utilitaires |
| Interactions | Contrôles natifs puis petits scripts isolés ; `noScripts` retenu en P6.5.3 |
| Médias | Fichiers locaux versionnés, inventaire de provenance et SHA, dérivés justifiés |
| Métadonnées | Centraliser URL de base, canonical et hreflang, titres et descriptions localisés |
| Sortie | `npm run generate` → `.output/public`, pas de backend ni de fonction Netlify |
| Recette | Typage, validation HTML, navigateur, accessibilité et budgets selon le cahier des charges |

Ces chemins peuvent être ajustés lors du lot technique sans multiplier les
abstractions. Le contenu ne dépend ni d'une API ni du dépôt Go pendant le build.
Les médias d'origine restent accessibles par lien ; les GIF ne chargent qu'à la
demande. Les liens externes ne font pas l'objet de prefetch.

## Accueil P6.5.4b–g — 20 décembre 2026

Les deux routes assemblent HomeHero, HomeDemos, HomeLearning, HomeInstall
et HomeResources. Les catalogues de `app/data/locales/` portent le texte.
`distribution.ts` regroupe liens documentaires, version, commandes et fichiers.
Les liens `#demo` et `#installation` complètent `#demos` et `#install`.
Le script natif partagé `theme.js` met aussi à jour le lien de langue des
accueils selon l’ancre présente, sans requête supplémentaire. Le lien
HTML initial reste utilisable sans script. En cas d’échec de chargement
d’un GIF, `demos.js` restaure l’affiche et le déclencheur, annonce l’erreur
et ouvre le déroulé textuel.

Sources produit au SHA `254645e4ee5a52ce0cee24721523267d3570a13b`
de `benabot/clisati` — README EN/FR, SPEC, CURRICULUM, COMPATIBILITY,
BRAND et [fiche des médias](https://github.com/benabot/clisati/blob/254645e4ee5a52ce0cee24721523267d3570a13b/docs/DEMONSTRATIONS.md).
Les sept PNG et trois GIF de référence proviennent de `docs/assets/demo/`.
Les GIF sont liés directement, sans chargement automatique. Les métadonnées
de durée et de taille de `demos.ts` sont localisées au rendu.

Les quatre images affichées à l’ouverture disposent d’un encodage WebP
sans perte dans `public/images/screenshots/`, à côté du PNG original.
Conversion locale ponctuelle par `cwebp -lossless -exact`, aucune étape
supplémentaire au build. Comparaison des pixels décodés avec ImageMagick
le 20 décembre, zéro pixel différent pour chaque paire.

| Image (préfixe clisati-) | PNG, octets | WebP, octets |
| --- | ---: | ---: |
| home | 107 302 | 35 180 |
| corrected-exercise | 57 961 | 20 696 |
| shortcut | 38 000 | 14 976 |
| progress | 64 676 | 22 452 |

Les éléments `picture` conservent le repli PNG. Le budget images de 180 Kio
suppose ici la sélection des WebP si les quatre visuels chargent d’emblée.
Les fichiers des chapitres, du QCM et des préférences restent accessibles
par lien. Toute mise à jour des captures demande de renouveler leurs dérivés.

## Confidentialité et SEO — 20 décembre 2026

Les deux pages de confidentialité utilisent PrivacyPolicy et le gabarit
commun. Le fichier autonome `public/404.html` est exclu du prérendu Nitro
pour éviter son remplacement par une page vide. Ses chemins absolus depuis
la racine fonctionnent aussi sous une URL inconnue imbriquée. La feuille
`404.css` reprend la palette et le script existant restaure le thème.
La propriété `color-scheme` suit également la préférence appliquée.

`usePageSeo` produit les métadonnées des quatre routes. Les fichiers
`public/robots.txt` et `public/sitemap.xml` sont copiés à la génération.
Le sitemap recense uniquement les deux accueils selon le cahier des charges.
Les politiques ont leurs propres canonical et alternates. La 404 est noindex.

## Déploiement envisagé

Netlify : projet distinct, racine du dépôt, génération statique, répertoire
publié `.output/public`, Node verrouillé par le projet. Aucun déploiement
avant approbation. `main` est destiné à la production, `dev` à l'intégration ;
les builds de branches et previews doivent être choisis consciemment selon
leur utilité et les quotas. Vérifier la configuration effective avant mise en
service. Ne pas ajouter de redirection SPA qui masquerait une véritable 404.

[Référence sécurité](SECURITY.md) · [Décisions](DECISIONS.md)

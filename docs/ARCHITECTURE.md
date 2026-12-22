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
Les sept PNG et trois GIF historiques de P6.5.4 proviennent de `docs/assets/demo/`.
Les GIF sont liés directement, sans chargement automatique. Les métadonnées
de durée et de taille de `demos.ts` sont localisées au rendu.

<a id="accessibilite-demos"></a>

### Accessibilité des démonstrations — 22 décembre 2026

Le HTML place le déroulé avant le lien GIF. Au chargement, le script déplace
le déroulé après les actions uniquement en l’absence de préférence de réduction
du mouvement. Lecture et navigation clavier suivent ainsi le même ordre.
La fermeture rend le focus au déclencheur. En cas d’erreur, le script ouvre
d’abord le déroulé pour stabiliser la position du lien, puis restaure le focus
uniquement si le bouton de fermeture le détenait encore.

<a id="visionneuse"></a>

### Visionneuse des sept captures et trois GIF — 22 décembre 2026

Les deux accueils montent chacun un seul composant statique ScreenshotDialog
avec TerminalFrame. Le script local demos.js conserve la gestion des GIF
séparée. Il améliore les liens WebP uniquement si showModal est disponible.
Le dialogue natif place le focus sur Fermer. Échap ou Fermer retire l’image
et rend le focus au lien. L’original 1120 × 742 reste accessible directement.
Aucune source dans le dialogue au repos. Les captures QCM, chapitres et
préférences restent chargées à la demande. Sans JS, les sept liens restent directs.

Pendant une lecture intégrée, le bouton « Agrandir la démo » déplace
le même élément image dans le dialogue et rétablit l’affiche. Aucun second
GIF ni lien vers l’original animé dans le dialogue. Fermer ou Échap arrête
la démo et rend le focus au lien de lecture, le bouton d’agrandissement
étant alors masqué. Ouvrir une capture arrête aussi la lecture intégrée.
Sans JS, les trois liens GIF restent directs.

### Captures Signature — 22 décembre 2026

Les sept WebP sans perte de 1120 × 742 px dans `public/images/screenshots/`
sont copiés à l’identique depuis `CodeNotes/projets/cli-drill-pro/p6-media/sources/studio/optimized/`,
sauf le hero issu de `studio/previews/clisati-home-1120-Box.webp`.
L’export home de 2240 × 1484 px est exclu. Les anciens PNG restent disponibles
à leurs URL historiques. Aucun accès au studio pendant le build.

| Capture | Octets | SHA-256 |
| --- | ---: | --- |
| clisati-chapters.webp | 51070 | `ea8ee3b7511d3174ba714e30a91838f855cb7b8a3465936b2982ae1ea851c682` |
| clisati-corrected-exercise.webp | 28672 | `9912de051fe76dc0042fa1225b6bf4b1995d7c80c694064ebfa71a8c8f899f9a` |
| clisati-home.webp | 50034 | `45061da72e79270d63dc591d89017c5547a8610d1838cd9084afcf7bbcb14427` |
| clisati-preferences.webp | 32138 | `ff57f83f159ec42aa88d1eb61972508a734d38071359f65f2079968757e58426` |
| clisati-progress.webp | 29050 | `3bab58fe21feb107c0c6a3e20e4f32ea44381bff7dcddd13733e32d923f6d7cb` |
| clisati-quiz.webp | 23418 | `970909e98f94dd7fc6591146eaea0c3da17d81c97cd70f77b4bb85e0231c35f9` |
| clisati-shortcut.webp | 14984 | `6b08416297e740fc198d3276b79480f5e4f4aa0f4d2474c2c3e5fc7341a0c8ad` |

Le hero prioritaire et les trois affiches différées totalisent 122 740 octets.
Chapitres, QCM et préférences restent accessibles par lien uniquement.
Le conteneur `data-demo-media` dans le slot de TerminalFrame reçoit aussi
le GIF Signature de 1120 × 742 px à la demande.

### Production des GIF Signature — 22 décembre 2026

Dans `CodeNotes/projets/cli-drill-pro/p6-media/sources/studio/videos/`,
les MP4 homonymes de `originals/` mesurent 2240 × 1548 px à 60 i/s.
Recette de reproduction proposée avec FFmpeg, hors build, vers un nouveau
fichier de travail. Le recadrage de 64 px en haut et les réglages de palette
sont une reconstruction. La commande exacte du studio reste inconnue.

```sh
ffmpeg -n -i "$source_mp4" -vf 'crop=2240:1484:0:64,fps=15,scale=1120:742:flags=lanczos,split[a][b];[a]palettegen[p];[b][p]paletteuse=dither=none' -loop 0 "$sortie_gif"
```

Vérifier le cadrage sans barre, le texte et la lecture dans TerminalFrame.
Pour les exports validés, copier directement les fichiers de `optimized/`
dans `public/images/demos/`. Mesurer les octets avec `wc -c` et sommer les
délais de trame de `ffprobe -v error -show_entries packet=duration_time -of csv=p=0`.
Les délais de 60 et 70 ms donnent environ 15 i/s. Reporter le poids et la durée
d’un cycle dans `app/data/demos.ts`, puis contrôler les libellés EN/FR.

| Export validé | Octets | SHA-256 |
| --- | ---: | --- |
| clisati-demo.gif | 2066693 | `8e69c835d9cf1172dc843b25d274825769e9ba5b35c2f3c5e495cadd79ee8897` |
| clisati-keyboard-shortcuts.gif | 846459 | `46635b6f59bd2efc4f2e5a9d5bc2433acb4cbca268251bc3a21606e2aa880e16` |
| clisati-learning-progress-short.gif | 1891507 | `190e7e7625dc9c4e3173a3a77f5810631039004e4b6e94f12a914c636d32840d` |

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

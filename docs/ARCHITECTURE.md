# Architecture — Site officiel Clisati

## État et cible

Le starter fonctionne en SSG. La structure ci-dessous est une proposition de
travail P6.5.3, pas une description de fichiers déjà implémentés. Le
[cahier des charges](SPEC_WEBSITE.md) reste normatif.

| Responsabilité | Cible |
| --- | --- |
| Routes | `app/pages/index.vue`, `app/pages/fr/index.vue`, `app/pages/privacy.vue`, `app/pages/fr/confidentialite.vue` ; 404 bilingue |
| Composition | Composants Vue partagés dans `app/components/`, HTML sémantique |
| Contenus | Deux catalogues TypeScript stricts, identifiants communs, parité contrôlée |
| Distribution | Registre typé unique : version, statut, canaux, plateformes, URL et preuves |
| CSS | `app/assets/css/`, couches reset, tokens, base, compositions, composants, utilitaires |
| Interactions | Contrôles natifs puis petits scripts isolés ; évaluer `noScripts` sur le build |
| Médias | Fichiers locaux versionnés, inventaire de provenance et SHA, dérivés justifiés |
| Métadonnées | Centraliser URL de base, canonical et hreflang, titres et descriptions localisés |
| Sortie | `npm run generate` → `.output/public`, pas de backend ni de fonction Netlify |
| Recette | Typage, validation HTML, navigateur, accessibilité et budgets selon le cahier des charges |

Ces chemins peuvent être ajustés lors du lot technique sans multiplier les
abstractions. Le contenu ne dépend ni d'une API ni du dépôt Go pendant le build.
Les médias d'origine restent accessibles par lien ; les GIF ne chargent qu'à la
demande. Les liens externes ne font pas l'objet de prefetch.

## Déploiement envisagé

Netlify : projet distinct, racine du dépôt, génération statique, répertoire
publié `.output/public`, Node verrouillé par le projet. Aucun déploiement
avant approbation. `main` est destiné à la production, `dev` à l'intégration ;
les builds de branches et previews doivent être choisis consciemment selon
leur utilité et les quotas. Vérifier la configuration effective avant mise en
service. Ne pas ajouter de redirection SPA qui masquerait une véritable 404.

[Référence sécurité](SECURITY.md) · [Décisions](DECISIONS.md)

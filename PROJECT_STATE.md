# Clisati Website — État du projet

Dernière mise à jour : 19 décembre 2026.

## État général

- P6.5.1 — Cahier des charges : validé.
- P6.5.2 — Maquettes Penpot : validées.
- P6.5.3 — Fondations techniques : validées.
- P6.5.4 — Intégration de la vitrine bilingue : en cours.
- P6.5.5 — Audits et remédiations : à venir.
- P6.5.6 — Publication Netlify : non autorisée à ce stade.

## Dépôts et références

- Logiciel Go : `benabot/clisati`.
- Site officiel : `benabot/clisati-website`, dépôt public sous licence MIT.
- Répertoire local du site : `~/Sites/clisati-website`.
- Séparation documentaire intégrée au dépôt logiciel au SHA
  `254645e4ee5a52ce0cee24721523267d3570a13b`.
- Branche de production : `main`.
- Branche de développement : `dev`.
- Branche de travail : `feat/p654-website-integration`.
- Fusion fast-forward uniquement, après qualification CI.
- Aucun déploiement ni changement DNS effectué.

## Environnement technique

| Composant            | Version |
| -------------------- | ------- |
| Node.js              | 24.24.0 |
| npm                  | 11.21.3 |
| Nuxt                 | 4.7.1   |
| Vue                  | 3.5.48  |
| Nitro                | 2.14.0  |
| Vite                 | 8.4.4   |
| TypeScript           | 6.0.3   |
| vue-tsc              | 3.4.3   |
| Playwright           | 1.66.1  |
| @axe-core/playwright | 4.14.1  |

Les versions transitives sont déterminées par le lockfile.

Node est isolé au projet par `.node-version`. La version fnm par défaut
du mainteneur reste 22.21.1. Aucune modification globale de npm n'est requise.

## P6.5.3 — Fondations techniques

### Initialisation et architecture

- Nuxt 4 avec SSR et génération statique.
- TypeScript strict.
- Base URL `/`.
- Devtools et télémétrie Nuxt désactivés.
- Génération dans `.output/public`.
- Aperçu statique local avec Python sur `127.0.0.1:4173`.
- Aucun serveur Node.js requis pour servir le site publié.
- CI indépendante du dépôt logiciel.

### JavaScript et amélioration progressive

- Hydratation cliente désactivée avec `noScripts`.
- Navigation spéculative désactivée.
- Aucun runtime Nuxt chargé par les pages de fondation.
- Navigation et contenu fonctionnels sans JavaScript.
- Deux scripts natifs dédiés à la gestion des thèmes.
- Aucun téléchargement initial de GIF ou de police.
- Aucune requête tierce initiale détectée.

### Architecture CSS

Cascade organisée en six couches :

1. reset ;
2. tokens ;
3. base ;
4. compositions ;
5. components ;
6. utilities.

Les tokens reprennent la charte graphique approuvée.

- Polices système sans-serif et monospace.
- Propriétés logiques et dimensions fluides.
- Primitives de mise en page responsive.
- États de focus visibles.
- Contrôles natifs et cibles interactives adaptées.

### Thèmes

- Système par défaut.
- Choix explicite clair ou sombre.
- Persistance locale du choix explicite uniquement.
- Suppression de la préférence au retour au mode système.
- Synchronisation entre onglets.
- Repli fonctionnel si le stockage local est indisponible.
- Thème système fonctionnel sans JavaScript.

### Internationalisation et SEO

Quatre routes statiques :

| Page               | Route                  |
| ------------------ | ---------------------- |
| Accueil EN         | `/`                    |
| Accueil FR         | `/fr/`                 |
| Confidentialité EN | `/privacy/`            |
| Confidentialité FR | `/fr/confidentialite/` |

- Catalogues TypeScript EN/FR avec contrôle de parité.
- Navigation linguistique native.
- Gabarit commun.
- Attribut `lang` localisé.
- Titres et descriptions propres aux pages.
- Canonical et hreflang réciproques, avec x-default anglais.
- Métadonnées Open Graph de fondation.
- Favicon officiel.

Les contenus restent provisoires. Sitemap, robots et métadonnées sociales
complètes seront finalisés en P6.5.4.

### Composants et ressources

Composants partagés :

- AppLogo
- SiteHeader
- SiteFooter
- LanguageSelector
- ThemeSelector
- AppButton
- AppBadge
- CommandBlock

Ressources officielles importées depuis le dépôt logiciel :

- variantes du logo ;
- favicon ;
- visuel social ;
- sept captures d'écran ;
- trois démonstrations GIF.

Le registre TypeScript de distribution centralise la version
`v1.0.0-rc.2`, les commandes d'installation et les noms exacts
des ressources publiées sur GitHub.

Aucun appel à l'API GitHub depuis le navigateur.

## Qualification automatisée

Résultats cumulés des suites locales au 19 décembre 2026 :

| Suite                    | Tests réussis |
| ------------------------ | ------------: |
| Distribution             |            12 |
| Internationalisation     |            10 |
| Structure HTML           |            26 |
| SEO                      |            34 |
| Ressources statiques     |            17 |
| Navigation               |            24 |
| Thèmes                   |            42 |
| Responsive               |            18 |
| Amélioration progressive |            21 |
| Réseau et écoconception  |            12 |
| Accessibilité axe-core   |            48 |
| **Total**                |       **264** |

TypeScript et génération statique validés.

Les tests navigateur couvrent Chromium, Firefox et WebKit.
Les tests responsive couvrent les largeurs 320, 390 et 1280 px.

Aucune violation axe-core détectée dans les scénarios exécutés.
Ce résultat ne constitue pas une certification WCAG 2.2 AA.

### Commandes de qualification

```bash
npm test
npm run test:all
```

La première commande exécute le typage, les tests unitaires,
la génération et les tests statiques.

La seconde ajoute les tests fonctionnels Playwright et axe-core.

### Intégration continue

Le workflow Website CI comprend deux jobs :

- TypeScript, unit and static checks ;
- Browser and accessibility tests.

Qualification GitHub Actions réussie sur le SHA `0dbc5ff` :

- Website CI #3 : branche de travail, succès en 3 min 01 s.
- Website CI #4 : dev, succès en 3 min 17 s.
- 264 tests automatisés validés localement et en CI.
- Fusion fast-forward effectuée.
- Branche de travail P6.5.3 supprimée.

## Réserves techniques

### Sécurité

Audit npm du 19 décembre 2026 :

- 9 vulnérabilités modérées ;
- 1 vulnérabilité élevée ;
- aucune nouvelle vulnérabilité signalée après ajout des outils de test.

Les deux chaînes transitives concernent `minimatch@10.2.6`
et `tar@7.5.24`.

Aucun downgrade, override non qualifié ni correction forcée appliqués.
Nouvel audit et arbitrage de sécurité requis avant publication.

Voir [SECURITY.md](docs/SECURITY.md).

### Avertissements de l'outillage

- Configuration npm utilisateur `python` hors périmètre.
- Avertissements concernant les scripts d'installation esbuild et fsevents.
- Dépréciation `css.devSourcemap` pendant la génération.
- Réinitialisations ponctuelles de connexions du serveur Python pendant
  les tests WebKit, sans échec des suites concernées.
- Dépréciation du runtime Node.js 20 des actions GitHub @v4.
  Actualisation prévue dans un prochain lot de maintenance.

### Qualification restant à effectuer

- Fidélité graphique aux maquettes Penpot.
- Vérification manuelle WCAG 2.2 AA, lecteurs d'écran et zoom.
- Examen des éventuels résultats axe-core nécessitant une vérification humaine.
- Qualification du repli 404 et des états d'interaction définitifs.
- Mesures réelles de transfert compressé et Core Web Vitals.
- EcoIndex et audits du site complet.
- Vérification des en-têtes HTTP et de la CSP.
- Traçabilité complète des ressources et liens documentaires.

Les budgets statiques gzip et les requêtes observées localement
ne constituent pas des mesures de production Netlify.

## P6.5.4 — Intégration de la vitrine bilingue

Direction artistique : Terminal Premium enrichie de Creative Terminal.

Branche de travail : `feat/p654-website-integration`.

### P6.5.4b — Structure commune et navigation

Implémentation et qualification locale terminées.

- Catalogues de traduction EN/FR étendus.
- Navigation principale bilingue.
- Sélecteur de langue simplifié.
- Header responsive avec CSS Grid.
- Footer bilingue avec version, licence et identité ASCII officielle.
- Gabarit commun indépendant des compositions de contenu.
- Adaptation des tests responsive.
- Aucune nouvelle dépendance.
- Aucun JavaScript client supplémentaire.

### Qualification locale

- TypeScript : aucune erreur.
- Génération statique : réussie.
- Tests unitaires : 22/22.
- Tests statiques : 77/77.
- Tests fonctionnels Playwright : 117/117.
- Tests d'accessibilité axe-core : 48/48.
- Total : 264/264.
- `git diff --check` : aucune erreur.

Recette visuelle effectuée dans Safari :

- Header : 320, 390, 758, 1024 et 1440 px.
- Footer : 320, 390 et 1440 px.
- Versions anglaise et française.
- Thèmes clair et sombre.

### Réserves non bloquantes

- Ordre des éléments du header différent de la maquette Penpot.
- Densité verticale du header et du footer mobiles à réévaluer.
- Destination `#install` à intégrer en P6.5.4f.
- Vérification des liens externes, notamment la licence MIT.
- Qualification manuelle à fort niveau de zoom.
- Fidélité graphique globale à qualifier après intégration.

<!--### Prochaine étape

P6.5.4c — Hero et appels à l'action.

Les fondations techniques, les budgets de ressources,
l'accessibilité et l'absence d'hydratation doivent être préservés.-->

### P6.5.4c — Hero et appels à l'action

Statut : validé.

- Composant partagé `HomeHero.vue`.
- Contenus bilingues centralisés dans les dictionnaires.
- Version et commande Homebrew issues de `distribution.ts`.
- CTA d'installation et de démonstration.
- Présentation des garanties : open source, fonctionnement hors ligne
  et absence de télémétrie.
- Composition responsive et adaptation aux thèmes clair et sombre.
- Capture principale : `clisati-home.png`.
- Aucun ajout de dépendance ou de JavaScript client.

Qualification :

- 264 tests réussis avant le changement de capture principale.
- 111 tests ciblés réussis après ce changement.
- Recette visuelle desktop et mobile, en français et en anglais,
  dans les thèmes clair et sombre.

Réserves non bloquantes :

- Ancres `#demos` et `#install` en attente des sections correspondantes.
- Renouvellement des captures avec CleanShot X lors de la recette
  graphique globale, avec Atuin comme référence de présentation.
- Vérification finale des budgets cumulés de ressources.
- Comparaison finale avec les maquettes Penpot.
- Ajustement éventuel de la densité verticale sur mobile.

Prochaine étape : P6.5.4d — Démonstrations interactives.

## Publication et confidentialité

- GoatCounter désactivé.
- Aucun compte, backend, profilage ou télémétrie logicielle.
- Aucun déploiement Netlify effectué.
- Aucun changement DNS effectué.
- Domaine cible : `clisati.beabot.fr`.
- Publication soumise à autorisation explicite.
- Migration mail indépendante du projet website.

P6.6 (release stable Go) et P7 (article technique original sur beabot.fr)
restent pilotés dans le dépôt logiciel.

[Backlog](TODO.md) · [Cahier des charges](docs/SPEC_WEBSITE.md) ·
[Décisions](docs/DECISIONS.md) · [Sécurité](docs/SECURITY.md)

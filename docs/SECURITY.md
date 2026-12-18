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

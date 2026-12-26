# Backlog — Clisati Website

## Livraison du lot P6.6e

- [ ] Le mainteneur effectue le commit, qualifie son SHA exact en Website CI
  puis intègre dans `dev` selon les règles Git du projet.
- [ ] Corriger séparément les README EN/FR, le Wiki et la politique de sécurité
  du dépôt Go encore partiellement RC2, dans un lot autorisé pour ce dépôt.

P6.6e est techniquement clôturée sous réserve de la CI. Prochaine phase du site :
P6.5.6a. [Résultats et réserves](PROJECT_STATE.md).

## P6.5.6 — Publication Netlify (non autorisée)

### P6.5.6a — Configuration et quotas

- [ ] Préparer la configuration Netlify statique et vérifier quotas et paramètres.
- [ ] Avant publication, réexaminer l’audit npm, les correctifs amont et les
  copies vulnérables intégrées à npm ; réexaminer l’acceptation conditionnelle
  au plus tard le 22 janvier 2027. [Conditions](docs/SECURITY.md).
- [ ] Confirmer traitements, prestataires, durées, transferts et droits ;
  établir les conditions CNIL/RGPD et le besoin éventuel de consentement.
  L’exemption n’est pas démontrée.

### P6.5.6b — Déploiement, DNS et HTTPS

- [ ] Obtenir l’autorisation explicite de publication et qualifier le SHA
  destiné à `main`. Construire en environnement isolé sans secrets de
  publication ; inspecter et vérifier l’artefact statique, puis le déployer
  sans reconstruction distante tant que l’exception de sécurité reste nécessaire.
- [ ] Confirmer la fin de la migration mail ; ajouter uniquement le sous-domaine
  nécessaire, préserver les NS et tous les DNS existants, notamment MX, SPF,
  DKIM et DMARC ; vérifier HTTPS.

### P6.5.6c — Recette publique

- [ ] Vérifier langues, médias, liens, SEO et aperçus sociaux hébergés ;
  contrôler les en-têtes HTTP, la CSP et le statut 404 sur URL inconnue.
- [ ] Qualifier GoatCounter en production : réception des pages et événements,
  opposition, DNT/GPC, requêtes et transferts avec et sans mesure d’audience.
- [ ] Rejouer le protocole de performance sur l’URL déployée : compression,
  cache et premier GIF mobile FR ; examiner les Core Web Vitals terrain dès
  que des données publiques suffisantes sont disponibles.
- [ ] Prendre en compte l’absence de qualification manuelle VoiceOver/NVDA ;
  ne pas déduire une conformité WCAG complète des tests automatisés.

### P6.5.6d–e — Indexation et clôture

- [ ] Vérifier l’indexabilité ; configurer Search Console et Bing Webmaster
  Tools si retenus. Renseigner Website dans `benabot/clisati` et reporter l’état
  et les preuves dans le dépôt logiciel via un lot documentaire distinct.

## P7 — Lancement communautaire

- [ ] Coordonner le lancement depuis le dépôt logiciel après la recette publique.

<a id="backlog-apres-publication"></a>

## P8 — SEO multipage et contenus pédagogiques

- [ ] Étudier mots-clés et concurrence, définir l’architecture éditoriale ;
  créer des pages pédagogiques par chapitre, guides et tutoriels sans
  génération massive de pages d’exercices.
- [ ] Exploiter le corpus de manière maîtrisée, développer maillage et
  backlinks, mesurer audience et conversion selon les choix de confidentialité,
  puis optimiser le site en continu.

Le dépôt logiciel pilote produit, distribution et lancement ; le site pilote
référencement, trafic qualifié, conversion, accessibilité, écoconception et
hébergement. [Périmètre et budgets](docs/SPEC_WEBSITE.md).

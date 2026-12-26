# Clisati Website — État du projet

Dernière mise à jour : 26 décembre 2026.

## État courant

P6.5.1 à P6.5.5 sont validées localement. P6.6e.1, P6.6e.2 et P6.6e.3
sont validées : **P6.6e est clôturée techniquement, sous réserve de la CI à
venir**. La branche `feat/p66e-stable-sync` comporte des changements locaux
non committés ; leur qualification ne constitue pas celle d’un SHA committé.
Commit, qualification CI du SHA exact et intégration dans `dev` relèvent du
mainteneur. Prochaine phase du site : **P6.5.6a**, préparation Netlify ; la
publication reste soumise à autorisation explicite.

## P6.6e — Synchronisation et qualification locale

Résultats communiqués et validés par le mainteneur : synchronisation de la
stable `v1.0.0` et de ses huit assets, Homebrew, Go, PKG universel et APT.
Parité EN/FR, SEO, fonctionnement sans JavaScript et 14 événements GoatCounter
préservés ; sept WebP et trois GIF RC2 inchangés.

Au second passage : 31 tests unitaires, 83 statiques, 153 Playwright et 84 Axe
réussis ; 80 navigations de performance réussies. Accueils EN/FR : HTML gzip
6,77 / 7,23 Kio, CSS 4,43 Kio, JS 3,07 Kio ; transfert ordinateur 142,71 /
143,17 Kio et mobile 114,14 / 114,60 Kio ; 362 éléments DOM et 11 / 10
requêtes sur ordinateur / mobile. HTML FR brut : 28 362 octets ; budget HTML
encodé : 7,23 Kio sur 28.

Le défaut intermittent Chromium FR à 320 px provenait d’une concurrence
entre la restitution native du focus et le gestionnaire asynchrone `close`.
Correction minimale dans `public/scripts/demos.js`, sans délai ni retry :
reproduction déterministe corrigée et 10/10 scénarios ciblés réussis.
Génération statique et `git diff --check` réussis après correction. Ces preuves
sont rapportées ; elles n’ont pas été rejouées pendant la consolidation.

## Réserves et références

- README EN/FR, Wiki et politique de sécurité du dépôt Go restent partiellement
  RC2 : correction distincte dans ce dépôt, hors du présent lot.
- Audit npm inchangé : 9 vulnérabilités modérées, 1 élevée, 24 avis ;
  acceptation conditionnelle à réexaminer avant publication et au plus tard
  le 22 janvier 2027. [Conditions et mesures](docs/SECURITY.md).
- Construire depuis un SHA qualifié en environnement isolé sans secrets de
  publication ; inspecter et déployer l’artefact statique vérifié sans
  reconstruction distante tant que l’exception reste nécessaire.
- Qualifier GoatCounter, les en-têtes HTTP et les performances en production ;
  l’exemption de consentement CNIL n’est pas établie. Vérifier les conditions
  de confidentialité avant publication. Aucune qualification manuelle
  VoiceOver/NVDA ; aucune conformité WCAG complète revendiquée.

[Actions et critères de clôture](TODO.md) · [Décisions et historique](docs/DECISIONS.md) ·
[Spécification](docs/SPEC_WEBSITE.md) · [Performance](docs/PERFORMANCE.md)

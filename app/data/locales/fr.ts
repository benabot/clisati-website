import type { Dictionary } from './types'

export const fr = {
  accessibility: {
    skipToContent: 'Aller au contenu',
    languageSelector: 'Langue',
    primaryNavigation: 'Navigation principale',
    footerNavigation: 'Navigation de pied de page',
  },

  theme: {
    label: 'Thème',
    system: 'Système',
    light: 'Clair',
    dark: 'Sombre',
  },

  navigation: {
    curriculum: 'Programme',
    home: 'Accueil',
    privacy: 'Politique de confidentialité',
    install: 'Installation',
    documentation: 'Documentation',
    github: 'GitHub',
  },

  footer: {
    author: 'Créé par',
    license: 'Licence MIT',
    releaseCandidate: 'Version candidate',
    stableRelease: 'Version stable',
  },

  home: {
    title: 'Clisati — Faites du terminal une seconde nature',
    description: 'Entraînez-vous hors ligne aux commandes et raccourcis du terminal sur macOS et Linux. Clisati corrige vos réponses sans les exécuter.',
    tagline: 'Faites du terminal une seconde nature.',
    hero: {
      platforms: 'macOS et Linux · Français et anglais',
      description: 'Exercez-vous aux commandes et aux raccourcis dans votre terminal. Clisati corrige et explique vos réponses sans les exécuter.',
      installAction: 'Installer Clisati',
      demoAction: 'Voir les démos',
      stats: '446 exercices bilingues · 13 chapitres · 3 niveaux',
      benefits: 'Logiciel libre · Entraînement hors ligne après installation',
      screenshotAlt: 'Menu de Clisati avec « Commencer l’entraînement » sélectionné, puis les chapitres, les raccourcis, la progression et les préférences.',
      caption: 'Choisissez la première option pour commencer l’entraînement. Dans le premier exercice, pwd affiche le répertoire courant sans en changer.',
      credit: 'Capture RC2 · interface en anglais',
      full: 'Afficher en taille réelle',
    },
  },

  privacy: {
    title: 'Politique de confidentialité — Clisati',
    description: 'Informations sur la confidentialité de Clisati et de son site.',
    heading: 'Politique de confidentialité',
  },

  demos: {
    heading: 'Clisati en action',
    introduction: 'Trois séances enregistrées avec la version candidate. L’interface du terminal est en anglais.',
    stop: 'Fermer la démo',
    openAnimation: 'Ouvrir le GIF',
    transcriptLabel: 'Déroulé en texte',
    items: {
      exercise: {
        play: 'Lire la séance',
        title: 'Première séance dans le terminal',
        description: 'Du menu aux deux premiers exercices, découvrez la correction de pwd, puis essayez ls.',
        screenshotAlt: 'Clisati valide pwd et explique pourquoi le répertoire courant ne change pas.',
        transcript: 'Depuis le menu, lancez l’entraînement aux premiers pas sous Unix. Saisissez pwd pour afficher le répertoire de travail. Après l’explication, appuyez sur Entrée et utilisez ls pour lister son contenu.',
      },
      shortcut: {
        play: 'Lire le raccourci',
        title: 'Capture d’un raccourci',
        description: 'Le terminal transmet Ctrl+B. Avec les raccourcis Emacs par défaut, le curseur recule d’un caractère dans Readline ou l’éditeur de ligne de Zsh.',
        screenshotAlt: 'Clisati affiche « Ctrl+B reçu » et valide le raccourci.',
        transcript: 'Ouvrez les raccourcis clavier. Pour reculer d’un caractère, maintenez Ctrl et appuyez sur B. Clisati affiche la combinaison reçue et explique le déplacement.',
      },
      progress: {
        play: 'Lire la démo de progression',
        title: 'Suivre sa progression',
        description: 'Après la correction, comparez les acquis du chapitre à l’historique de vos séances sur cet ordinateur.',
        screenshotAlt: 'Au niveau débutant, quatre exercices acquis sur 100 éligibles. L’historique couvre trois chapitres.',
        transcript: 'Saisissez grep timeout api.log pour trouver les lignes contenant timeout. Lisez la correction et le bilan du chapitre. « Ma progression » distingue les exercices disponibles avec vos réglages de l’historique complet.',
      },
    },
  },
  method: {
    heading: 'Apprenez le terminal par la pratique.',
    intro: 'Essayez une tâche courte, lisez l’explication, puis revenez sur les exercices pour les mémoriser.',
    practice: {
      title: 'Pratiquer',
      text: 'Saisissez une commande pour une tâche simulée, répondez à un QCM ou tapez un raccourci transmis par le terminal.',
    },
    explain: {
      title: 'Comprendre',
      text: 'La correction explique la réponse. Dans le QCM, la touche Espace fait avancer d’un écran dans less avec les réglages par défaut.',
    },
    review: {
      title: 'Réviser',
      text: 'Le mode Apprendre cible les exercices non acquis. Réviser mélange les exercices accessibles selon le niveau et les modules activés.',
    },
    quiz: 'Voir un exemple de QCM',
    shortcut: 'Avec les raccourcis Emacs par défaut, Ctrl+B recule le curseur d’un caractère.',
  },
  curriculum: {
    heading: 'Les savoir-faire du terminal',
    intro: '446 exercices bilingues en 13 chapitres, répartis en trois niveaux, débutant, intermédiaire et avancé.',
    shell: {
      title: 'Fondamentaux Unix et shell',
      count: '9 chapitres · 325 exercices',
      text: 'Parcourez les répertoires, gérez les droits, cherchez dans les fichiers, reliez des commandes avec des tubes et pratiquez Git.',
      link: 'Parcourir les 13 chapitres',
    },
    keys: {
      title: 'Raccourcis clavier',
      count: '1 chapitre · 31 exercices',
      text: 'Déplacez le curseur, modifiez une commande et retrouvez une ligne dans l’historique avec une configuration compatible de Bash ou Zsh.',
      link: 'Voir la capture des chapitres',
    },
    tools: {
      title: 'Outils CLI modernes et macOS',
      count: '3 chapitres · 90 exercices',
      text: 'Découvrez les utilitaires modernes en ligne de commande. Les simulations permettent de les essayer sans les installer.',
      link: 'Voir la capture des préférences',
    },
  },
  compatibility: {
    heading: 'Choisir la version pour votre ordinateur',
    intro: 'Vérifiez votre système et l’architecture du processeur avant de choisir une méthode d’installation.',
    mac: 'Puce Apple (ARM64) ou processeur Intel (AMD64).',
    linux: 'ARM64 ou AMD64. Des paquets sont proposés pour Debian et Ubuntu.',
    keys: 'La capture dépend des touches que transmet votre terminal. Pour travailler en mode texte, lancez',
    link: 'Consulter la matrice de compatibilité',
  },
  local: {
    heading: 'Vos séances restent sur votre ordinateur',
    offline: {
      title: 'Hors ligne après installation',
      text: 'Les leçons sont intégrées. Seuls les téléchargements et la consultation des ressources en ligne nécessitent une connexion.',
    },
    progress: {
      title: 'Progression locale',
      text: 'Clisati enregistre vos acquis et préférences sur cet ordinateur, sans compte ni télémétrie.',
    },
    theme: {
      title: 'Thème du site',
      text: 'Le site suit le thème du système. Seul un choix explicite du mode clair ou sombre est enregistré dans ce navigateur.',
    },
  },
  install: {
    goTitle: 'Installation avec Go',
    heading: 'Installer Clisati',
    intro: 'Choisissez l’une des méthodes publiques d’installation.',
    brew: 'macOS et Linux · Dépôt Homebrew de la version candidate. Vérifiez les prérequis de Homebrew pour votre système.',
    archives: 'Sur macOS ou Linux, comparez le SHA-256 de l’archive à la ligne du manifeste portant le même nom avant de l’extraire.',
    checksums: 'Manifeste SHA-256',
    packages: 'Paquets Debian',
    apt: 'Sur Debian ou Ubuntu, vérifiez le paquet .deb correspondant dans le manifeste, puis installez-le avec APT. Exemple pour ARM64.',
    build: 'Compiler les sources',
    clone: 'Avec Git et Go 1.26.0 ou ultérieur, clonez le tag',
    verify: 'Compilez depuis le dépôt, puis lancez ./clisati --version. Le binaire indique dev et le SHA Git si disponible.',
    instructions: 'Guide de compilation',
    go: 'Utilisez Go 1.26.0 ou ultérieur et ajoutez le répertoire des binaires Go au PATH.',
    start: 'Commencer votre première séance',
    launch: 'Vérifiez la version, puis lancez Clisati. Utilisez train pour le mode texte. Après compilation, lancez ./clisati depuis le dépôt.',
    release: 'Consulter la version RC2',
  },
  faq: {
    heading: 'Questions fréquentes',
    help: 'Consulter l’aide du Wiki',
    items: {
      network: {
        title: 'Faut-il une connexion pour s’entraîner ?',
        text: 'Une fois Clisati installé, tous les exercices fonctionnent hors ligne.',
      },
      account: {
        title: 'Faut-il créer un compte ?',
        text: 'Non. Lancez une séance dans votre terminal. Vos résultats restent sur cet ordinateur.',
      },
      go: {
        title: 'Faut-il installer Go ?',
        text: 'Uniquement pour go install ou la compilation. Homebrew, les archives et les paquets Debian fournissent un binaire compilé.',
      },
      tools: {
        title: 'Dois-je installer les outils étudiés ?',
        text: 'Non. Clisati vérifie votre réponse sans exécuter la commande. Aucun utilitaire étudié ni shell particulier n’est requis.',
      },
      keys: {
        title: 'Mon terminal transmettra-t-il les raccourcis ?',
        text: 'Une combinaison interceptée par le système ou le terminal ne parvient pas à Clisati. Vous pouvez toujours pratiquer les commandes avec clisati train.',
      },
      storage: {
        title: 'Où Clisati enregistre-t-il ma progression ?',
        text: 'Par défaut, une nouvelle installation utilise ~/.local/share/clisati/progress.json. Un chemin absolu dans XDG_DATA_HOME remplace ~/.local/share. Si seul l’ancien dossier cli-drill existe, Clisati continue de l’utiliser.',
      },
    },
  },
  resources: {
    heading: 'Poursuivre votre apprentissage ou contribuer',
    docs: 'Retrouvez les premiers pas, les modes d’entraînement et les conseils de dépannage.',
    english: 'Wiki en anglais',
    french: 'Wiki en français',
    project: 'Projet',
    follow: 'Suivez les versions et les prochaines étapes du projet.',
    source: 'Dépôt du code source',
    history: 'Historique des versions',
    roadmap: 'Feuille de route',
    community: 'Communauté',
    help: 'Signalez un problème, proposez une modification ou signalez une faille de sécurité.',
    issues: 'Tickets GitHub',
    contribute: 'Guide de contribution',
    security: 'Signaler une faille',
    name: 'Clisati associe CLI (interface en ligne de commande) au mot pāli sati, qui évoque l’attention, la mémoire et le rappel.',
    author: 'Un logiciel libre de',
  },
} satisfies Dictionary

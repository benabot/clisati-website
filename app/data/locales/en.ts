import type { Dictionary } from './types'

export const en = {
  accessibility: {
    skipToContent: 'Skip to content',
    languageSelector: 'Language',
    primaryNavigation: 'Main navigation',
    footerNavigation: 'Footer navigation',
  },

  theme: {
    label: 'Theme',
    system: 'System',
    light: 'Light',
    dark: 'Dark',
  },

  navigation: {
    curriculum: 'Curriculum',
    home: 'Home',
    privacy: 'Privacy policy',
    install: 'Install',
    documentation: 'Documentation',
    github: 'GitHub',
  },

  footer: {
    author: 'Created by',
    license: 'MIT license',
    releaseCandidate: 'Release candidate',
    stableRelease: 'Stable release',
  },

  home: {
    title: 'Clisati — Make your terminal second nature',
    description: 'Practise terminal commands and keyboard shortcuts offline on macOS and Linux. Clisati checks your answers without running them.',
    tagline: 'Make your terminal second nature.',
    hero: {
      platforms: 'macOS and Linux · English and French',
      description: 'Practise commands and shortcuts in your own terminal. Clisati checks and explains your typed answers without running them.',
      installAction: 'Install Clisati',
      demoAction: 'See the demos',
      stats: '446 bilingual exercises · 13 chapters · 3 levels',
      benefits: 'Open source · Practise offline after installation',
      screenshotAlt: 'Clisati main menu with Start training selected above chapters, keyboard shortcuts, progress and preferences.',
      caption: 'Choose Start training to begin. In the first exercise, pwd prints the current directory without changing it.',
      credit: 'RC2 screenshot · interface in English',
      full: 'Open full-size screenshot',
    },
  },

  privacy: {
    title: 'Privacy policy — Clisati',
    description:
      'Privacy information for Clisati and its website.',
    heading: 'Privacy policy',
  },

  demos: {
    heading: 'See Clisati in action',
    introduction: 'Three recorded examples from the release candidate. The terminal interface is in English.',
    stop: 'Close demo',
    openAnimation: 'Open GIF',
    transcriptLabel: 'Text walkthrough',
    items: {
      exercise: {
        play: 'Play first session',
        title: 'First terminal session',
        description: 'Follow a short session from the menu through two exercises. Read the feedback for pwd, then try ls.',
        screenshotAlt: 'Clisati accepts pwd and explains why it leaves the current directory unchanged.',
        transcript: 'Select Start training and open Unix first steps. Type pwd to display the working directory. After the explanation, press Enter to continue and use ls to list the directory contents.',
      },
      shortcut: {
        play: 'Play shortcut capture',
        title: 'Live shortcut capture',
        description: 'The terminal sends Ctrl+B. With standard Emacs bindings it moves back one character in Readline or Zsh’s line editor.',
        screenshotAlt: 'Clisati reports “Received: Ctrl+B” and marks the shortcut correct.',
        transcript: 'Open Keyboard shortcuts. When asked to move back one character, hold Ctrl and press B. Clisati displays the keys it received, then explains the movement.',
      },
      progress: {
        play: 'Play progress demo',
        title: 'Review your progress',
        description: 'See a corrected answer, then compare progress in one chapter with your overall history on this machine.',
        screenshotAlt: 'Beginner progress shows four acquired exercises out of 100 eligible and three chapters practised overall.',
        transcript: 'Type grep timeout api.log to find lines containing timeout. Read the correction and check the chapter totals. My progress separates exercises available at the current settings from all past results.',
      },
    },
  },
  method: {
    heading: 'Learn the terminal by doing.',
    intro: 'Practise a small task, read the explanation, then build recall through review.',
    practice: {
      title: 'Practise',
      text: 'Type a command for a simulated task, answer a quiz or press a shortcut your terminal can forward.',
    },
    explain: {
      title: 'Understand',
      text: 'Check your answer against the explanation. In the quiz, Space moves forward one screen in less with the default keys.',
    },
    review: {
      title: 'Review',
      text: 'Learn focuses on exercises you haven’t mastered. Review shuffles exercises eligible for your difficulty level and enabled modules.',
    },
    quiz: 'See an example quiz',
    shortcut: 'With standard Emacs bindings, Ctrl+B moves the cursor one character back.',
  },
  curriculum: {
    heading: 'Build skills you use in the terminal',
    intro: '446 bilingual exercises across 13 chapters, from beginner through intermediate to advanced.',
    shell: {
      title: 'Unix & Shell Fundamentals',
      count: '9 chapters · 325 exercises',
      text: 'Navigate directories, set permissions, search files, connect commands with pipes and practise Git essentials.',
      link: 'See all 13 chapters',
    },
    keys: {
      title: 'Keyboard Shortcuts',
      count: '1 chapter · 31 exercises',
      text: 'Move through a line, edit a command and recall history in compatible Bash and Zsh setups.',
      link: 'Open chapter list screenshot',
    },
    tools: {
      title: 'Modern CLI & macOS',
      count: '3 chapters · 90 exercises',
      text: 'Explore modern command-line tools through simulations. You can practise without installing the utilities themselves.',
      link: 'Open preferences screenshot',
    },
  },
  compatibility: {
    heading: 'Find the build for your machine',
    intro: 'Check your operating system and CPU before picking an installation channel.',
    mac: 'Apple silicon (ARM64) or Intel (AMD64).',
    linux: 'ARM64 or AMD64. Debian packages are available for Debian and Ubuntu.',
    keys: 'Shortcut capture depends on the keys your terminal forwards. For text practice, start with',
    link: 'Read the compatibility matrix',
  },
  local: {
    heading: 'Your practice stays on your machine',
    offline: {
      title: 'Offline after install',
      text: 'The lessons are built in. You need internet access for downloads and external documentation.',
    },
    progress: {
      title: 'Progress stays local',
      text: 'Clisati saves your progress and preferences on this machine. It uses no account or telemetry.',
    },
    theme: {
      title: 'Website theme',
      text: 'The site follows your system. Only an explicit light or dark choice is saved in this browser.',
    },
  },
  install: {
    goTitle: 'Go install',
    heading: 'Install Clisati',
    intro: 'Choose one of the public installation channels.',
    brew: 'macOS and Linux · Candidate tap. Check Homebrew’s platform requirements first.',
    archives: 'On macOS or Linux, compare the archive’s SHA-256 with the line for its filename in the manifest before extracting it.',
    checksums: 'SHA-256 manifest',
    packages: 'Debian packages',
    apt: 'On Debian or Ubuntu, verify the matching .deb against the manifest and install it locally with APT. Example for ARM64.',
    build: 'Build from source',
    clone: 'With Git and Go 1.26.0 or later, clone the tag',
    verify: 'From the checkout, build and run ./clisati --version. A direct build reports dev and the Git SHA when available.',
    instructions: 'Source build instructions',
    go: 'Use Go 1.26.0 or later and put your Go binary directory on PATH.',
    start: 'Start your first session',
    launch: 'Check the version, then start Clisati. Use train for text mode. For a source build, run ./clisati from the checkout.',
    release: 'Open the RC2 release',
  },
  faq: {
    heading: 'Frequently asked questions',
    help: 'More help in the Wiki',
    items: {
      network: {
        title: 'Does practice require internet access?',
        text: 'Once installed, Clisati runs its exercises offline.',
      },
      account: {
        title: 'Do I need an account?',
        text: 'No. Start a session directly in your terminal. Your results stay on this machine.',
      },
      go: {
        title: 'Do I need Go?',
        text: 'Only for go install or a source build. Homebrew, archives and Debian packages include a compiled binary.',
      },
      tools: {
        title: 'Do I need the tools taught in the lessons?',
        text: 'No. Clisati checks the text you enter without running the command, so the utilities and any particular shell are optional.',
      },
      keys: {
        title: 'Will shortcut capture work in my terminal?',
        text: 'A shortcut intercepted by your system or terminal never reaches Clisati. You can still practise commands with clisati train.',
      },
      storage: {
        title: 'Where does Clisati store progress?',
        text: 'New installations use ~/.local/share/clisati/progress.json by default. An absolute XDG_DATA_HOME replaces ~/.local/share. If only the older cli-drill directory exists, Clisati keeps using it.',
      },
    },
  },
  resources: {
    heading: 'Keep learning, or help build Clisati',
    docs: 'Find first steps, training modes and troubleshooting.',
    english: 'Wiki in English',
    french: 'Wiki in French',
    project: 'Project',
    follow: 'Follow releases and the project roadmap.',
    source: 'Source repository',
    history: 'Release history',
    roadmap: 'Roadmap',
    community: 'Community',
    help: 'Report an issue, propose a change or report a security concern.',
    issues: 'Issues',
    contribute: 'Contributing guide',
    security: 'Security reporting',
    name: 'Clisati combines CLI (command line interface) with the Pāli word sati, which evokes attention, memory and recall.',
    author: 'An open source project by',
  },
} satisfies Dictionary

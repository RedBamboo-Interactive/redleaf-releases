// Languages of the public site, and every string of the page chrome (header, footer, navigation,
// pagers, scripts). Page bodies are translated as whole files: site/pages/<locale>/ mirrors
// site/pages/en/ path for path, and the path is what links a page to its translations.
//
// Adding a language: add it to `locales`, add its `strings` (every key in `en`), then translate
// pages into site/pages/<code>/. Missing pages fall back to English with a notice, and the build
// lists them.

export const SITE_URL = "https://redbamboo-interactive.github.io/redleaf-releases/";

/** The first locale is the default: it is served at the site root, the others under /<code>/. */
export const locales = [
  { code: "en", name: "English", og: "en_GB" },
  { code: "fr", name: "Français", og: "fr_FR" },
];
export const defaultLocale = locales[0].code;
export const localePrefix = (code) => (code === defaultLocale ? "" : `${code}/`);

const en = {
  skip: "Skip to content",
  homeLabel: "RedLeaf home",
  navLabel: "Site",
  nav: { product: "Product", cookbook: "Cookbook", docs: "Docs", download: "Download" },
  discordLabel: "Join the Leaf Discord",
  githubLabel: "RedLeaf Releases on GitHub",
  language: "Language",
  darkTheme: "Dark theme",
  footer: {
    tagline: "A local home for AI agents, their conversations, their code sessions and their memory. Made by RedBamboo Interactive.",
    product: "Product", download: "Download", cookbook: "Cookbook", docs: "Documentation", releases: "Release history",
    community: "Community", discord: "Leaf Discord", github: "GitHub", vulnerability: "Report a vulnerability",
    legal: "Legal", usageNotice: "Usage statistics notice", copyright: "© 2026 RedBamboo Interactive", version: "Nightly preview",
  },
  legal: { privacy: "Privacy", terms: "Terms of use", notice: "Legal notice", security: "Security", usage: "Usage statistics", navLabel: "Legal pages" },
  videos: {
    "talking-to-nova": { title: "Talking to Nova", summary: "A first real conversation: plain words in, a plan out, every step shown as it happens, approval before anything risky, and everything one discussion can lead to." },
    "nova-workspace": { title: "Nova's workspace", summary: "Where an AI's memory actually lives, and how you fix it when it's wrong: pages you can read in RedLeaf or open as files on your disk, with every change kept in their history." },
    "your-workspace": { title: "Your own workspace", summary: "A project of your own for your files, separate from Nova's memory: pages in RedLeaf and a real folder on your disk, sorted with Nova's help." },
    projects: { title: "Projects and planning", summary: "A plan saved as a page in your project, a reminder Nova owns, and what really runs when it fires: a schedule, a workflow and a job." },
    "while-away": { title: "While you're away", summary: "Checks that run on your computer, a weekly sales summary, and a heartbeat that catches a promise and drafts the quote, without ever sending it for you." },
    "teaching-skills": { title: "Teaching me how you work", summary: "A meeting write-up shown once and turned into a skill that two agents share, plus protocols for the short rules every agent follows." },
    "what-i-can-reach": { title: "What I can reach", summary: "An extension from the Marketplace that reaches the meeting room, a cover from a provider on your graphics card, and the signed local API every call goes through." },
    "your-own-agents": { title: "Your own agents", summary: "A second agent built from the same parts as Nova, with its own workspace and access level, a shared skill, and work passed between them." },
    "choosing-your-ai": { title: "Choosing your AI", summary: "A provider and a quality tier for each agent, a local model for the payroll files that must never leave, and what every job cost." },
    "create-on-your-gpu": { title: "Create on your own GPU", summary: "A launch kit from one discussion: covers, a voice-over and a jingle rendered on your own graphics card, each with the recipe to make it again." },
    "handing-to-code": { title: "Handing work to Code", summary: "A bug report handed to a Code session on its own branch, tests and a pull request, a review, and nothing merged until you approve." },
    "just-ask": { title: "Just ask", summary: "Five plain requests typed in the chat: a skill, a new agent, what's installed and running it, an automation, and a job no button does." },
    "making-a-game": { title: "Making a game", summary: "Mossbound, from the first conversation to a first playable: a design document, concept art, a task board, a theme, then a Code session building on tested foundations." },
    "vertical-slice": { title: "From first playable to vertical slice", summary: "Mossbound grows into a vertical slice: a definition of done, GitHub and CI, four Code sessions on their own branches, reviewed pull requests, and a boss rebuilt from your feedback." },
  },
  fieldGuides: {
    magenta: { title: "Where's the magenta?", summary: "The small squares under every reply, and what the magenta ones mean: a delegation to Code, a note to another discussion, a job on your graphics card, and Orchestrated keeping a long task moving." },
    "where-are-you": { title: "Where are you?", summary: "A train journey through six stops of working with AI, from asking a question to letting it take initiative: what it decides at each stop, what you check, and your next step." },
    "one-or-many": { title: "One or many?", summary: "One assistant who does everything, or a town of agents with their own names and jobs: the same week set up both ways, with initiative toward a shared goal. Both are first-class; the choice is yours." },
    "where-does-it-run": { title: "Where does it run?", summary: "The server, nodes and devices, and who connects to whom: where each job runs, where your data lives, what’s encrypted, and how to add a node of your own." },
    "whats-on-the-menu": { title: "What’s on the menu?", summary: "Every time Nova answers you, an AI model does the thinking behind her, and there are dozens to choose from, at very different prices. Who makes the models and which ones anyone can download; what’s inside one, from tokens to the context window; how they’re tested, where your data goes, what you pay, and what the harness around the model does; then how to choose, and the habits that make any model better and cheaper." },
  },
  cookbook: { navLabel: "Cookbook", overview: "Overview", groups: { videos: "Videos", fieldGuides: "Field guides", personal: "For you", work: "For work" }, seriesIntro: "Short episodes, best watched in order: how to do it, then what happens underneath.", fieldGuide: "Field guide", fieldGuidesIntro: "Standalone guides outside the numbered series. Each stands on its own: watch them any time, in any order.", startHere: "Start here", episode: "Episode", soon: "Coming soon", play: "Play the video", seeHow: "See how", pagerLabel: "More use cases", ready: "Ready?", download: "Download RedLeaf" },
  docsChrome: { navLabel: "Documentation", pagerLabel: "More documentation", ideas: "Ideas", browseCookbook: "Browse the cookbook" },
  pager: { previous: "Previous", next: "Next" },
  untranslated: "",
  suggest: { text: "This site is also available in English.", action: "Switch to English", dismiss: "Dismiss" },
  recipes: {
    build: { title: "Build", headline: "Your game, app or website, with Nova", summary: "Say what the project needs next. Nova runs the work in parallel coding sessions, merges what works and keeps the roadmap." },
    create: { title: "Create", headline: "Images, voices and sound on your own GPU", summary: "Cover art, characters, narration and music, generated from a conversation and kept with the project." },
    organize: { title: "Organize", headline: "A memory you can open and edit", summary: "Notes, decisions and documents become pages in the agent's workspace, and a real folder on your disk." },
    plan: { title: "Plan", headline: "From a vague idea to a plan that holds", summary: "Trips, launches and busy weeks: think it through together, then keep the plan where both of you can find it." },
    automate: { title: "Automate", headline: "Things that happen while you're away", summary: "Heartbeats and schedules check on builds, inboxes and deadlines, and tell you only what changed." },
    learn: { title: "Learn", headline: "Agents with a personality and a purpose", summary: "Create a tutor, a coach or a sparring partner with its own voice, skills and memory of your progress." },
    ship: { title: "Ship", headline: "From a bug report to a reviewed pull request", summary: "Hand an issue to Auto Tackle. It works on its own branch, runs the tests and opens a pull request for you to approve and merge." },
    support: { title: "Support", headline: "A community that gets answers, even at night", summary: "Nova answers questions on your Discord server, files the bugs people report, and sends you only what needs you." },
    inbox: { title: "Inbox", headline: "Monday's inbox, sorted before your coffee", summary: "Nova reads your Gmail, sorts what came in and drafts the replies. You read them and send them yourself." },
    report: { title: "Report", headline: "The weekly numbers, written up and flagged", summary: "A schedule turns an export into a one-page report every Monday and tells you when something moved." },
    customers: { title: "Customers", headline: "Walk into every call already briefed", summary: "Keep your accounts in Database. Nova briefs you before a meeting and updates the account after it." },
    sprints: { title: "Sprints", headline: "A sprint board that keeps up with the team", summary: "Tickets on a board in Workspace. Nova runs the standup, moves the cards and flags what is at risk." },
  },
  docGroups: { start: "Get started", everyday: "Everyday use", further: "Going further", help: "Help" },
  docTitles: {
    "": "Overview", "install-windows": "Install on Windows", "install-linux": "Install on Linux", "first-run": "Set up RedLeaf",
    "first-conversation": "Your first conversation", chat: "Discussions and step squares", voice: "Voice and Float Nova",
    agents: "Nova and your own agents", memory: "Memory and the workspace", code: "Coding sessions",
    branches: "Branches and parallel work", create: "Images, voices and music", automations: "Schedules and the heartbeat",
    providers: "AI providers and local models", "access-levels": "Access levels", skills: "Skills and protocols",
    extensions: "Extensions", database: "Database and views", "remote-access": "Remote access", backups: "Backups",
    updates: "Updates", api: "The local API", troubleshooting: "Troubleshooting and Doctor", shortcuts: "Keyboard shortcuts",
    uninstall: "Uninstall and your data",
  },
  // Strings site.js sets at run time. {name} placeholders are filled in by the script.
  runtime: {
    download: "Download {channel}",
    published: "{channel} · {platform} · Published {date}",
    unavailable: "Download temporarily unavailable",
    unavailableNote: "The signed release feed could not be reached. No unverified fallback is offered.",
    linuxUnavailable: "Linux download not available yet",
    linuxUnavailableNote: "The signed Linux release feed could not be reached. No unverified fallback is offered.",
    linuxNotPublished: "The Linux release is not published yet.",
    serverPlatform: "Linux server",
    serverUnavailable: "Could not load the server installer. Try again later.",
    tryLater: "Try again later",
    showHash: "Show SHA-256", hideHash: "Hide SHA-256",
    copy: "Copy", copied: "Copied", pressCopy: "Press Ctrl+C",
    footerWindows: "RedLeaf Setup {version} · {channel}", footerLinux: "RedLeaf {version} for Linux · {channel}", footerDefault: "Nightly preview",
    pauseDemo: "Pause demo", playDemo: "Play demo",
  },
};

const fr = {
  skip: "Aller au contenu",
  homeLabel: "Accueil RedLeaf",
  navLabel: "Site",
  nav: { product: "Produit", cookbook: "Cas d’usage", docs: "Documentation", download: "Télécharger" },
  discordLabel: "Rejoindre le Discord de Leaf",
  githubLabel: "RedLeaf Releases sur GitHub",
  language: "Langue",
  darkTheme: "Thème sombre",
  footer: {
    tagline: "Un foyer local pour vos agents IA, leurs conversations, leurs sessions de code et leur mémoire. Conçu par RedBamboo Interactive.",
    product: "Produit", download: "Télécharger", cookbook: "Cas d’usage", docs: "Documentation", releases: "Historique des versions",
    community: "Communauté", discord: "Discord de Leaf", github: "GitHub", vulnerability: "Signaler une vulnérabilité",
    legal: "Juridique", usageNotice: "Notice des statistiques d’utilisation", copyright: "© 2026 RedBamboo Interactive", version: "Préversion Nightly",
  },
  legal: { privacy: "Confidentialité", terms: "Conditions d’utilisation", notice: "Mentions légales", security: "Sécurité", usage: "Statistiques d’utilisation", navLabel: "Pages juridiques" },
  videos: {
    "talking-to-nova": { title: "Parler à Nova", summary: "Une première vraie conversation : vos mots, un plan en retour, chaque étape affichée au moment où elle se fait, une autorisation avant toute action risquée, et tout ce qu’une discussion peut lancer." },
    "nova-workspace": { title: "L’espace de travail de Nova", summary: "Où vit vraiment la mémoire d’une IA, et comment la corriger quand elle se trompe : des pages que vous lisez dans RedLeaf ou ouvrez comme des fichiers sur votre disque, chaque modification gardée dans leur historique." },
    "your-workspace": { title: "Votre propre espace de travail", summary: "Un projet à vous pour vos fichiers, séparé de la mémoire de Nova : des pages dans RedLeaf et un vrai dossier sur votre disque, rangés avec l’aide de Nova." },
    projects: { title: "Projets et planification", summary: "Un plan enregistré dans une page de votre projet, un rappel dont Nova s’occupe, et ce qui tourne vraiment quand il se déclenche : une planification, un workflow et un job." },
    "while-away": { title: "Pendant votre absence", summary: "Des vérifications qui tournent sur votre ordinateur, un résumé des ventes chaque semaine, et un heartbeat qui repère une promesse et prépare le devis, sans jamais l’envoyer à votre place." },
    "teaching-skills": { title: "M’apprendre votre façon de travailler", summary: "Un compte rendu de réunion montré une fois et transformé en skill que deux agents partagent, plus des protocoles pour les règles courtes que suivent tous les agents." },
    "what-i-can-reach": { title: "Ce que je peux atteindre", summary: "Une extension du Marketplace qui atteint la salle de réunion, une couverture créée par un fournisseur sur votre carte graphique, et l’API locale signée par laquelle passe chaque appel." },
    "your-own-agents": { title: "Vos propres agents", summary: "Un deuxième agent construit avec les mêmes pièces que Nova, avec son propre espace de travail et son niveau d’accès, un skill partagé, et du travail qui passe de l’un à l’autre." },
    "choosing-your-ai": { title: "Choisir votre IA", summary: "Un fournisseur et un niveau de qualité pour chaque agent, un modèle local pour les fichiers de paie qui ne doivent jamais sortir, et ce qu’a coûté chaque job." },
    "create-on-your-gpu": { title: "Créer sur votre propre GPU", summary: "Un kit de lancement depuis une seule discussion : des couvertures, une voix off et un jingle générés sur votre propre carte graphique, chacun avec la recette pour le refaire." },
    "handing-to-code": { title: "Confier le travail à Code", summary: "Un rapport de bug confié à une session Code sur sa propre branche, des tests et une pull request, une relecture, et rien de fusionné sans votre accord." },
    "just-ask": { title: "Demandez, tout simplement", summary: "Cinq demandes en mots simples, tapées dans le chat : un skill, un nouvel agent, ce qui est installé et le lancer, une automatisation, et un travail qu’aucun bouton ne fait." },
    "making-a-game": { title: "Faire un jeu", summary: "Mossbound, de la première conversation à une première version jouable : un document de conception, des concepts visuels, un tableau de tâches, un thème, puis une session Code qui construit sur des fondations testées." },
    "vertical-slice": { title: "De la première version jouable à la tranche verticale", summary: "Mossbound devient une tranche verticale : une définition de « terminé », GitHub et l’intégration continue, quatre sessions Code sur leurs propres branches, des pull requests relues, et un boss repris à partir de vos retours." },
  },
  fieldGuides: {
    magenta: { title: "Où est le magenta ?", summary: "Les petits carrés sous chaque réponse, et ce que veulent dire les magenta : une délégation à Code, une note à une autre discussion, un job sur votre carte graphique, et le mode Orchestrated qui fait avancer une longue tâche." },
    "where-are-you": { title: "Où en êtes-vous ?", summary: "Un voyage en train en six arrêts dans le travail avec l’IA, de la simple question jusqu’à l’initiative : ce qu’elle décide à chaque arrêt, ce que vous vérifiez, et votre prochaine étape." },
    "one-or-many": { title: "Un ou plusieurs ?", summary: "Un seul assistant qui fait tout, ou une ville d’agents avec chacun son nom et son travail : la même semaine organisée des deux façons, avec des initiatives vers un but commun. Les deux ont toute leur place ; le choix vous appartient." },
    "where-does-it-run": { title: "Où ça tourne ?", summary: "Le serveur, les nœuds et les appareils, et qui se connecte à qui : où tourne chaque travail, où vivent vos données, ce qui est chiffré, et comment ajouter votre propre nœud." },
    "whats-on-the-menu": { title: "Qu’y a-t-il au menu ?", summary: "Chaque fois que Nova vous répond, un modèle d’IA réfléchit derrière elle, et il y en a des dizaines au choix, à des prix très différents. Qui fabrique les modèles et lesquels tout le monde peut télécharger ; ce qu’il y a dedans, des tokens à la fenêtre de contexte ; comment on les teste, où vont vos données, ce que vous payez et ce que fait le harnais autour du modèle ; puis comment choisir, et les habitudes qui rendent n’importe quel modèle meilleur et moins cher." },
  },
  cookbook: { navLabel: "Cas d’usage", overview: "Vue d’ensemble", groups: { videos: "Vidéos", fieldGuides: "Guides hors série", personal: "Pour vous", work: "Pour le travail" }, seriesIntro: "Des épisodes courts, à voir dans l’ordre : comment faire, puis ce qui se passe en dessous. En anglais.", fieldGuide: "Hors série", fieldGuidesIntro: "Des guides indépendants, en dehors de la série numérotée. Chacun se suffit à lui-même : regardez-les quand vous voulez, dans l’ordre que vous voulez. En anglais, avec sous-titres français.", startHere: "Commencez ici", episode: "Épisode", soon: "Bientôt", play: "Lancer la vidéo", seeHow: "Voir comment", pagerLabel: "Autres cas d’usage", ready: "Prêt ?", download: "Télécharger RedLeaf" },
  docsChrome: { navLabel: "Documentation", pagerLabel: "Suite de la documentation", ideas: "Idées", browseCookbook: "Parcourir les cas d’usage" },
  pager: { previous: "Précédent", next: "Suivant" },
  untranslated: "Cette page n’est pas encore traduite : voici la version anglaise.",
  suggest: { text: "Ce site existe aussi en français.", action: "Passer au français", dismiss: "Fermer" },
  recipes: {
    build: { title: "Construire", headline: "Votre jeu, votre appli ou votre site, avec Nova", summary: "Dites ce dont le projet a besoin. Nova répartit le travail entre des sessions de code en parallèle, intègre ce qui marche et tient la feuille de route." },
    create: { title: "Créer", headline: "Images, voix et son sur votre propre GPU", summary: "Illustrations, personnages, narration et musique, générés au fil d’une conversation et rangés avec le projet." },
    organize: { title: "Organiser", headline: "Une mémoire que vous pouvez ouvrir et modifier", summary: "Notes, décisions et documents deviennent des pages dans l’espace de travail de l’agent, et un vrai dossier sur votre disque." },
    plan: { title: "Planifier", headline: "D’une idée vague à un plan qui tient", summary: "Voyages, lancements, semaines chargées : réfléchissez-y ensemble, puis gardez le plan là où vous le retrouverez tous les deux." },
    automate: { title: "Automatiser", headline: "Ce qui se passe pendant votre absence", summary: "Heartbeats et planifications surveillent builds, boîtes de réception et échéances, et ne vous signalent que ce qui a changé." },
    learn: { title: "Apprendre", headline: "Des agents avec une personnalité et un but", summary: "Créez un professeur, un coach ou un partenaire d’entraînement, avec sa voix, ses skills et la mémoire de vos progrès." },
    ship: { title: "Livrer", headline: "D’un bug signalé à une pull request relue", summary: "Confiez une issue à Auto Tackle. Il travaille sur sa propre branche, lance les tests et ouvre une pull request que vous approuvez et fusionnez." },
    support: { title: "Communauté", headline: "Une communauté qui a ses réponses, même la nuit", summary: "Nova répond aux questions sur votre serveur Discord, consigne les bugs signalés et ne vous transmet que ce qui a besoin de vous." },
    inbox: { title: "Boîte mail", headline: "La boîte du lundi, triée avant le café", summary: "Nova lit votre Gmail, trie ce qui est arrivé et prépare les réponses. Vous les relisez et les envoyez vous-même." },
    report: { title: "Rapports", headline: "Les chiffres de la semaine, rédigés et commentés", summary: "Une planification transforme un export en rapport d’une page chaque lundi, et vous prévient quand quelque chose bouge." },
    customers: { title: "Clients", headline: "Chaque rendez-vous client, déjà préparé", summary: "Gardez vos comptes dans Database. Nova fait le point avant un rendez-vous et met le compte à jour après." },
    sprints: { title: "Sprints", headline: "Un tableau de sprint qui suit l’équipe", summary: "Des tickets sur un tableau dans Workspace. Nova anime le standup, déplace les cartes et signale ce qui est en danger." },
  },
  docGroups: { start: "Premiers pas", everyday: "Au quotidien", further: "Pour aller plus loin", help: "Aide" },
  docTitles: {
    "": "Vue d’ensemble", "install-windows": "Installer sur Windows", "install-linux": "Installer sur Linux", "first-run": "Configurer RedLeaf",
    "first-conversation": "Votre première conversation", chat: "Discussions et carrés d’étapes", voice: "Voix et Float Nova",
    agents: "Nova et vos propres agents", memory: "Mémoire et espace de travail", code: "Sessions de code",
    branches: "Branches et travail en parallèle", create: "Images, voix et musique", automations: "Planifications et heartbeat",
    providers: "Fournisseurs d’IA et modèles locaux", "access-levels": "Niveaux d’accès", skills: "Skills et protocoles",
    extensions: "Extensions", database: "Base de données et vues", "remote-access": "Accès à distance", backups: "Sauvegardes",
    updates: "Mises à jour", api: "L’API locale", troubleshooting: "Dépannage et Doctor", shortcuts: "Raccourcis clavier",
    uninstall: "Désinstaller et vos données",
  },
  runtime: {
    download: "Télécharger la version {channel}",
    published: "{channel} · {platform} · Publiée le {date}",
    unavailable: "Téléchargement momentanément indisponible",
    unavailableNote: "Le flux de versions signé est injoignable. Aucune alternative non vérifiée n’est proposée.",
    linuxUnavailable: "Téléchargement Linux pas encore disponible",
    linuxUnavailableNote: "Le flux de versions Linux signé est injoignable. Aucune alternative non vérifiée n’est proposée.",
    linuxNotPublished: "La version Linux n’est pas encore publiée.",
    serverPlatform: "Serveur Linux",
    serverUnavailable: "Impossible de charger l’installateur pour serveur. Réessayez plus tard.",
    tryLater: "Réessayez plus tard",
    showHash: "Afficher le SHA-256", hideHash: "Masquer le SHA-256",
    copy: "Copier", copied: "Copié", pressCopy: "Appuyez sur Ctrl+C",
    footerWindows: "RedLeaf Setup {version} · {channel}", footerLinux: "RedLeaf {version} pour Linux · {channel}", footerDefault: "Préversion Nightly",
    pauseDemo: "Mettre la démo en pause", playDemo: "Lire la démo",
  },
};

export const strings = { en, fr };

/** Fails the build when a locale misses a key the default locale has, so no chrome string ships untranslated. */
export function checkStrings() {
  const missing = [];
  const walk = (ref, other, where) => {
    for (const [key, value] of Object.entries(ref)) {
      const path = where ? `${where}.${key}` : key;
      if (!(key in other)) missing.push(path);
      else if (value && typeof value === "object") walk(value, other[key], path);
    }
  };
  for (const { code } of locales.slice(1)) walk(en, strings[code], code);
  if (missing.length) throw new Error(`Missing chrome strings: ${missing.join(", ")}`);
}

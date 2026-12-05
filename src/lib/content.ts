export type Locale = "en" | "fr";

export const links = {
  github: "https://github.com/mibienpanjoe",
  x: "https://x.com/mibienpan26",
  email: "mailto:parejoseph00@gmail.com",
};

export type Project = {
  id: string;
  name: string;
  tech: string[];
  github: string;
  live?: string;
  image?: string;
  gradient: string;
  description: Record<Locale, string>;
};

export const projects: Project[] = [
  {
    id: "jex",
    name: "jex",
    tech: ["Go", "TypeScript", "Next.js", "PostgreSQL", "Docker"],
    github: "https://github.com/mibienpanjoe/jex",
    live: "https://site-henna-rho-78.vercel.app",
    image: "/images/projects/jex.jpg",
    gradient: "from-amber-500/60 via-orange-600/40 to-neutral-900",
    description: {
      en: "Open-source, self-hostable secrets manager for developer teams: Go CLI, TypeScript API and a Next.js dashboard over an encrypted, versioned vault with a full audit trail. One-command deploy via Docker Compose.",
      fr: "Gestionnaire de secrets open source et auto-hébergeable pour équipes de développeurs : CLI en Go, API TypeScript et dashboard Next.js sur un coffre chiffré et versionné avec journal d'audit complet. Déploiement en une commande via Docker Compose.",
    },
  },
  {
    id: "gitread",
    name: "Gitread",
    tech: ["Python", "FastAPI", "Next.js", "Redis", "AI"],
    github: "https://github.com/mibienpanjoe/gitread",
    live: "https://gitread-beta.vercel.app",
    image: "/images/projects/gitread.png",
    gradient: "from-cyan-500/60 via-teal-600/40 to-neutral-900",
    description: {
      en: "AI-powered web app that turns a public GitHub profile into a structured developer profile for recruiters, with language charts, activity heatmaps and skill analysis. Compares your profile with job descriptions to highlight matching skills and gaps.",
      fr: "Application web qui transforme un profil GitHub public en profil développeur structuré pour les recruteurs, avec graphiques de langages, calendrier d’activité et analyse des compétences par IA. Compare votre profil aux offres d’emploi pour identifier les compétences correspondantes et les écarts.",
    },
  },
  {
    id: "legalbridge",
    name: "LegalBridge",
    tech: ["Go", "RAG", "Embeddings"],
    github: "https://github.com/mibienpanjoe/LegalBridge",
    live: "https://legal-bridge-eight.vercel.app",
    image: "/images/projects/legalbridge.jpg",
    gradient: "from-sky-500/60 via-blue-600/40 to-neutral-900",
    description: {
      en: "Retrieval-Augmented Generation system for legal documents: upload legal PDFs and ask questions in plain language, answers grounded in the source text.",
      fr: "Système RAG pour documents juridiques : chargez des PDF légaux et posez vos questions en langage courant, avec des réponses ancrées dans le texte source.",
    },
  },
  {
    id: "lyn",
    name: "Lyn",
    tech: ["Rust", "Tauri", "Svelte", "SQLite"],
    github: "https://github.com/mibienpanjoe/lyn",
    image: "/images/projects/lyn.jpg",
    gradient: "from-emerald-500/60 via-teal-600/40 to-neutral-900",
    description: {
      en: "Local-first desktop app for developers that captures notes, screenshots and voice memos without breaking flow. Associates captures with their project and Git branch, with a chronological library and local search. Core data stays on your machine.",
      fr: "Application de bureau pour développeurs qui capture notes, captures d’écran et mémos vocaux sans interrompre le travail. Associe chaque capture à son projet et à sa branche Git, avec une bibliothèque chronologique et une recherche locale. Les données restent sur votre machine.",
    },
  },
  {
    id: "genius",
    name: "genius",
    tech: ["Go", "Bubble Tea", "Vision Models", "RAG"],
    github: "https://github.com/mibienpanjoe/genius",
    image: "/images/projects/genius.png",
    gradient: "from-violet-500/60 via-purple-600/40 to-neutral-900",
    description: {
      en: "Terminal study environment in Go that turns lecture PDFs/PPTs into study guides, revision Q&A and interactive quizzes, with vision-model captioning that keeps figures and notation faithful.",
      fr: "Environnement d'étude en terminal écrit en Go qui transforme les PDF/PPT de cours en fiches, Q&R de révision et quiz interactifs, avec un sous-titrage par modèle de vision fidèle aux figures et notations.",
    },
  },
  {
    id: "self-driving-car",
    name: "Self-Driving-Car",
    tech: ["JavaScript", "Neural Networks"],
    github: "https://github.com/mibienpanjoe/Self-Driving-Car",
    live: "https://drivingcar.vercel.app",
    image: "/images/projects/self-driving-car.jpg",
    gradient: "from-yellow-500/60 via-amber-600/40 to-neutral-900",
    description: {
      en: "Autonomous-driving simulation built from scratch: ray-casting sensors feed a custom neural network, evolved by neuroevolution until the car learns to drive through traffic. Live network visualizer, no ML library.",
      fr: "Simulation de conduite autonome construite de zéro : des capteurs par lancer de rayons alimentent un réseau de neurones maison, entraîné par neuroévolution jusqu’à ce que la voiture apprenne à circuler dans le trafic. Visualisation du réseau en direct, sans bibliothèque de ML.",
    },
  },
];

type L = Record<Locale, string>;

export type ExperienceEntry = {
  id: string;
  org: string;
  role: L;
  team?: L;
  period: L;
  current?: boolean;
  points: L[];
  tech?: string[];
};

export const experience: ExperienceEntry[] = [
  {
    id: "skullvi",
    org: "Skullvi",
    role: { en: "Full-Stack Web Developer Intern", fr: "Stagiaire développeur web full-stack" },
    period: { en: "Nov 2026 — Mar 2027", fr: "Nov. 2026 — Mars 2027" },
    current: true,
    points: [
      {
        en: "Developing full-stack features for a French-language gamified e-learning platform (quizzes, courses, AI study assistant) serving students in francophone Africa.",
        fr: "Développement de fonctionnalités full-stack pour une plateforme d’e-learning gamifiée en français (quiz, cours, assistant d’étude IA) au service des étudiants d’Afrique francophone.",
      },
    ],
  },
  {
    id: "goai",
    org: "GO AI Corporation",
    role: { en: "Intern, Data Science, AI & IoT", fr: "Stagiaire, Data Science, IA & IoT" },
    team: { en: "Ouagadougou", fr: "Ouagadougou" },
    period: { en: "Jul — Sep 2026", fr: "Juil. — Sept. 2026" },
    points: [
      {
        en: "Built features for AfrikOpps, an opportunity-intelligence platform tracking jobs and public tenders across six African countries, with a WhatsApp AI agent.",
        fr: "Développement de fonctionnalités pour AfrikOpps, plateforme de veille qui suit offres d’emploi et appels d’offres publics dans six pays africains, avec un agent IA WhatsApp.",
      },
      {
        en: "Designed the business-consortium module and its Deal Room (document versioning, coverage matrix, conflict alerts) and a four-axis partner-compatibility score.",
        fr: "Conception du module de consortium d’entreprises et de sa Deal Room (versionnage de documents, matrice de couverture, alertes de conflit) et d’un score de compatibilité partenaire sur quatre axes.",
      },
      {
        en: "Reworked the delivery-tracking engine after a user-experience review.",
        fr: "Refonte du moteur de suivi des livrables après une revue de l’expérience utilisateur.",
      },
    ],
    tech: ["Python", "FastAPI", "PostgreSQL", "Next.js", "TypeScript", "pytest"],
  },
  {
    id: "matrix",
    org: "Matrix Programming Club, BIT",
    role: { en: "Member & Mentor", fr: "Membre & mentor" },
    period: { en: "Community", fr: "Communauté" },
    points: [
      {
        en: "Mentor younger students starting in programming, helping them choose what to learn and progress.",
        fr: "J’accompagne les étudiants qui débutent en programmation : choisir quoi apprendre et progresser.",
      },
    ],
  },
];

export type SkillGroup = {
  id: string;
  label: Record<Locale, string>;
  items: string[];
};

export const skillGroups: SkillGroup[] = [
  {
    id: "languages",
    label: { en: "Languages", fr: "Langages" },
    items: ["Python", "Go", "TypeScript", "Rust", "C", "Java"],
  },
  {
    id: "web",
    label: { en: "Development", fr: "Développement" },
    items: ["React", "Next.js", "Svelte", "Tauri", "Node.js", "Express", "FastAPI", "Gin"],
  },
  {
    id: "cli",
    label: { en: "CLI & TUI", fr: "CLI & TUI" },
    items: ["Cobra", "Bubble Tea", "Ratatui", "Terminal UX"],
  },
  {
    id: "data",
    label: { en: "Databases", fr: "Bases de données" },
    items: ["PostgreSQL", "pgvector", "MongoDB", "SQLite", "Redis"],
  },
  {
    id: "cloud",
    label: { en: "Cloud & DevOps", fr: "Cloud & DevOps" },
    items: ["Docker", "AWS", "CI/CD", "Terraform", "Linux", "Git & GitHub"],
  },
  {
    id: "vision",
    label: { en: "ML & Computer Vision", fr: "ML & vision par ordinateur" },
    items: ["PyTorch", "OpenCV", "scikit-image", "scikit-learn", "Gradio", "Object Detection", "Image Restoration", "Grad-CAM", "Calibration"],
  },
  {
    id: "ai",
    label: { en: "AI & Agents", fr: "IA & Agents" },
    items: ["Agentic Workflows", "Claude Code", "LangChain", "OpenAI API", "RAG", "Embeddings", "Vector Search", "AI Agents", "Prompt Engineering", "Neural Networks"],
  },
  {
    id: "data-analysis",
    label: { en: "Data", fr: "Données" },
    items: ["NumPy", "Pandas", "Data Cleaning"],
  },
];

export type Certification = {
  preview?: string;
  file?: string;
  verify?: string;
  name: Record<Locale, string>;
  issuer: string;
  date: Record<Locale, string>;
};

export const certifications: Certification[] = [
  {
    name: { en: "Understanding Machine Learning", fr: "Comprendre le machine learning" },
    issuer: "DataCamp",
    date: { en: "November 2026", fr: "Novembre 2026" },
  },
  {
    name: { en: "Understanding Artificial Intelligence", fr: "Comprendre l’intelligence artificielle" },
    issuer: "DataCamp",
    date: { en: "November 2026", fr: "Novembre 2026" },
  },
  {
    name: { en: "Learn AWS", fr: "Apprendre AWS" },
    file: "/certificates/bootdev-aws.png",
    issuer: "Boot.dev",
    date: { en: "September 2026", fr: "Septembre 2026" },
  },
  {
    name: { en: "Learn Docker", fr: "Apprendre Docker" },
    issuer: "Boot.dev",
    date: { en: "August 2026", fr: "Août 2026" },
    file: "/certificates/bootdev-docker.png",
  },
  {
    name: { en: "Learn Linux", fr: "Apprendre Linux" },
    issuer: "Boot.dev",
    date: { en: "August 2026", fr: "Août 2026" },
    file: "/certificates/bootdev-linux.png",
  },
  {
    name: {
      en: "Cloud Computing Fundamentals",
      fr: "Fondamentaux du cloud computing",
    },
    issuer: "Educative",
    file: "/certificates/educative-cloud.png",
    date: { en: "August 2026", fr: "Août 2026" },
  },
  {
    name: { en: "Claude Code in Action", fr: "Claude Code in Action" },
    file: "/certificates/claude-code.pdf",
    preview: "/certificates/claude-code-preview.png",
    verify: "https://verify.skilljar.com/c/k4ety3t79bf5",
    issuer: "Anthropic",
    date: { en: "March 2026", fr: "Mars 2026" },
  },
  {
    name: { en: "Introduction to Subagents", fr: "Introduction aux sous-agents" },
    file: "/certificates/subagents.pdf",
    preview: "/certificates/subagents-preview.png",
    issuer: "Anthropic",
    date: { en: "March 2026", fr: "Mars 2026" },
  },
  {
    name: { en: "Introduction to Agent Skills", fr: "Introduction aux Agent Skills" },
    file: "/certificates/agent-skills.pdf",
    preview: "/certificates/agent-skills-preview.png",
    issuer: "Anthropic",
    date: { en: "March 2026", fr: "Mars 2026" },
  },
  {
    name: { en: "AI Fluency for Students", fr: "Maîtrise de l’IA pour les étudiants" },
    issuer: "Anthropic",
    date: { en: "March 2026", fr: "Mars 2026" },
    file: "/certificates/ai-fluency.pdf",
    preview: "/certificates/ai-fluency-preview.png",
  },
  {
    name: {
      en: "Legacy JavaScript Algorithms & Data Structures",
      fr: "Algorithmes JavaScript & structures de données",
    },
    issuer: "freeCodeCamp",
    file: "/certificates/freecodecamp-javascript.png",
    verify: "https://www.freecodecamp.org/certification/fcc79b293b5-13b0-4d34-bd66-94e1cfc18817/javascript-algorithms-and-data-structures",
    date: { en: "August 2025", fr: "Août 2025" },
  },
  {
    name: { en: "Responsive Web Design Developer", fr: "Responsive Web Design" },
    file: "/certificates/freecodecamp-responsive-web-design.png",
    verify: "https://www.freecodecamp.org/certification/fcc79b293b5-13b0-4d34-bd66-94e1cfc18817/responsive-web-design",
    issuer: "freeCodeCamp",
    date: { en: "June 2025", fr: "Juin 2025" },
  },
  {
    name: {
      en: "HTML5, Python & Flask: Complete Course",
      fr: "HTML5, Python & Flask : cours complet",
    },
    issuer: "Udemy",
    date: { en: "June 2025", fr: "Juin 2025" },
  },
];

export const ui = {
  en: {
    nav: { menu: "Menu", toolkit: "Toolkit", experience: "Experience", education: "Education", projects: "Projects", certifications: "Certifications" },
    hero: {
      hireMe: "HIRE ME",
      role: "Fullstack Software Engineer",
      bio1: "Final-year Computer Science student who builds ",
      bio1Bold: "AI systems end to end",
      bio2: ": from ",
      bio2Bold: "computer-vision research on robust perception",
      bio3: " to production full-stack apps in ",
      bio4: ". Two industry internships so far, shipping production software.",
      location: "Burkina Faso",
      available: "Available for work",
      cv: "CV",
      contact: "Contact",
      contribTotal: "Total {count} contributions",
      contribDay: "{count} contributions · {date}",
      less: "Less",
      more: "More",
    },
    sections: {
      toolkit: "Toolkit",
      experience: "Experience",
      education: "Education",
      certifications: "Certifications",
      projects: "Projects",
    },
    education: {
      degree: "Bachelor of Computer Science",
      school: "Burkina Institute of Technology",
      eduPeriod: "2024 — 2027 · In progress",
      eduDetails: [
        "Theory of Computation",
        "Web Programming",
        "OOAD",
        "Data Structures & Algorithms",
      ],
      coursework: "Relevant coursework",
    },
    certs: { showAll: "Show all {count}", showLess: "Show less" },
    experience: { now: "Now" },
    projects: {
      viewAll: "View all projects",
      code: "Code",
      live: "Live",
    },
    footer: {
      offCourt: "Off the keyboard: basketball, anime, and shipping side quests.",
      rights: "All rights reserved.",
    },
  },
  fr: {
    nav: { menu: "Menu", toolkit: "Boîte à outils", experience: "Expérience", education: "Formation", projects: "Projets", certifications: "Certifications" },
    hero: {
      hireMe: "EMBAUCHEZ-MOI",
      role: "Ingénieur logiciel full-stack",
      bio1: "Étudiant en dernière année d’informatique, je construis des ",
      bio1Bold: "systèmes d’IA de bout en bout",
      bio2: " : de la ",
      bio2Bold: "recherche en vision par ordinateur sur la perception robuste",
      bio3: " aux applications full-stack en production en ",
      bio4: ". Deux stages en entreprise, à livrer du logiciel en production.",
      location: "Burkina Faso",
      available: "Disponible pour un poste",
      cv: "CV",
      contact: "Contacter",
      contribTotal: "Total {count} contributions",
      contribDay: "{count} contributions · {date}",
      less: "Moins",
      more: "Plus",
    },
    sections: {
      toolkit: "Boîte à outils",
      experience: "Expérience",
      education: "Formation",
      certifications: "Certifications",
      projects: "Projets",
    },
    education: {
      degree: "Licence en Informatique",
      school: "Burkina Institute of Technology",
      eduPeriod: "2024 — 2027 · En cours",
      eduDetails: [
        "Théorie du calcul",
        "Programmation Web",
        "OOAD",
        "Structures de données & algorithmes",
      ],
      coursework: "Cours pertinents",
    },
    certs: { showAll: "Voir les {count}", showLess: "Réduire" },
    experience: { now: "En cours" },
    projects: {
      viewAll: "Voir tous les projets",
      code: "Code",
      live: "Démo",
    },
    footer: {
      offCourt: "Loin du clavier : basketball, anime, et side quests à livrer.",
      rights: "Tous droits réservés.",
    },
  },
} as const;

export type UiDict = (typeof ui)[Locale];

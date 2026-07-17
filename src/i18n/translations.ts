export type Lang = 'en' | 'fr'

export const translations = {
  en: {
    code: 'en',
    label: 'EN',
    name: 'English',

    nav: {
      home: 'Home',
      about: 'About',
      projects: 'Projects',
      cv: 'Resume',
      contact: 'Contact',
      langSwitch: 'Switch language',
      menuToggle: 'Toggle menu',
    },

    role: 'Web platform architect',

    hero: {
      // The value proposition is the headline. The name is the small line: a visitor
      // who does not know Joël yet cares what he builds first.
      byline: 'Joël Kamo, web platform architect',
      headline: 'I design complex web platforms.',
      kicker: 'Not just websites.',
      cta1: 'Discuss a project',
      cta2: 'View my resume',
    },

    about: {
      title: 'More than a developer. A systems architect.',
      intro:
        'Full-stack developer specialized in building complex web platforms focused on performance, business logic and user experience. I build systems that handle users at scale, payments and transactions, automated business processes, and real-time interactions.',
      capabilities: [
        'Handle users at scale',
        'Process secure payments & transactions',
        'Automate business processes',
        'Run in real-time (WebSockets)',
        'Evolve into full SaaS products',
      ],
    },

    projects: {
      title: 'Platforms & systems I’ve built',
      description:
        'A selection of full-stack projects, from booking SaaS to marketplaces, multi-gateway payment systems and real-time notifications.',
      status: {
        shipped: 'Shipped',
        'in-progress': 'In progress',
        maintained: 'Maintained',
      },
    },

    resume: {
      title: 'My career, formatted.',
      description:
        'Summary, experience, education, skills and professional credentials. Also available as a PDF download.',
      ctaDownload: 'Download resume (PDF)',
      ctaView: 'View online',
      ctaPrint: 'Print',
      blocks: {
        experience: 'Professional experience',
        education: 'Education',
        skills: 'Skills',
        credentials: 'Professional credentials',
      },
      currentBadge: 'Current',
    },

    contact: {
      title: 'Got a platform to build?',
      description: 'Send me a message. I usually reply within 24h.',
      name: 'Name',
      email: 'Email',
      message: 'Message',
      namePlaceholder: 'Your name',
      emailPlaceholder: 'you@email.com',
      messagePlaceholder: 'Tell me about your project',
      send: 'Send',
      responsePromise: 'Replies in less than 24h',
      onlinePresence: 'Online presence',
      available: 'Available for new opportunities',
      mailSubjectPrefix: 'Portfolio contact',
      mailBodyName: 'Name',
      mailBodyEmail: 'Email',
      mailBodyMessage: 'Message',
    },

    footer: {
      built: 'Built with React, Three.js and Tailwind.',
    },

    skills: {
      groups: {
        backend: 'Backend & Frameworks',
        frontend: 'Frontend & UI',
        data: 'Data & Payments',
        devops: 'DevOps, Tests & Tools',
        organization: 'Organization',
      },
    },

    types: {
      freelance: 'Freelance',
      fulltime: 'Full-time',
      internship: 'Internship',
    },

    seo: {
      title: 'Joël Kamo, web platform architect',
      description:
        'Joël Kamo, full-stack developer specialized in building complex web platforms. Laravel, Vue, Angular, payments, real-time, SaaS.',
    },
  },

  fr: {
    code: 'fr',
    label: 'FR',
    name: 'Français',

    nav: {
      home: 'Accueil',
      about: 'À propos',
      projects: 'Projets',
      cv: 'CV',
      contact: 'Contact',
      langSwitch: 'Changer de langue',
      menuToggle: 'Ouvrir le menu',
    },

    role: 'Architecte de plateformes web',

    hero: {
      byline: 'Joël Kamo, architecte de plateformes web',
      headline: 'Je conçois des plateformes web complexes.',
      kicker: 'Pas juste des sites.',
      cta1: 'Discuter d’un projet',
      cta2: 'Voir mon CV',
    },

    about: {
      title: 'Plus qu’un développeur. Un architecte de systèmes.',
      intro:
        "Développeur fullstack spécialisé dans la conception de plateformes web orientées performance, logique métier et expérience utilisateur. Je construis des systèmes capables de gérer utilisateurs à grande échelle, paiements et transactions, processus métiers automatisés et interactions en temps réel.",
      capabilities: [
        'Gérer des utilisateurs à grande échelle',
        'Traiter paiements & transactions sécurisés',
        'Automatiser des processus métiers',
        'Fonctionner en temps réel (WebSockets)',
        'Évoluer vers des produits SaaS complets',
      ],
    },

    projects: {
      title: 'Plateformes & systèmes que j’ai construits',
      description:
        "Une sélection de projets fullstack, du SaaS de réservation aux marketplaces, en passant par les systèmes de paiements multi-aggrégateurs et les notifications temps réel.",
      status: {
        shipped: 'Livré',
        'in-progress': 'En cours',
        maintained: 'Maintenu',
      },
    },

    resume: {
      title: 'Mon parcours, formaté.',
      description:
        'Résumé, expériences, formation, compétences et titres professionnels. Également téléchargeable au format PDF.',
      ctaDownload: 'Télécharger le CV (PDF)',
      ctaView: 'Voir en ligne',
      ctaPrint: 'Imprimer',
      blocks: {
        experience: 'Expérience professionnelle',
        education: 'Formation',
        skills: 'Compétences',
        credentials: 'Titres professionnels',
      },
      currentBadge: 'En cours',
    },

    contact: {
      title: 'Une plateforme à concevoir ?',
      description: 'Envoie-moi un message. Je réponds généralement sous 24h.',
      name: 'Nom',
      email: 'Email',
      message: 'Message',
      namePlaceholder: 'Ton nom',
      emailPlaceholder: 'ton@email.com',
      messagePlaceholder: 'Parle-moi de ton projet',
      send: 'Envoyer',
      responsePromise: 'Réponse en moins de 24h',
      onlinePresence: 'Présence en ligne',
      available: 'Disponible pour de nouvelles opportunités',
      mailSubjectPrefix: 'Contact portfolio',
      mailBodyName: 'Nom',
      mailBodyEmail: 'Email',
      mailBodyMessage: 'Message',
    },

    footer: {
      built: 'Développé avec React, Three.js et Tailwind.',
    },

    skills: {
      groups: {
        backend: 'Backend & Frameworks',
        frontend: 'Frontend & UI',
        data: 'Données & Paiements',
        devops: 'DevOps, Tests & Outils',
        organization: 'Organisation',
      },
    },

    types: {
      freelance: 'Indépendant',
      fulltime: 'Full-time',
      internship: 'Stage',
    },

    seo: {
      title: 'Joël Kamo, architecte de plateformes web',
      description:
        'Joël Kamo, développeur fullstack spécialisé dans la conception de plateformes web complexes. Laravel, Vue, Angular, paiements, temps réel, SaaS.',
    },
  },
} as const

export type Translations = (typeof translations)['en']

export type Translatable<T = string> = { en: T; fr: T }

export function pick<T>(field: Translatable<T> | T, lang: Lang): T {
  if (
    field &&
    typeof field === 'object' &&
    'en' in (field as object) &&
    'fr' in (field as object)
  ) {
    return (field as Translatable<T>)[lang]
  }
  return field as T
}

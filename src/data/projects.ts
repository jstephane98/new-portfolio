import type { Translatable } from '../i18n/translations'

export type Project = {
  id: string
  title: Translatable
  category: Translatable
  year: string
  status: 'shipped' | 'in-progress' | 'maintained'
  description: Translatable
  highlights: Translatable<string[]>
  tech: string[]
  accent: 'violet' | 'cyan' | 'amber'
}

export const projects: Project[] = [
  {
    id: '01',
    title: {
      en: 'Booking SaaS platform',
      fr: 'Plateforme SaaS de réservation',
    },
    category: { en: 'SaaS · Platform', fr: 'SaaS · Plateforme' },
    year: '2025',
    status: 'in-progress',
    description: {
      en: 'Non-refundable booking platform with offer publishing, advanced search, secure payments and real-time notifications.',
      fr: "Plateforme de réservation non remboursable avec publication d'offres, recherche avancée, paiement sécurisé et notifications en temps réel.",
    },
    highlights: {
      en: [
        'Full user lifecycle (auth, profiles, roles)',
        'Multi-gateway secure payments',
        'Real-time notifications via WebSockets',
        'Advanced search & filtering',
      ],
      fr: [
        'Gestion complète du cycle utilisateur (auth, profils, rôles)',
        'Paiements sécurisés multi-aggrégateurs',
        'Notifications temps réel via WebSockets',
        'Recherche & filtrage avancés',
      ],
    },
    tech: ['Laravel', 'Vue.js', 'MySQL', 'Reverb', 'Stripe'],
    accent: 'violet',
  },
  {
    id: '02',
    title: {
      en: 'Multi-category marketplace',
      fr: 'Marketplace multi-catégories',
    },
    category: { en: 'Marketplace', fr: 'Marketplace' },
    year: '2024',
    status: 'shipped',
    description: {
      en: 'Vivastreet-like classifieds platform — autonomous publishing, user management, complex multi-category business logic.',
      fr: "Plateforme d'annonces type Vivastreet — publication autonome, gestion utilisateurs, logique métier multi-catégories.",
    },
    highlights: {
      en: [
        'Autonomous publishing with moderation',
        'Dynamic category system',
        'Fine-grained user & permissions',
        'Complex business logic (offers, search, contact)',
      ],
      fr: [
        'Publication autonome avec modération',
        'Système de catégories dynamique',
        'Gestion fine des utilisateurs et permissions',
        'Logique métier complexe (offres, recherche, contact)',
      ],
    },
    tech: ['Laravel', 'Vue.js', 'MySQL', 'Tailwind'],
    accent: 'cyan',
  },
  {
    id: '03',
    title: {
      en: 'Gaming item-betting platform',
      fr: "Système de paris d'objets gaming",
    },
    category: { en: 'Gaming · Backend', fr: 'Gaming · Backend' },
    year: '2024',
    status: 'shipped',
    description: {
      en: 'Item-betting platform for Roblox PS99 — Laravel backend, Vue.js frontend, granular transaction & game logic.',
      fr: "Plateforme de paris d'objets pour Roblox PS99 — backend Laravel, frontend Vue.js, gestion fine des transactions et logique de jeu.",
    },
    highlights: {
      en: [
        'Transactional backend for item bets',
        'Game logic (pool, odds, distribution)',
        'Reactive Vue.js frontend',
        'Transaction security',
      ],
      fr: [
        "Backend transactionnel pour paris d'objets",
        'Logique de jeu (pool, odds, distribution)',
        'Frontend réactif Vue.js',
        'Sécurisation des transactions',
      ],
    },
    tech: ['Laravel', 'Vue.js', 'MySQL'],
    accent: 'amber',
  },
  {
    id: '04',
    title: {
      en: 'Multi-gateway payment hub',
      fr: 'Hub paiements multi-aggrégateurs',
    },
    category: { en: 'Backend · Fintech', fr: 'Backend · Fintech' },
    year: '2023',
    status: 'maintained',
    description: {
      en: 'Unified integration of web & mobile payment gateways: PayPal, Stripe, Orange Money, MTN MoMo, CinetPay, Flutterwave, InTouch.',
      fr: 'Intégration unifiée de passerelles de paiement web et mobile : PayPal, Stripe, Orange Money, MTN MoMo, CinetPay, Flutterwave, InTouch.',
    },
    highlights: {
      en: [
        'Unified API for 7+ aggregators',
        'Subscriptions & one-off payments',
        'Custom Moodle payment plugin',
        'Webhooks & transaction reconciliation',
      ],
      fr: [
        'API unifiée pour 7+ aggrégateurs',
        'Gestion souscriptions & paiements ponctuels',
        'Plugin Moodle de paiement personnalisé',
        'Webhooks & réconciliation transactions',
      ],
    },
    tech: ['Laravel', 'PHP', 'Stripe', 'PayPal', 'Mobile Money'],
    accent: 'violet',
  },
  {
    id: '05',
    title: {
      en: 'Real-time notifications',
      fr: 'Notifications temps réel',
    },
    category: { en: 'Real-time · WebSockets', fr: 'Real-time · WebSockets' },
    year: '2024',
    status: 'shipped',
    description: {
      en: 'Live notifications system using Laravel Reverb on the backend and Angular on the frontend — broadcast events, presence, persistence.',
      fr: 'Système de notifications live via Laravel Reverb côté backend et Angular côté frontend — broadcast events, présence, persistence.',
    },
    highlights: {
      en: [
        'Laravel Reverb (native WebSockets)',
        'Angular frontend with subscriptions',
        'Presence channels',
        'DB-persistent notifications',
      ],
      fr: [
        'Laravel Reverb (WebSockets natifs)',
        'Frontend Angular avec subscriptions',
        'Gestion presence channels',
        'Notifications persistantes en BDD',
      ],
    },
    tech: ['Laravel Reverb', 'Angular', 'WebSockets', 'MySQL'],
    accent: 'cyan',
  },
  {
    id: '06',
    title: {
      en: 'Geolocation-based attendance system',
      fr: 'Pointage avec géolocalisation',
    },
    category: { en: 'Business · Geo', fr: 'Métier · Géo' },
    year: '2024',
    status: 'shipped',
    description: {
      en: 'Employee check-in based on geolocation (lat/long), attendance validation against site perimeter.',
      fr: 'Système de pointage employés basé sur la géolocalisation (latitude/longitude), validation de présence selon le périmètre du site.',
    },
    highlights: {
      en: [
        'Lat/long validation with tolerance',
        'Multi-perimeter site logic',
        'Attendance history & reports',
        'Basic anti-fraud',
      ],
      fr: [
        'Validation lat/long avec tolérance',
        'Logique de site multi-périmètre',
        'Historique & rapports de présence',
        'Anti-fraude basique',
      ],
    },
    tech: ['Laravel', 'Vue.js', 'Geolocation API'],
    accent: 'amber',
  },
  {
    id: '07',
    title: {
      en: 'Student community forum',
      fr: 'Forum étudiant communautaire',
    },
    category: { en: 'Community', fr: 'Communauté' },
    year: '2022',
    status: 'shipped',
    description: {
      en: 'Community platform for students: authentication, blog, comments, likes/dislikes, file sharing.',
      fr: 'Plateforme communautaire pour étudiants : authentification, blog, commentaires, likes/dislikes, partage de fichiers.',
    },
    highlights: {
      en: [
        'Full auth + student profiles',
        'Threaded blog & comments',
        'Likes/dislikes and file sharing',
        'Basic moderation',
      ],
      fr: [
        'Auth complète + profils étudiants',
        'Blog & commentaires threadés',
        'Likes / dislikes et partage de fichiers',
        'Modération basique',
      ],
    },
    tech: ['Laravel', 'Vue.js', 'MySQL'],
    accent: 'violet',
  },
  {
    id: '08',
    title: {
      en: 'Moodle plugins & IIS deployment',
      fr: 'Plugins Moodle & déploiement IIS',
    },
    category: { en: 'DevOps · Plugins', fr: 'DevOps · Plugins' },
    year: '2024',
    status: 'maintained',
    description: {
      en: 'Building & maintaining Moodle plugins (notably a payment gateway) + deploying Laravel & Angular on Windows IIS server.',
      fr: 'Création/maintenance de plugins Moodle (notamment passerelle de paiement) + déploiement Laravel & Angular sur serveur Windows IIS.',
    },
    highlights: {
      en: [
        'Custom Moodle payment gateway plugin',
        'Laravel + Angular deployment on IIS',
        'PDF generation optimization (TCPDF → wkhtmltopdf)',
        'Complex environments without heavy dependencies',
      ],
      fr: [
        'Plugin Moodle payment gateway sur mesure',
        'Déploiement Laravel + Angular sur IIS',
        'Optimisation génération PDF (TCPDF → wkhtmltopdf)',
        'Environnements complexes sans dépendances lourdes',
      ],
    },
    tech: ['Moodle', 'PHP', 'IIS', 'wkhtmltopdf'],
    accent: 'cyan',
  },
]

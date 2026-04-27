export type Project = {
  id: string
  title: string
  category: string
  year: string
  status: 'shipped' | 'in-progress' | 'maintained'
  description: string
  highlights: string[]
  tech: string[]
  accent: 'violet' | 'cyan' | 'amber'
}

export const projects: Project[] = [
  {
    id: '01',
    title: 'Plateforme SaaS de réservation',
    category: 'SaaS · Plateforme',
    year: '2025',
    status: 'in-progress',
    description:
      "Plateforme de réservation non remboursable avec publication d'offres, recherche avancée, paiement sécurisé et notifications en temps réel.",
    highlights: [
      'Gestion complète du cycle utilisateur (auth, profils, rôles)',
      'Paiements sécurisés multi-aggrégateurs',
      'Notifications temps réel via WebSockets',
      'Recherche & filtrage avancés',
    ],
    tech: ['Laravel', 'Vue.js', 'MySQL', 'Reverb', 'Stripe'],
    accent: 'violet',
  },
  {
    id: '02',
    title: 'Marketplace multi-catégories',
    category: 'Marketplace',
    year: '2024',
    status: 'shipped',
    description:
      "Plateforme d'annonces type Vivastreet — publication autonome, gestion utilisateurs, logique métier multi-catégories.",
    highlights: [
      'Publication autonome avec modération',
      'Système de catégories dynamique',
      'Gestion fine des utilisateurs et permissions',
      'Logique métier complexe (offres, recherche, contact)',
    ],
    tech: ['Laravel', 'Vue.js', 'MySQL', 'Tailwind'],
    accent: 'cyan',
  },
  {
    id: '03',
    title: 'Système de paris d\'objets gaming',
    category: 'Gaming · Backend',
    year: '2024',
    status: 'shipped',
    description:
      "Plateforme de paris d'objets pour Roblox PS99 — backend Laravel, frontend Vue.js, gestion fine des transactions et logique de jeu.",
    highlights: [
      'Backend transactionnel pour paris d\'objets',
      'Logique de jeu (pool, odds, distribution)',
      'Frontend réactif Vue.js',
      'Sécurisation des transactions',
    ],
    tech: ['Laravel', 'Vue.js', 'MySQL'],
    accent: 'amber',
  },
  {
    id: '04',
    title: 'Hub paiements multi-aggrégateurs',
    category: 'Backend · Fintech',
    year: '2023',
    status: 'maintained',
    description:
      "Intégration unifiée de passerelles de paiement web et mobile : PayPal, Stripe, Orange Money, MTN MoMo, CinetPay, Flutterwave, InTouch.",
    highlights: [
      'API unifiée pour 7+ aggrégateurs',
      'Gestion souscriptions & paiements ponctuels',
      'Plugin Moodle de paiement personnalisé',
      'Webhooks & réconciliation transactions',
    ],
    tech: ['Laravel', 'PHP', 'Stripe', 'PayPal', 'Mobile Money'],
    accent: 'violet',
  },
  {
    id: '05',
    title: 'Notifications temps réel',
    category: 'Real-time · WebSockets',
    year: '2024',
    status: 'shipped',
    description:
      "Système de notifications live via Laravel Reverb côté backend et Angular côté frontend — broadcast events, présence, persistence.",
    highlights: [
      'Laravel Reverb (WebSockets natifs)',
      'Frontend Angular avec subscriptions',
      'Gestion presence channels',
      'Notifications persistantes en BDD',
    ],
    tech: ['Laravel Reverb', 'Angular', 'WebSockets', 'MySQL'],
    accent: 'cyan',
  },
  {
    id: '06',
    title: 'Pointage avec géolocalisation',
    category: 'Métier · Géo',
    year: '2024',
    status: 'shipped',
    description:
      "Système de pointage employés basé sur la géolocalisation (latitude/longitude), validation de présence selon le périmètre du site.",
    highlights: [
      'Validation lat/long avec tolérance',
      'Logique de site multi-périmètre',
      'Historique & rapports de présence',
      'Anti-fraude basique',
    ],
    tech: ['Laravel', 'Vue.js', 'Geolocation API'],
    accent: 'amber',
  },
  {
    id: '07',
    title: 'Forum étudiant communautaire',
    category: 'Communauté',
    year: '2022',
    status: 'shipped',
    description:
      'Plateforme communautaire pour étudiants : authentification, blog, commentaires, likes/dislikes, partage de fichiers.',
    highlights: [
      'Auth complète + profils étudiants',
      'Blog & commentaires threadés',
      'Likes / dislikes et partage de fichiers',
      'Modération basique',
    ],
    tech: ['Laravel', 'Vue.js', 'MySQL'],
    accent: 'violet',
  },
  {
    id: '08',
    title: 'Plugins Moodle & déploiement IIS',
    category: 'DevOps · Plugins',
    year: '2024',
    status: 'maintained',
    description:
      "Création/maintenance de plugins Moodle (notamment passerelle de paiement) + déploiement Laravel & Angular sur serveur Windows IIS.",
    highlights: [
      'Plugin Moodle payment gateway sur mesure',
      'Déploiement Laravel + Angular sur IIS',
      'Optimisation génération PDF (TCPDF → wkhtmltopdf)',
      'Environnements complexes sans dépendances lourdes',
    ],
    tech: ['Moodle', 'PHP', 'IIS', 'wkhtmltopdf'],
    accent: 'cyan',
  },
]

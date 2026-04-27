export type CareerEntry = {
  role: string
  company: string
  location?: string
  period: string
  type: string
  accent: 'violet' | 'cyan' | 'amber'
  bullets: string[]
  tech: string[]
  current?: boolean
}

export const career: CareerEntry[] = [
  {
    role: 'Développeur web',
    company: 'Freelance',
    period: 'Jan 2025 — Aujourd\'hui',
    type: 'Indépendant',
    accent: 'violet',
    current: true,
    bullets: [
      'Développement d\'applications & sites web sur mesure',
      'Mise en place de CRM en Laravel / PHP / Vue.js',
      'Résolution de bugs et maintenance de projets Laravel et/ou Vue.js 3',
    ],
    tech: ['Laravel', 'PHP', 'Vue.js 3', 'MySQL', 'Tailwind'],
  },
  {
    role: 'Développeur web',
    company: 'Laahtech',
    period: 'Févr 2024 — Jan 2025',
    type: 'Full-time',
    accent: 'cyan',
    bullets: [
      'Maintenance de plugins existants Moodle et Totara (PHP)',
      'Création de plugins sur mesure pour clients',
      'Organisation du travail dans Jira et Confluence',
    ],
    tech: ['Moodle', 'Totara', 'PHP', 'Jira', 'Confluence'],
  },
  {
    role: 'Développeur web',
    company: 'Kiroogames',
    location: 'Yaoundé',
    period: 'Nov 2019 — Févr 2024',
    type: 'Full-time',
    accent: 'amber',
    bullets: [
      'Développement backend Laravel (logique métier, API)',
      'Intégration d\'APIs externes pour la gestion système',
      'Intégration de paiements : PayPal, Stripe, Mobile Money, InTouch, Flutterwave, CinetPay',
      'Intervention frontend en HTML5, CSS, JS vanilla, Vue.js',
    ],
    tech: ['PHP', 'Laravel', 'Vue.js', 'MySQL', 'Stripe', 'Mobile Money'],
  },
  {
    role: 'Stage académique',
    company: 'Expert3Dev',
    location: 'Yaoundé',
    period: 'Janv 2019 — Août 2019',
    type: 'Stage',
    accent: 'violet',
    bullets: [
      'Intégration de contenus web',
      'Ajout de petites fonctionnalités frontend en HTML, CSS et JS vanilla',
    ],
    tech: ['HTML5', 'CSS3', 'JavaScript'],
  },
]

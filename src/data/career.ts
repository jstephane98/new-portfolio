import type { Translatable } from '../i18n/translations'

export type CareerEntry = {
  role: Translatable
  company: string
  location?: string
  period: Translatable
  type: 'freelance' | 'fulltime' | 'internship'
  accent: 'violet' | 'cyan' | 'amber'
  bullets: Translatable<string[]>
  tech: string[]
  current?: boolean
}

export const career: CareerEntry[] = [
  {
    role: { en: 'Web Developer', fr: 'Développeur web' },
    company: 'Freelance',
    period: { en: 'Jan 2025 — Present', fr: "Jan 2025 — Aujourd'hui" },
    type: 'freelance',
    accent: 'violet',
    current: true,
    bullets: {
      en: [
        'Custom web applications & websites',
        'Building CRMs in Laravel / PHP / Vue.js',
        'Bug fixing and maintenance on Laravel and/or Vue.js 3 projects',
      ],
      fr: [
        "Développement d'applications & sites web sur mesure",
        'Mise en place de CRM en Laravel / PHP / Vue.js',
        'Résolution de bugs et maintenance de projets Laravel et/ou Vue.js 3',
      ],
    },
    tech: ['Laravel', 'PHP', 'Vue.js 3', 'MySQL', 'Tailwind'],
  },
  {
    role: { en: 'Web Developer', fr: 'Développeur web' },
    company: 'Laahtech',
    period: { en: 'Feb 2024 — Jan 2025', fr: 'Févr 2024 — Jan 2025' },
    type: 'fulltime',
    accent: 'cyan',
    bullets: {
      en: [
        'Maintaining existing Moodle and Totara plugins (PHP)',
        'Building custom plugins for clients',
        'Work organization in Jira and Confluence',
      ],
      fr: [
        'Maintenance de plugins existants Moodle et Totara (PHP)',
        'Création de plugins sur mesure pour clients',
        'Organisation du travail dans Jira et Confluence',
      ],
    },
    tech: ['Moodle', 'Totara', 'PHP', 'Jira', 'Confluence'],
  },
  {
    role: { en: 'Web Developer', fr: 'Développeur web' },
    company: 'Kiroogames',
    location: 'Yaoundé',
    period: { en: 'Nov 2019 — Feb 2024', fr: 'Nov 2019 — Févr 2024' },
    type: 'fulltime',
    accent: 'amber',
    bullets: {
      en: [
        'Backend development with Laravel (business logic, APIs)',
        'External APIs integration for system management',
        'Payment integrations: PayPal, Stripe, Mobile Money, InTouch, Flutterwave, CinetPay',
        'Frontend support with HTML5, CSS, vanilla JS, Vue.js',
      ],
      fr: [
        'Développement backend Laravel (logique métier, API)',
        "Intégration d'APIs externes pour la gestion système",
        'Intégration de paiements : PayPal, Stripe, Mobile Money, InTouch, Flutterwave, CinetPay',
        'Intervention frontend en HTML5, CSS, JS vanilla, Vue.js',
      ],
    },
    tech: ['PHP', 'Laravel', 'Vue.js', 'MySQL', 'Stripe', 'Mobile Money'],
  },
  {
    role: { en: 'Academic Internship', fr: 'Stage académique' },
    company: 'Expert3Dev',
    location: 'Yaoundé',
    period: { en: 'Jan 2019 — Aug 2019', fr: 'Janv 2019 — Août 2019' },
    type: 'internship',
    accent: 'violet',
    bullets: {
      en: [
        'Web content integration',
        'Adding small frontend features in HTML, CSS and vanilla JS',
      ],
      fr: [
        'Intégration de contenus web',
        'Ajout de petites fonctionnalités frontend en HTML, CSS et JS vanilla',
      ],
    },
    tech: ['HTML5', 'CSS3', 'JavaScript'],
  },
]

export type SkillGroupKey = 'backend' | 'frontend' | 'data' | 'devops' | 'organization'

export type SkillGroup = {
  key: SkillGroupKey
  accent: 'violet' | 'cyan' | 'amber'
  skills: string[]
}

export const skillGroups: SkillGroup[] = [
  {
    key: 'backend',
    accent: 'violet',
    skills: [
      'PHP 8+',
      'Laravel 8+',
      'Python 3+',
      'Django',
      'Node.js',
      'REST API',
      'WebSockets',
      'Reverb',
      'Moodle',
      'Totara',
    ],
  },
  {
    key: 'frontend',
    accent: 'cyan',
    skills: [
      'Vue.js 3',
      'AngularJS',
      'React',
      'TypeScript',
      'HTML5',
      'CSS3',
      'Tailwind',
      'UIkit',
      'Bootstrap',
      'Semantic',
    ],
  },
  {
    key: 'data',
    accent: 'amber',
    skills: [
      'MySQL 5.7+',
      'PostgreSQL',
      'AWS API Gateway',
      'Stripe',
      'PayPal',
      'Mobile Money',
      'CinetPay',
      'Flutterwave',
      'InTouch',
      'WordPress',
      'Grav',
    ],
  },
  {
    key: 'devops',
    accent: 'violet',
    skills: [
      'Git',
      'GitHub',
      'GitLab',
      'Bitbucket',
      'PHPUnit',
      'Pest',
      'CI/CD',
      'Postman',
      'Insomnia',
      'FileZilla',
      'IIS',
      'wkhtmltopdf',
    ],
  },
  {
    key: 'organization',
    accent: 'cyan',
    skills: ['Jira', 'Confluence', 'Miro', 'Draw.io', 'ClickUp', 'Agile'],
  },
]

export const techOrbit: { label: string; color: string }[] = [
  { label: 'Laravel', color: '#ff2d20' },
  { label: 'Vue', color: '#42b883' },
  { label: 'Angular', color: '#dd0031' },
  { label: 'React', color: '#61dafb' },
  { label: 'PHP', color: '#777bb4' },
  { label: 'Python', color: '#3776ab' },
  { label: 'TS', color: '#3178c6' },
  { label: 'MySQL', color: '#00758f' },
  { label: 'Tailwind', color: '#38bdf8' },
  { label: 'Stripe', color: '#635bff' },
]

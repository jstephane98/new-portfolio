export type SkillGroupKey = 'backend' | 'frontend' | 'data' | 'devops' | 'organization'

export type SkillGroup = {
  key: SkillGroupKey
  skills: string[]
}

export const skillGroups: SkillGroup[] = [
  {
    key: 'backend',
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
    skills: ['Jira', 'Confluence', 'Miro', 'Draw.io', 'ClickUp', 'Agile'],
  },
]

export const techOrbit: { label: string }[] = [
  { label: 'Laravel' },
  { label: 'Vue' },
  { label: 'Angular' },
  { label: 'React' },
  { label: 'PHP' },
  { label: 'Python' },
  { label: 'TS' },
  { label: 'MySQL' },
  { label: 'Tailwind' },
  { label: 'Stripe' },
]

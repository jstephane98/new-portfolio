import type { T } from './projects'

export const profile = {
  email: 'kamostephane@gmail.com',
  phone: '+237 656 55 28 58',
  phoneRaw: '237656552858',
  github: 'https://github.com/jstephane98',
  linkedin: 'https://www.linkedin.com/in/joel-kamo-147436193',
  x: 'https://x.com/StphaneJoel2',
  cv: '/cv/Joel_Kamo_CV.pdf',
}

export const ui = {
  title: { fr: 'Joël Kamo, développeur web et mobile à Yaoundé', en: 'Joël Kamo, web and mobile developer in Yaoundé' },
  description: {
    fr: 'Plus de 6 ans de Laravel, Vue, React et Flutter. Montez dans le taxi : 14 projets à visiter le long d’une rue de Yaoundé.',
    en: 'More than 6 years of Laravel, Vue, React and Flutter. Hop in the taxi: 14 projects along a street in Yaoundé.',
  },
  skip: { fr: 'Aller directement à la liste des projets', en: 'Skip to the project list' },
  navProjects: { fr: 'Projets', en: 'Projects' },
  navSkills: { fr: 'Savoir-faire', en: 'Skills' },
  navPath: { fr: 'Parcours', en: 'Experience' },
  navContact: { fr: 'Contact', en: 'Contact' },
  langLabel: { fr: 'Read in English', en: 'Lire en français' },
  h1: { fr: 'Joël Kamo, développeur web et mobile', en: 'Joël Kamo, web and mobile developer' },
  introLead: { fr: 'Je construis des sites, des applications et des outils de gestion.', en: 'I build websites, apps and business tools.' },
  introText: {
    fr: 'Depuis plus de 6 ans, à Yaoundé. Montez, je vous montre.',
    en: 'For over 6 years, in Yaoundé. Hop in, I’ll show you.',
  },
  start: { fr: 'Démarrer', en: 'Start driving' },
  startHint: { fr: 'ou faites défiler la page', en: 'or just scroll' },
  enter: { fr: 'Entrer', en: 'Go inside' },
  prev: { fr: 'Arrêt précédent', en: 'Previous stop' },
  next: { fr: 'Arrêt suivant', en: 'Next stop' },
  route: { fr: 'Arrêts de la rue', en: 'Stops on the street' },
  horn: { fr: 'Klaxonner', en: 'Honk' },
  endName: { fr: 'Terminus', en: 'End of the line' },
  endText: { fr: 'Tout le monde descend. La suite se visite à pied.', en: 'Everybody out. The rest is on foot.' },
  endCta: { fr: 'Proposer une course', en: 'Suggest a trip' },
  close: { fr: 'Ressortir', en: 'Back to the street' },
  didTitle: { fr: 'Ce que ça fait', en: 'What it does' },
  stackTitle: { fr: 'Construit avec', en: 'Built with' },
  nextShop: { fr: 'Boutique suivante', en: 'Next shop' },
  registerTitle: { fr: 'Tous les arrêts', en: 'Every stop' },
  registerText: { fr: 'La même rue, sans le taxi. Choisissez une boutique pour voir le détail.', en: 'The same street, without the taxi. Pick a shop for the details.' },
  skillsTitle: { fr: 'Ici on fait', en: 'We do it here' },
  pathTitle: { fr: 'Carnet de route', en: 'Logbook' },
  study: { fr: 'Formation', en: 'Education' },
  langs: { fr: 'Langues', en: 'Languages' },
  langsText: { fr: 'Français courant. Anglais : notions.', en: 'Fluent French. Basic English: writing works best.' },
  cv: { fr: 'Télécharger mon CV (PDF)', en: 'Download my CV (PDF, in French)' },
  contactTitle: { fr: 'Proposez votre course', en: 'Suggest your trip' },
  contactText: {
    fr: 'À Yaoundé, on annonce sa destination au taxi par la fenêtre. S’il klaxonne, c’est d’accord. Dites-moi où vous allez.',
    en: 'In Yaoundé, you call your destination through the taxi window. If the driver honks, it’s a deal. Tell me where you’re going.',
  },
  where: { fr: 'Vous allez où ?', en: 'Where to?' },
  details: { fr: 'Quelques détails', en: 'A few details' },
  detailsHint: { fr: 'Le besoin, le délai, le budget si vous l’avez.', en: 'What you need, by when, and the budget if you have one.' },
  byWhatsapp: { fr: 'Envoyer sur WhatsApp', en: 'Send on WhatsApp' },
  byMail: { fr: 'Envoyer par e-mail', en: 'Send by email' },
  direct: { fr: 'Ou directement', en: 'Or directly' },
  msg: { fr: 'Bonjour Joël, je cherche :', en: 'Hello Joël, I am looking for:' },
  foot: { fr: 'Rue dessinée et codée à Yaoundé.', en: 'Street drawn and coded in Yaoundé.' },
  backUp: { fr: 'Refaire un tour', en: 'Go round again' },
} satisfies Record<string, T>

export const trips: T[] = [
  { fr: 'Un site web', en: 'A website' },
  { fr: 'Une application mobile', en: 'A mobile app' },
  { fr: 'Un outil de gestion', en: 'A business tool' },
  { fr: 'Du renfort dans une équipe', en: 'Extra hands on a team' },
  { fr: 'Un poste à pourvoir', en: 'A job to fill' },
]

export const services: { title: T; items: string[]; font: string; color: string }[] = [
  { title: { fr: 'Sites et logiciels', en: 'Sites and software' }, font: 'Bowlby One', color: '#f7b500', items: ['Laravel', 'PHP 8', 'Vue 3', 'Nuxt', 'React', 'Next.js', 'Angular', 'TypeScript', 'Livewire'] },
  { title: { fr: 'Applis mobiles', en: 'Mobile apps' }, font: 'Shrikhand', color: '#fff3d6', items: ['Flutter', 'Google Play', 'Capacitor'] },
  { title: { fr: 'Paiements', en: 'Payments' }, font: 'Bungee', color: '#17130f', items: ['Orange Money', 'MTN MoMo', 'Stripe', 'PayPal', 'CinetPay', 'Flutterwave', 'InTouch'] },
  { title: { fr: 'Temps réel', en: 'Real time' }, font: 'Knewave', color: '#fff3d6', items: ['WebSockets', 'Laravel Reverb', 'Notifications'] },
  { title: { fr: 'Données', en: 'Data' }, font: 'Rammetto One', color: '#f7b500', items: ['PostgreSQL', 'MySQL', 'Redis'] },
  { title: { fr: 'Mise en ligne', en: 'Going live' }, font: 'Ranchers', color: '#17130f', items: ['Docker', 'Linux', 'Nginx', 'CI/CD'] },
  { title: { fr: 'Essais et finitions', en: 'Testing and finishing' }, font: 'Chango', color: '#fff3d6', items: ['PHPUnit', 'Pest', 'Figma', 'Moodle', 'Python', 'Node.js'] },
]

export const career: { from: string; to: T; place: string; role: T; text: T }[] = [
  {
    from: '2025', to: { fr: 'aujourd’hui', en: 'today' }, place: 'Freelance',
    role: { fr: 'Développeur web et mobile', en: 'Web and mobile developer' },
    text: { fr: 'Applications sur mesure, outils de gestion, reprise et maintenance de projets Laravel et Vue.', en: 'Custom applications, business tools, takeover and maintenance of Laravel and Vue projects.' },
  },
  {
    from: '2024', to: { fr: '2025', en: '2025' }, place: 'Laahtech',
    role: { fr: 'Développeur web', en: 'Web developer' },
    text: { fr: 'Plugins Moodle et Totara sur mesure, dont une passerelle de paiement.', en: 'Custom Moodle and Totara plugins, including a payment gateway.' },
  },
  {
    from: '2019', to: { fr: '2024', en: '2024' }, place: 'Kiroogames, Yaoundé',
    role: { fr: 'Développeur web', en: 'Web developer' },
    text: { fr: 'Serveurs et API Laravel, intégration de sept services de paiement, interfaces Vue.', en: 'Laravel servers and APIs, seven payment services integrated, Vue interfaces.' },
  },
  {
    from: '2019', to: { fr: '8 mois', en: '8 months' }, place: 'Expert3Dev, Yaoundé',
    role: { fr: 'Stage', en: 'Internship' },
    text: { fr: 'Intégration de contenus et petites fonctionnalités en HTML, CSS et JavaScript.', en: 'Content integration and small features in HTML, CSS and JavaScript.' },
  },
]
export const studies: T[] = [
  { fr: 'BTS Génie logiciel, Institut Siantou, Yaoundé (2017 – 2019)', en: 'BTS in software engineering (two-year degree), Institut Siantou, Yaoundé (2017 – 2019)' },
]

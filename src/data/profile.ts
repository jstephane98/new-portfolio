export const profile = {
  name: 'Joël Kamo',
  fullName: 'Kamo Piekam Stéphane Joël',
  firstName: 'Joël',
  role: 'Architecte de plateformes web',
  shortRole: 'Développeur Fullstack',
  location: 'Av. de Biyem-Assi, Yaoundé, Cameroun',
  city: 'Yaoundé, Cameroun',
  email: 'kamostephane@gmail.com',
  phone: '+237 656 55 28 58',

  // PDF hosting :
  // - resumeUrl : ouverture en visualisation (onglet)
  // - resumeDownloadUrl : déclenche le téléchargement direct
  // Pour héberger le PDF localement, place-le dans `/public/cv-joel-kamo.pdf`
  // puis remplace les deux URLs par '/cv-joel-kamo.pdf'.
  resumeUrl:
    'https://drive.google.com/file/d/1AlvmuTYyK4y2JWRNLHbAufCUU8MEZQqE/view?usp=sharing',
  resumeDownloadUrl:
    'https://drive.google.com/uc?export=download&id=1AlvmuTYyK4y2JWRNLHbAufCUU8MEZQqE',
  resumeFileName: 'Joel_Kamo_CV.pdf',

  social: {
    github: 'https://github.com/jstephane98',
    linkedin: 'https://www.linkedin.com/in/joel-kamo-147436193',
    x: 'https://x.com/StphaneJoel2',
  },

  tagline: 'Je conçois des plateformes web complexes — pas juste des sites.',

  intro:
    "Développeur fullstack spécialisé dans la conception de plateformes web orientées performance, logique métier et expérience utilisateur. Je construis des systèmes capables de gérer utilisateurs à grande échelle, paiements et transactions, processus métiers automatisés et interactions en temps réel.",

  // Résumé du CV (verbatim, ton plus institutionnel)
  cvSummary:
    "Développeur web, je possède un diplôme professionnel en génie logiciel et plus de quatre ans d'expérience dans le développement web. Je maîtrise les langages PHP 8+, HTML 5, CSS 3 et JS, ainsi que les frameworks Laravel, Vue.js, UIkit, Tailwind CSS et Bootstrap, et le LMS Moodle. Compétent en architecture microservice, organisation du travail et gestion des tâches. Passionné par les nouvelles technologies, je relève avec motivation les défis techniques. À la recherche d'un poste de développeur backend, frontend et/ou fullstack.",

  capabilities: [
    'Gérer des utilisateurs à grande échelle',
    'Traiter paiements & transactions sécurisés',
    'Automatiser des processus métiers',
    'Fonctionner en temps réel (WebSockets)',
    'Évoluer vers des produits SaaS complets',
  ],
} as const

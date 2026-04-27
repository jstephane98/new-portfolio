import type { Translatable } from '../i18n/translations'

export const profile = {
  name: 'Joël Kamo',
  fullName: 'Kamo Piekam Stéphane Joël',
  firstName: 'Joël',
  lastName: 'Kamo',

  location: {
    en: 'Av. de Biyem-Assi, Yaoundé, Cameroon',
    fr: 'Av. de Biyem-Assi, Yaoundé, Cameroun',
  } as Translatable,

  city: { en: 'Yaoundé, Cameroon', fr: 'Yaoundé, Cameroun' } as Translatable,

  email: 'kamostephane@gmail.com',
  phone: '+237 656 55 28 58',

  // CV PDF (Google Drive) — separate files per language.
  // EN: 1AlvmuTYyK4y2JWRNLHbAufCUU8MEZQqE
  // FR: 1ioPeOXOCI7RTsMOd7Grd5e59pc0JOpTw
  resumeUrl: {
    en: 'https://drive.google.com/file/d/1AlvmuTYyK4y2JWRNLHbAufCUU8MEZQqE/view?usp=drive_link',
    fr: 'https://drive.google.com/file/d/1ioPeOXOCI7RTsMOd7Grd5e59pc0JOpTw/view?usp=drive_link',
  } as Translatable,
  resumeDownloadUrl: {
    en: 'https://drive.google.com/uc?export=download&id=1AlvmuTYyK4y2JWRNLHbAufCUU8MEZQqE',
    fr: 'https://drive.google.com/uc?export=download&id=1ioPeOXOCI7RTsMOd7Grd5e59pc0JOpTw',
  } as Translatable,
  resumeFileName: {
    en: 'Joel_Kamo_Resume.pdf',
    fr: 'Joel_Kamo_CV.pdf',
  } as Translatable,

  social: {
    github: 'https://github.com/jstephane98',
    linkedin: 'https://www.linkedin.com/in/joel-kamo-147436193',
    x: 'https://x.com/StphaneJoel2',
  },

  // Summary used inside the CV section profile card
  cvSummary: {
    en: "Web developer with a higher technical diploma in software engineering and 4+ years of experience in web development. Proficient with PHP 8+, HTML5, CSS3, JS, and frameworks Laravel, Vue.js, UIkit, Tailwind CSS, Bootstrap, and the Moodle LMS. Skilled in microservice architecture, work organization and task management. Open to backend, frontend or full-stack roles.",
    fr: "Développeur web, je possède un diplôme professionnel en génie logiciel et plus de quatre ans d'expérience dans le développement web. Je maîtrise les langages PHP 8+, HTML 5, CSS 3 et JS, ainsi que les frameworks Laravel, Vue.js, UIkit, Tailwind CSS et Bootstrap, et le LMS Moodle. Compétent en architecture microservice, organisation du travail et gestion des tâches. Passionné par les nouvelles technologies, je relève avec motivation les défis techniques. À la recherche d'un poste de développeur backend, frontend et/ou fullstack.",
  } as Translatable,
} as const

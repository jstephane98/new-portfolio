export type Lang = 'fr' | 'en'
export type T<V = string> = Record<Lang, V>

export type Shot = { src: string; w: number; h: number; alt: T }

export type Project = {
  id: string
  name: string
  /** Kind of shop it became on the street */
  kind: T
  year: string
  /** What it is, in one sentence */
  what: T
  /** Work done */
  did: T<string[]>
  /** Honest state of the project. Omitted when there is nothing certain to say. */
  state?: T
  stack: string[]
  link?: { href: string; label: T }
  shots?: Shot[]
  /** Panel colours: background, ink, accent */
  paint: [string, string, string]
  font: string
}

const wide = (src: string, w: number, h: number, fr: string, en: string): Shot => ({
  src: `/projets/${src}.webp`, w, h, alt: { fr, en },
})

export const projects: Project[] = [
  {
    id: 'flashget', name: 'FlashGet', year: '2026',
    kind: { fr: 'Dépôt', en: 'Depot' },
    what: {
      fr: 'Un gestionnaire de téléchargements pour Windows et Linux. Quand la connexion coupe, il reprend là où il s’était arrêté.',
      en: 'A download manager for Windows and Linux. When the connection drops, it picks up where it stopped.',
    },
    did: {
      fr: [
        'Chaque fichier est découpé et téléchargé sur 32 connexions au maximum.',
        'Une extension Chrome, Edge et Brave envoie les téléchargements du navigateur vers l’application.',
        'File d’attente, planificateur horaire, limite de vitesse et mises à jour signées.',
      ],
      en: [
        'Each file is split and downloaded over up to 32 connections.',
        'A Chrome, Edge and Brave extension hands browser downloads to the app.',
        'Queue, time scheduler, speed limit and signed updates.',
      ],
    },
    state: { fr: 'Publié, version 2.2.0', en: 'Released, version 2.2.0' },
    stack: ['Rust', 'Tauri', 'TypeScript'],
    link: { href: 'https://github.com/jstephane98/FlashGet', label: { fr: 'Voir le code et télécharger', en: 'See the code and download' } },
    shots: [
      wide('flashget-1', 1400, 875, 'Liste des téléchargements en cours dans FlashGet', 'FlashGet list of running downloads'),
      wide('flashget-2', 1400, 875, 'Choix de la qualité d’une vidéo avant de la télécharger', 'Choosing a video quality before downloading'),
      wide('flashget-3', 1400, 875, 'Bibliothèque des téléchargements terminés', 'Library of completed downloads'),
    ],
    paint: ['#1d3a5f', '#fff3d6', '#f7b500'], font: 'Bowlby One',
  },
  {
    id: 'serena', name: 'Serena', year: '2026',
    kind: { fr: 'Gare des motos', en: 'Moto stand' },
    what: {
      fr: 'Courses, repas et colis dans une seule application de mobilité, avec suivi en direct sur la carte.',
      en: 'Rides, meals and parcels in a single mobility app, tracked live on the map.',
    },
    did: {
      fr: [
        'Quatre applications Android : passager, chauffeur, flotte et marchand.',
        'Suivi de la course en direct, du départ à l’arrivée.',
        'Paiement en espèces ou par Mobile Money.',
      ],
      en: [
        'Four Android apps: passenger, driver, fleet and merchant.',
        'Live tracking from pick-up to drop-off.',
        'Payment in cash or with Mobile Money.',
      ],
    },
    state: { fr: 'Bêta interne', en: 'Internal beta' },
    stack: ['Flutter', 'Mobile Money'],
    shots: [wide('serena-1', 1400, 875, 'Site de présentation de Serena', 'Serena presentation site')],
    paint: ['#0f4a36', '#fff3d6', '#e8b04a'], font: 'Rammetto One',
  },
  {
    id: 'maisha', name: 'Maisha', year: '2025 – 2026',
    kind: { fr: 'Parfumerie', en: 'Perfume shop' },
    what: {
      fr: 'La boutique en ligne d’un bar à parfums de Yaoundé, et l’outil de gestion qui tourne derrière.',
      en: 'The online store of a perfume bar in Yaoundé, and the management tool behind it.',
    },
    did: {
      fr: [
        'Boutique, caisse, stock, achats et livraisons partagent les mêmes données.',
        'Promotions, fidélité, espace vendeurs et cartes cadeaux.',
        'Comptabilité, trésorerie, ressources humaines et paie.',
      ],
      en: [
        'Store, till, stock, purchasing and deliveries share the same data.',
        'Promotions, loyalty, vendor area and gift cards.',
        'Accounting, treasury, HR and payroll.',
      ],
    },
    state: { fr: 'En ligne', en: 'Live' },
    stack: ['Laravel', 'Nuxt', 'Vue 3', 'Leaflet'],
    link: { href: 'https://maisha.cm', label: { fr: 'Visiter maisha.cm', en: 'Visit maisha.cm' } },
    shots: [wide('maisha-1', 1400, 875, 'Page d’accueil de maisha.cm pendant les fêtes', 'maisha.cm home page during the holidays')],
    paint: ['#a3182f', '#fff3d6', '#f2b84b'], font: 'Shrikhand',
  },
  {
    id: 'gaetan', name: 'Gaëtan des Filles', year: '2026',
    kind: { fr: 'Prêt-à-porter', en: 'Clothing shop' },
    what: {
      fr: 'Tout l’équipement d’une boutique de mode du Carrefour Ekounou : la vitrine, la gestion, la caisse et les livraisons.',
      en: 'Everything a fashion shop at Carrefour Ekounou needs: storefront, back office, till and deliveries.',
    },
    did: {
      fr: [
        'Une caisse qui continue de vendre quand le réseau tombe.',
        'Une boutique bilingue avec panier, zones de livraison et paiement à la livraison.',
        'Dix-huit écrans de gestion : stock, achats, dépenses, marges, inventaire.',
      ],
      en: [
        'A till that keeps selling when the network goes down.',
        'A bilingual store with basket, delivery zones and cash on delivery.',
        'Eighteen back-office screens: stock, purchasing, expenses, margins, stocktaking.',
      ],
    },
    state: { fr: 'Livré', en: 'Delivered' },
    stack: ['React', 'Next.js', 'TypeScript', 'Tauri', 'SQLite'],
    shots: [
      wide('gaetan-1', 1400, 835, 'Accueil de la boutique en ligne', 'Online store home page'),
      wide('gaetan-2', 1400, 835, 'Connexion à la console de gestion', 'Back office sign-in'),
    ],
    paint: ['#e36a8b', '#24121a', '#fff3d6'], font: 'Chango',
  },
  {
    id: 'paiements', name: 'Sept paiements', year: '2019 – 2024',
    kind: { fr: 'Call-box', en: 'Call box' },
    what: {
      fr: 'Sept façons de payer derrière une seule porte : le site appelle toujours la même API, quel que soit l’opérateur.',
      en: 'Seven ways to pay behind one door: the site always calls the same API, whatever the operator.',
    },
    did: {
      fr: [
        'PayPal, Stripe, Orange Money, MTN MoMo, CinetPay, Flutterwave et InTouch.',
        'Abonnements et paiements ponctuels.',
        'Réception des confirmations et rapprochement des transactions.',
      ],
      en: [
        'PayPal, Stripe, Orange Money, MTN MoMo, CinetPay, Flutterwave and InTouch.',
        'Subscriptions and one-off payments.',
        'Payment confirmations received and transactions reconciled.',
      ],
    },
    stack: ['Laravel', 'PHP', 'Webhooks'],
    paint: ['#f7b500', '#17130f', '#b8492b'], font: 'Bungee',
  },
  {
    id: 'mboa', name: 'Mboa', year: '2026',
    kind: { fr: 'École', en: 'School' },
    what: {
      fr: 'La gestion d’une école, pensée pour les endroits où Internet va et vient.',
      en: 'School management designed for places where the internet comes and goes.',
    },
    did: {
      fr: [
        'Un serveur dans l’école, synchronisé avec le cloud dès que le réseau revient.',
        'Notes, moyennes, bulletins PDF, présences, frais de scolarité.',
        'Chaque établissement garde ses données séparées.',
      ],
      en: [
        'A server inside the school, synced with the cloud when the network returns.',
        'Marks, averages, PDF report cards, attendance, school fees.',
        'Each school keeps its data separate.',
      ],
    },
    state: { fr: 'En développement', en: 'In development' },
    stack: ['Laravel', 'Vue 3', 'PostgreSQL', 'Docker'],
    paint: ['#e9d6a6', '#1b2a4a', '#b8492b'], font: 'Ranchers',
  },
  {
    id: 'd0', name: 'D0 Football', year: '2026',
    kind: { fr: 'Terrain du quartier', en: 'Neighbourhood pitch' },
    what: {
      fr: 'Au Cameroun, un « 2-0 » est une association où deux équipes d’amis s’affrontent toute la saison. D0 en tient les comptes.',
      en: 'In Cameroon, a “2-0” is a club where two teams of friends play each other all season. D0 keeps the books.',
    },
    did: {
      fr: [
        'Matchs, buteurs, passeurs, homme du match et classements.',
        'Cotisations, trésorerie et cagnottes d’entraide.',
        'Rôles du bureau et permissions membre par membre.',
      ],
      en: [
        'Matches, scorers, assists, man of the match and tables.',
        'Dues, treasury and mutual-aid pots.',
        'Committee roles and per-member permissions.',
      ],
    },
    stack: ['Laravel', 'Vue 3', 'TypeScript', 'Capacitor'],
    paint: ['#2f7d3b', '#fff3d6', '#f7b500'], font: 'Knewave',
  },
  {
    id: 'fcm', name: 'First Choice Medical', year: '2026',
    kind: { fr: 'Clinique', en: 'Clinic' },
    what: {
      fr: 'Le site d’une entreprise du Minnesota qui gère la facturation des cabinets médicaux américains.',
      en: 'The website of a Minnesota company that handles billing for American medical practices.',
    },
    did: {
      fr: [
        'Huit services présentés, demande de consultation et formulaire de contact.',
        'Site en anglais américain, documentation livrée dans les deux langues.',
        'Référencement, règles de confidentialité et guide de déploiement.',
      ],
      en: [
        'Eight services, a consultation request and a contact form.',
        'American English site, documentation delivered in both languages.',
        'SEO, privacy rules and a deployment guide.',
      ],
    },
    stack: ['Laravel', 'Vue 3', 'Inertia', 'Tailwind CSS'],
    paint: ['#dfeee6', '#123b3a', '#c8323b'], font: 'Bowlby One',
  },
  {
    id: 'djaboo', name: 'Djaboo', year: '2026',
    kind: { fr: 'Cabinet de gestion', en: 'Business office' },
    what: {
      fr: 'Devis, factures et projets dans la poche : l’application mobile d’un logiciel de gestion français pour petites entreprises.',
      en: 'Quotes, invoices and projects in your pocket: the mobile app of a French business tool for small companies.',
    },
    did: {
      fr: [
        'Application Flutter : clients, devis, factures, dépenses, projets, temps passé.',
        'Contributions au logiciel web : interface, traductions et API pour le mobile.',
        'Publication sur Google Play.',
      ],
      en: [
        'Flutter app: clients, quotes, invoices, expenses, projects, time tracking.',
        'Contributions to the web product: interface, translations and mobile API.',
        'Published on Google Play.',
      ],
    },
    state: { fr: 'Publié sur Google Play', en: 'On Google Play' },
    stack: ['Flutter', 'Laravel', 'Livewire'],
    link: { href: 'https://play.google.com/store/apps/details?id=com.djaboo.djaboo_app_mobile', label: { fr: 'Ouvrir sur Google Play', en: 'Open on Google Play' } },
    shots: [
      wide('djaboo-1', 333, 592, 'Tableau de bord de l’application Djaboo', 'Djaboo app dashboard'),
      wide('djaboo-2', 333, 592, 'Liste des factures', 'Invoice list'),
      wide('djaboo-3', 333, 592, 'Liste des devis', 'Quote list'),
      wide('djaboo-4', 333, 592, 'Suivi du temps', 'Time tracking'),
    ],
    paint: ['#4a3fb5', '#fff3d6', '#f7b500'], font: 'Ranchers',
  },
  {
    id: 'kaplace', name: 'Kaplace & Holaconnect', year: '2025 – 2026',
    kind: { fr: 'Siège', en: 'Head office' },
    what: {
      fr: 'L’intérieur d’une entreprise de plusieurs villes : Kaplace gère les équipes et l’argent, Holaconnect les fait se parler.',
      en: 'The inside of a multi-city company: Kaplace runs people and money, Holaconnect gets them talking.',
    },
    did: {
      fr: [
        'Pointage, plannings, congés, paie, bulletins et ordres de virement.',
        'Caisses, budgets, stocks, maintenance et rapports par agence.',
        'Messagerie, canaux, appels et notifications, sur le web et sur téléphone.',
      ],
      en: [
        'Clocking in, schedules, leave, payroll, payslips and transfer orders.',
        'Tills, budgets, stock, maintenance and per-branch reports.',
        'Messaging, channels, calls and notifications, on web and phone.',
      ],
    },
    stack: ['Laravel', 'Vue 3', 'Reverb', 'Capacitor', 'Firebase'],
    paint: ['#a8431f', '#fff3d6', '#f7b500'], font: 'Bungee',
  },
  {
    id: 'dockside', name: 'Dockside', year: '2026',
    kind: { fr: 'Garage', en: 'Garage' },
    what: {
      fr: 'Un atelier pour serveurs : on y met un site en ligne sans ouvrir de terminal.',
      en: 'A workshop for servers: put a site online without opening a terminal.',
    },
    did: {
      fr: [
        'Sites, bases de données, certificats, pare-feu et tâches planifiées.',
        'Déploiement depuis Git, sauvegardes et surveillance.',
        'Équipes, double authentification et abonnements.',
      ],
      en: [
        'Sites, databases, certificates, firewall and scheduled tasks.',
        'Git deployments, backups and monitoring.',
        'Teams, two-factor sign-in and subscriptions.',
      ],
    },
    state: { fr: 'En développement', en: 'In development' },
    stack: ['Laravel', 'Vue 3', 'Linux', 'Nginx', 'Stripe'],
    paint: ['#2b4a78', '#fff3d6', '#f7b500'], font: 'Knewave',
  },
  {
    id: 'fahrlund', name: 'Fahrlund', year: '2026',
    kind: { fr: 'Parc auto', en: 'Car lot' },
    what: {
      fr: 'Un site allemand de voitures d’occasion à prix affichés, où l’on réserve sa voiture 48 heures sans payer.',
      en: 'A German used-car site with posted prices, where you can hold a car for 48 hours free of charge.',
    },
    did: {
      fr: [
        'La page prend la couleur de la voiture affichée.',
        'Réservations qui expirent seules, avec e-mails et limites par client.',
        'Administration en allemand, anglais et français.',
      ],
      en: [
        'The page takes on the colour of the car on display.',
        'Bookings that expire on their own, with emails and per-customer limits.',
        'Admin area in German, English and French.',
      ],
    },
    state: { fr: 'En préparation', en: 'In preparation' },
    stack: ['Next.js', 'React', 'PostgreSQL', 'Docker'],
    paint: ['#31506b', '#fff3d6', '#e5532d'], font: 'Rammetto One',
  },
  {
    id: 'jeux', name: 'Salle de jeux', year: '2026',
    kind: { fr: 'Client confidentiel', en: 'Confidential client' },
    what: {
      fr: 'Une plateforme de jeux en ligne et en boutique : tirages en direct, portefeuille unique, caisse et administration.',
      en: 'A gaming platform for web and shops: live draws, one wallet, till and admin.',
    },
    did: {
      fr: [
        'Des tirages partagés par tous les joueurs à la même seconde.',
        'Un portefeuille commun à tous les jeux et des tirages vérifiables après coup.',
        'Plus de 1 800 tests automatiques sur le serveur et l’interface.',
      ],
      en: [
        'Draws shared by every player at the same second.',
        'One wallet across all games, and draws anyone can verify afterwards.',
        'More than 1,800 automated tests on server and interface.',
      ],
    },
    state: { fr: 'Nom du client gardé secret', en: 'Client name withheld' },
    stack: ['Laravel', 'Nuxt', 'PostgreSQL', 'Redis', 'WebSockets', 'PixiJS'],
    paint: ['#3b1750', '#fff3d6', '#ff5fa2'], font: 'Bungee',
  },
  {
    id: 'stade', name: 'Le stade', year: '2026',
    kind: { fr: 'Deux projets de football', en: 'Two football projects' },
    what: {
      fr: 'Une proposition de site pour le football camerounais, et un jeu de tirs au but qui se joue la nuit.',
      en: 'A proposed website for Cameroonian football, and a penalty shoot-out game played at night.',
    },
    did: {
      fr: [
        'Site : calendrier, classements, billetterie, boutique avec flocage et saisie des scores.',
        'Contrôle des billets par QR code, même sans réseau.',
        'Jeu « Coupe des Étoiles » : stade modélisé dans Blender, gardien qui progresse, cinq tirs par séance.',
      ],
      en: [
        'Site: fixtures, tables, tickets, shop with shirt printing and score entry.',
        'QR ticket checks, even offline.',
        '“Coupe des Étoiles” game: stadium modelled in Blender, a keeper that gets better, five shots a round.',
      ],
    },
    state: {
      fr: 'Prototypes. Le site est une proposition personnelle, pas le site officiel de la FECAFOOT.',
      en: 'Prototypes. The site is a personal proposal, not the official FECAFOOT website.',
    },
    stack: ['Next.js', 'Payload CMS', 'PostgreSQL', 'Godot', 'Blender'],
    shots: [
      wide('fecafoot-1', 1400, 875, 'Accueil du prototype de site de football', 'Home page of the football site prototype'),
      wide('fecafoot-2', 1400, 1077, 'Saisie d’une feuille de match', 'Entering a match sheet'),
      wide('fecafoot-3', 1400, 1074, 'Boutique avec flocage du maillot', 'Shop with shirt printing'),
      wide('coupe-1', 1400, 788, 'Le jeu de tirs au but, joueurs encore provisoires', 'The penalty game, players still placeholders'),
    ],
    paint: ['#0e5a3a', '#fff3d6', '#f7b500'], font: 'Bowlby One',
  },
]

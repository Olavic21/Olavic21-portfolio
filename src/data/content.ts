/**
 * Contenu bilingue du portfolio.
 * Source unique de vérité : aucun texte provenant d'un autre fichier d'interface.
 */

export type Language = 'FR' | 'EN'
export type SectionId =
  | 'home'
  | 'about'
  | 'skills'
  | 'projects'
  | 'experience'
  | 'contact'
export type Accent = 'cyan' | 'blue' | 'purple'
export type DomainKey = 'cloud' | 'network' | 'security'

export interface NavItem {
  id: SectionId
  label: string
}

export interface InfoCard {
  number: string
  title: string
  description: string
}

export interface SkillGroup {
  number: string
  title: string
  description: string
  skills: string[]
  color: Accent
}

export interface Project {
  number: string
  name: string
  github: string
  category: string
  description: string
  roles: string[]
  contribution?: string
  team?: string
  technologies: string[]
  type: 'featured' | 'other'
  image?: string
  imageAlt?: string
  imageWidth?: number
  imageHeight?: number
}

export interface DomainInfo {
  key: DomainKey
  label: string
  title: string
  subtitle: string
  description: string
  color: Accent
}

export interface SiteContent {
  nav: NavItem[]
  hero: {
    greeting: string
    role: string
    level: string
    description: string
    explore: string
    contact: string
    availability: string
    location: string
    github: string
    scroll: string
  }
  about: {
    eyebrow: string
    title: string
    highlight: string
    intro: string
    paragraph: string
    quote: string
    portraitAlt: string
    cards: InfoCard[]
  }
  skills: {
    eyebrow: string
    title: string
    highlight: string
    description: string
    groups: SkillGroup[]
  }
  projects: {
    eyebrow: string
    title: string
    highlight: string
    description: string
    featuredLabel: string
    otherLabel: string
    contributionLabel: string
    github: string
    projects: Project[]
  }
  experience: {
    eyebrow: string
    title: string
    highlight: string
    context: string
    name: string
    description: string
    role: string
    technologies: string[]
    github: string
  }
  contact: {
    eyebrow: string
    title: string
    highlight: string
    description: string
    emailLabel: string
    locationLabel: string
    location: string
    formTitle: string
    name: string
    email: string
    subject: string
    message: string
    send: string
    availability: string
  }
  footer: {
    tagline: string
    description: string
    navigation: string
    connect: string
    connectDescription: string
    contact: string
    rights: string
    backToTop: string
  }
  domains: DomainInfo[]
}

export const NAV_ITEMS: readonly SectionId[] = [
  'home',
  'about',
  'skills',
  'projects',
  'experience',
  'contact',
]

export const PROFILE = {
  name: 'OLAMA VICTOIRE AIMÉ',
  handle: 'OLAVIC21',
  signature: 'Beyond Code. Building the Digital World.',
  email: 'aimeolama27@gmail.com',
  github: 'https://github.com/Olavic21',
  linkedin: 'https://www.linkedin.com/in/olama-aime-021vic',
  school: "SUP'PTIC",
  level: 'ITT3-IR',
} as const

export const content: Record<Language, SiteContent> = {
  FR: {
    nav: [
      { id: 'home', label: 'Accueil' },
      { id: 'about', label: 'À propos' },
      { id: 'skills', label: 'Compétences' },
      { id: 'projects', label: 'Projets' },
      { id: 'experience', label: 'Expérience' },
      { id: 'contact', label: 'Contact' },
    ],
    hero: {
      greeting: 'BONJOUR, JE SUIS',
      role: "Étudiant ingénieur en travaux télécoms — SUP'PTIC",
      level: 'ITT3-IR',
      description:
        'Je conçois et explore des solutions numériques à travers le développement logiciel, le cloud computing, les réseaux et la cybersécurité.',
      explore: 'Explorer mon univers',
      contact: 'Me contacter',
      availability: 'Disponible pour de nouvelles opportunités',
      location: 'Yaoundé, Cameroun',
      github: 'Profil GitHub',
      scroll: 'Faire défiler',
    },
    about: {
      eyebrow: 'DÉCOUVRONS MON UNIVERS',
      title: 'Au-delà du code,',
      highlight: 'une vision.',
      intro:
        'Je suis un futur ingénieur passionné par les technologies numériques et la conception de solutions innovantes.',
      paragraph:
        "Actuellement étudiant à SUP’PTIC, je développe progressivement mes compétences dans plusieurs domaines de l'informatique et des télécommunications. J'aime comprendre comment les systèmes fonctionnent, explorer de nouvelles technologies et transformer des idées en réalisations concrètes.",
      quote:
        'La technologie prend tout son sens lorsqu’elle permet de construire quelque chose d’utile.',
      portraitAlt:
        "Portrait d'Olama Victoire Aimé, étudiant ingénieur à SUP'PTIC, en costume gris et nœud papillon.",
      cards: [
        {
          number: '01',
          title: 'Formation',
          description:
            "Étudiant ingénieur à SUP’PTIC (ITT3-IR), avec un intérêt particulier pour les systèmes informatiques et les télécommunications.",
        },
        {
          number: '02',
          title: 'Exploration',
          description:
            'Développement logiciel, Cloud Computing, ingénierie réseau et cybersécurité.',
        },
        {
          number: '03',
          title: 'Vision',
          description:
            'Concevoir des solutions fiables, évolutives et pertinentes pour répondre aux défis numériques.',
        },
      ],
    },
    skills: {
      eyebrow: 'MON ENVIRONNEMENT TECHNIQUE',
      title: 'Mes compétences',
      highlight: '& technologies.',
      description:
        'Les outils, technologies et domaines que j’utilise ou que j’explore pour concevoir des solutions numériques.',
      groups: [
        {
          number: '01',
          title: 'Développement logiciel',
          description: 'Conception et développement d’applications.',
          skills: ['Python', 'JavaScript', 'TypeScript', 'React', 'FastAPI'],
          color: 'cyan',
        },
        {
          number: '02',
          title: 'Cloud & DevOps',
          description: 'Infrastructures, conteneurisation et déploiement.',
          skills: ['Docker', 'Linux', 'Git', 'GitHub', 'CI/CD'],
          color: 'blue',
        },
        {
          number: '03',
          title: 'Réseaux',
          description: 'Architecture et administration des infrastructures.',
          skills: ['TCP/IP', 'Routage', 'Commutation', 'EVE-NG', 'VPN'],
          color: 'purple',
        },
        {
          number: '04',
          title: 'Cybersécurité',
          description: 'Protection des systèmes et des communications.',
          skills: ['OPNsense', 'IPsec', 'Firewall', 'Sécurité réseau'],
          color: 'cyan',
        },
        {
          number: '05',
          title: 'Bases de données',
          description: 'Stockage et gestion des données.',
          skills: ['PostgreSQL', 'SQL', 'Modélisation'],
          color: 'blue',
        },
      ],
    },
    projects: {
      eyebrow: 'MES RÉALISATIONS',
      title: 'Des projets,',
      highlight: 'des solutions concrètes.',
      description:
        'Des expériences de développement, des collaborations et des initiatives personnelles à travers lesquelles je transforme des idées en solutions numériques.',
      featuredLabel: 'PROJETS COLLABORATIFS',
      otherLabel: 'AUTRES RÉALISATIONS',
      contributionLabel: 'MA CONTRIBUTION',
      github: 'Voir sur GitHub',
      projects: [
        {
          number: '01',
          name: 'SUP’ONE AI',
          github: 'https://github.com/nkoumougrinnel/SupOneAI',
          category: 'ARTIFICIAL INTELLIGENCE',
          description:
            'Un assistant conversationnel intelligent développé pour le Club Informatique SUP’PTIC. Le projet exploite une architecture RAG pour fournir des réponses contextualisées et faciliter l’accès à l’information.',
          roles: ['Backend Developer'],
          technologies: [
            'Python',
            'Django',
            'FAISS',
            'Sentence Transformers',
            'Google Gemini',
          ],
          type: 'featured',
          image: '/images/projects/supone-ai.jpg',
          imageAlt:
            "Capture du chat SUP'ONE AI : conversation sur l'histoire de SUP'PTIC.",
          imageWidth: 486,
          imageHeight: 1080,
        },
        {
          number: '02',
          name: 'Lekki',
          github: 'https://github.com/nkoumougrinnel/Lekki',
          category: 'AI & KNOWLEDGE MANAGEMENT',
          description:
            'Une plateforme intelligente de gestion documentaire organisée en workspaces. Son assistant IA analyse les documents pour répondre aux questions, générer des quiz et des évaluations et accompagner les utilisateurs dans leurs révisions.',
          roles: ['Backend Developer', 'Database Manager'],
          technologies: [
            'Python',
            'FastAPI',
            'SQLAlchemy',
            'SQLite',
            'Google GenAI',
          ],
          type: 'featured',
          image: '/images/projects/Lekki.png',
          imageAlt:
            "Interface Lekki : espace de révision ITT2 avec sources, quiz et assistant Lekki AI.",
          imageWidth: 1911,
          imageHeight: 911,
        },
        {
          number: '03',
          name: 'NOH-CloudMesh',
          github: 'https://github.com/Olavic21/NOH-CloudMesh',
          category: 'NETWORKING & SOFTWARE ENGINEERING',
          description:
            'Une application collaborative de communication et de partage en environnement réseau. Le projet repose sur une architecture client-serveur utilisant TCP et des échanges JSON.',
          roles: ['Backend Developer', 'Full-Stack Developer'],
          contribution:
            'Développement backend et réalisation full-stack d’une fonctionnalité de traitement des requêtes et de séparation des comptes.',
          technologies: [
            'Dart',
            'Flutter',
            'PostgreSQL',
            'TCP',
            'JSON',
            'Ubuntu Server',
          ],
          team: 'Équipe de 3 collaborateurs',
          type: 'featured',
        },
        {
          number: '04',
          name: 'CampusFlow',
          github: 'https://github.com/Olavic21/CampusFlow',
          category: 'SMART CAMPUS',
          description:
            'Une plateforme numérique destinée à améliorer l’expérience universitaire grâce à des fonctionnalités de navigation, de gestion des flux et d’exploitation intelligente des données du campus.',
          roles: ['Project Developer'],
          technologies: [
            'React',
            'TypeScript',
            'Tailwind CSS',
            'FastAPI',
            'SQLite',
          ],
          type: 'other',
          image: '/images/projects/Campusflow.png',
          imageAlt:
            "Application CampusFlow : carte du campus SUP'PTIC avec bâtiments, itinéraires et légende.",
          imageWidth: 1912,
          imageHeight: 921,
        },
        {
          number: '05',
          name: 'NetWatch Cloud',
          github: 'https://github.com/Olavic21/netwatch-cloud',
          category: 'CLOUD & NETWORK MONITORING',
          description:
            'Une plateforme de supervision permettant de surveiller la disponibilité des équipements réseau et de centraliser les informations de monitoring.',
          roles: ['Project Developer'],
          technologies: ['Python', 'FastAPI', 'PostgreSQL', 'Docker'],
          type: 'other',
        },
        {
          number: '06',
          name: 'ScolarNova',
          github: 'https://github.com/Olavic21/ScolarNova',
          category: 'UNIVERSITY MANAGEMENT',
          description:
            'Une application de gestion de la scolarité universitaire reposant sur une architecture frontend/backend et une base de données centralisée.',
          roles: ['Backend Developer'],
          technologies: ['Python', 'FastAPI', 'PostgreSQL', 'JWT', 'Docker'],
          type: 'other',
        },
      ],
    },
    experience: {
      eyebrow: 'EXPÉRIENCE PROFESSIONNELLE',
      title: 'Une expérience',
      highlight: 'sur le terrain.',
      context: 'CAMTEL — Douala',
      name: 'CAMTEL-OnePortal',
      description:
        'Participation au développement d’une plateforme web de présentation et de gestion des produits de CAMTEL, dans le cadre de mon expérience au sein de l’entreprise.',
      role: 'Development Contributor',
      technologies: [
        'React',
        'TypeScript',
        'Django REST Framework',
        'PostgreSQL',
        'Docker',
      ],
      github: 'https://github.com/Olavic21/CAMTEL-OnePortal',
    },
    contact: {
      eyebrow: 'ENTRONS EN CONTACT',
      title: 'Une idée ?',
      highlight: 'Construisons-la ensemble.',
      description:
        'Tu as un projet, une opportunité de collaboration ou simplement envie d’échanger autour des technologies ? Ma boîte mail est ouverte.',
      emailLabel: 'MON ADRESSE E-MAIL',
      locationLabel: 'LOCALISATION',
      location: 'Yaoundé, Cameroun',
      formTitle: 'Envoyer un message',
      name: 'Ton nom',
      email: 'Ton adresse e-mail',
      subject: 'Sujet du message',
      message: 'Écris ton message ici...',
      send: 'Envoyer le message',
      availability: 'Disponible pour échanger et collaborer',
    },
    footer: {
      tagline: 'DIGITAL UNIVERSE',
      description:
        'Je conçois des solutions numériques à la croisée du développement logiciel, du cloud et des réseaux.',
      navigation: 'Navigation',
      connect: 'Restons connectés',
      connectDescription:
        'Une idée, un projet ou une opportunité ? Échangeons ensemble.',
      contact: 'Me contacter',
      rights: 'Tous droits réservés.',
      backToTop: 'Retour en haut',
    },
    domains: [
      {
        key: 'cloud',
        label: 'CLOUD',
        title: 'CLOUD COMPUTING',
        subtitle: 'Building scalable digital infrastructures.',
        description:
          'Exploration des infrastructures cloud, de la virtualisation, de Docker, du déploiement et de l’orchestration des services numériques.',
        color: 'cyan',
      },
      {
        key: 'network',
        label: 'NETWORK',
        title: 'NETWORK ENGINEERING',
        subtitle: 'Connecting systems. Enabling communication.',
        description:
          'Conception, administration et sécurisation des réseaux informatiques, routage, commutation et infrastructures de communication.',
        color: 'blue',
      },
      {
        key: 'security',
        label: 'CYBERSECURITY',
        title: 'CYBERSECURITY',
        subtitle: 'Protecting the digital world.',
        description:
          'Exploration de la sécurité des systèmes, des VPN, de la sécurité réseau, des audits et des mécanismes de protection.',
        color: 'purple',
      },
    ],
  },
  EN: {
    nav: [
      { id: 'home', label: 'Home' },
      { id: 'about', label: 'About' },
      { id: 'skills', label: 'Skills' },
      { id: 'projects', label: 'Projects' },
      { id: 'experience', label: 'Experience' },
      { id: 'contact', label: 'Contact' },
    ],
    hero: {
      greeting: 'HELLO, I AM',
      role: "Engineering student in telecommunications — SUP'PTIC",
      level: 'ITT3-IR',
      description:
        'I design and explore digital solutions through software development, cloud computing, networking and cybersecurity.',
      explore: 'Explore my universe',
      contact: 'Get in touch',
      availability: 'Open to new opportunities',
      location: 'Yaoundé, Cameroon',
      github: 'GitHub profile',
      scroll: 'Scroll down',
    },
    about: {
      eyebrow: 'DISCOVER MY UNIVERSE',
      title: 'Beyond code,',
      highlight: 'a vision.',
      intro:
        'I am a future engineer passionate about digital technologies and building innovative solutions.',
      paragraph:
        'Currently studying at SUP’PTIC, I am progressively developing my skills across several areas of computing and telecommunications. I enjoy understanding how systems work, exploring new technologies and turning ideas into practical solutions.',
      quote:
        'Technology becomes meaningful when it helps build something useful.',
      portraitAlt:
        "Portrait of Olama Victoire Aimé, engineering student at SUP'PTIC, wearing a grey suit and bow tie.",
      cards: [
        {
          number: '01',
          title: 'Education',
          description:
            'Engineering student at SUP’PTIC (ITT3-IR), particularly interested in computer systems and telecommunications.',
        },
        {
          number: '02',
          title: 'Exploration',
          description:
            'Software development, Cloud Computing, network engineering and cybersecurity.',
        },
        {
          number: '03',
          title: 'Vision',
          description:
            'Building reliable, scalable and meaningful solutions to address digital challenges.',
        },
      ],
    },
    skills: {
      eyebrow: 'MY TECHNICAL ENVIRONMENT',
      title: 'My skills',
      highlight: '& technologies.',
      description:
        'The tools, technologies and fields I use or explore to build digital solutions.',
      groups: [
        {
          number: '01',
          title: 'Software Development',
          description: 'Application design and development.',
          skills: ['Python', 'JavaScript', 'TypeScript', 'React', 'FastAPI'],
          color: 'cyan',
        },
        {
          number: '02',
          title: 'Cloud & DevOps',
          description: 'Infrastructure, containerization and deployment.',
          skills: ['Docker', 'Linux', 'Git', 'GitHub', 'CI/CD'],
          color: 'blue',
        },
        {
          number: '03',
          title: 'Networking',
          description:
            'Network architecture and infrastructure administration.',
          skills: ['TCP/IP', 'Routing', 'Switching', 'EVE-NG', 'VPN'],
          color: 'purple',
        },
        {
          number: '04',
          title: 'Cybersecurity',
          description: 'Systems and communications protection.',
          skills: ['OPNsense', 'IPsec', 'Firewall', 'Network Security'],
          color: 'cyan',
        },
        {
          number: '05',
          title: 'Databases',
          description: 'Data storage and management.',
          skills: ['PostgreSQL', 'SQL', 'Data Modeling'],
          color: 'blue',
        },
      ],
    },
    projects: {
      eyebrow: 'MY WORK',
      title: 'Projects,',
      highlight: 'real-world solutions.',
      description:
        'Development experiences, collaborations and personal initiatives through which I turn ideas into digital solutions.',
      featuredLabel: 'COLLABORATIVE PROJECTS',
      otherLabel: 'OTHER PROJECTS',
      contributionLabel: 'MY CONTRIBUTION',
      github: 'View on GitHub',
      projects: [
        {
          number: '01',
          name: 'SUP’ONE AI',
          github: 'https://github.com/nkoumougrinnel/SupOneAI',
          category: 'ARTIFICIAL INTELLIGENCE',
          description:
            'An intelligent conversational assistant developed for the SUP’PTIC Computer Science Club. The project uses a RAG architecture to provide contextual answers and facilitate access to information.',
          roles: ['Backend Developer'],
          technologies: [
            'Python',
            'Django',
            'FAISS',
            'Sentence Transformers',
            'Google Gemini',
          ],
          type: 'featured',
          image: '/images/projects/supone-ai.jpg',
          imageAlt:
            "SUP'ONE AI chat screenshot: a conversation about the history of SUP'PTIC.",
          imageWidth: 486,
          imageHeight: 1080,
        },
        {
          number: '02',
          name: 'Lekki',
          github: 'https://github.com/nkoumougrinnel/Lekki',
          category: 'AI & KNOWLEDGE MANAGEMENT',
          description:
            'An intelligent document management platform organized into workspaces. Its AI assistant analyzes documents to answer questions, generate quizzes and assessments, and support users in their learning.',
          roles: ['Backend Developer', 'Database Manager'],
          technologies: [
            'Python',
            'FastAPI',
            'SQLAlchemy',
            'SQLite',
            'Google GenAI',
          ],
          type: 'featured',
          image: '/images/projects/Lekki.png',
          imageAlt:
            'Lekki interface: ITT2 study workspace with sources, quizzes and the Lekki AI assistant.',
          imageWidth: 1911,
          imageHeight: 911,
        },
        {
          number: '03',
          name: 'NOH-CloudMesh',
          github: 'https://github.com/Olavic21/NOH-CloudMesh',
          category: 'NETWORKING & SOFTWARE ENGINEERING',
          description:
            'A collaborative application for communication and sharing in a network environment. The project relies on a client-server architecture using TCP and JSON exchanges.',
          roles: ['Backend Developer', 'Full-Stack Developer'],
          contribution:
            'Backend development and full-stack implementation of a request-processing and account-separation feature.',
          technologies: [
            'Dart',
            'Flutter',
            'PostgreSQL',
            'TCP',
            'JSON',
            'Ubuntu Server',
          ],
          team: 'Team of 3 collaborators',
          type: 'featured',
        },
        {
          number: '04',
          name: 'CampusFlow',
          github: 'https://github.com/Olavic21/CampusFlow',
          category: 'SMART CAMPUS',
          description:
            'A digital platform designed to improve the university experience through navigation, campus flow management and intelligent use of campus data.',
          roles: ['Project Developer'],
          technologies: [
            'React',
            'TypeScript',
            'Tailwind CSS',
            'FastAPI',
            'SQLite',
          ],
          type: 'other',
          image: '/images/projects/Campusflow.png',
          imageAlt:
            "CampusFlow app: SUP'PTIC campus map with buildings, routes and legend.",
          imageWidth: 1912,
          imageHeight: 921,
        },
        {
          number: '05',
          name: 'NetWatch Cloud',
          github: 'https://github.com/Olavic21/netwatch-cloud',
          category: 'CLOUD & NETWORK MONITORING',
          description:
            'A monitoring platform designed to track network equipment availability and centralize monitoring information.',
          roles: ['Project Developer'],
          technologies: ['Python', 'FastAPI', 'PostgreSQL', 'Docker'],
          type: 'other',
        },
        {
          number: '06',
          name: 'ScolarNova',
          github: 'https://github.com/Olavic21/ScolarNova',
          category: 'UNIVERSITY MANAGEMENT',
          description:
            'A university management application built around a frontend/backend architecture and a centralized database.',
          roles: ['Backend Developer'],
          technologies: ['Python', 'FastAPI', 'PostgreSQL', 'JWT', 'Docker'],
          type: 'other',
        },
      ],
    },
    experience: {
      eyebrow: 'PROFESSIONAL EXPERIENCE',
      title: 'Hands-on',
      highlight: 'experience.',
      context: 'CAMTEL — Douala',
      name: 'CAMTEL-OnePortal',
      description:
        'Contributed to the development of a web platform for presenting and managing CAMTEL products as part of my experience within the company.',
      role: 'Development Contributor',
      technologies: [
        'React',
        'TypeScript',
        'Django REST Framework',
        'PostgreSQL',
        'Docker',
      ],
      github: 'https://github.com/Olavic21/CAMTEL-OnePortal',
    },
    contact: {
      eyebrow: "LET'S CONNECT",
      title: 'Have an idea?',
      highlight: "Let's build it together.",
      description:
        'Have a project, a collaboration opportunity or simply want to discuss technology? My inbox is open.',
      emailLabel: 'MY EMAIL ADDRESS',
      locationLabel: 'LOCATION',
      location: 'Yaoundé, Cameroon',
      formTitle: 'Send a message',
      name: 'Your name',
      email: 'Your email address',
      subject: 'Message subject',
      message: 'Write your message here...',
      send: 'Send message',
      availability: 'Available for discussions and collaborations',
    },
    footer: {
      tagline: 'DIGITAL UNIVERSE',
      description:
        'I design digital solutions at the crossroads of software development, cloud and networking.',
      navigation: 'Navigation',
      connect: 'Stay connected',
      connectDescription: 'Have an idea, a project or an opportunity? Let’s talk.',
      contact: 'Get in touch',
      rights: 'All rights reserved.',
      backToTop: 'Back to top',
    },
    domains: [
      {
        key: 'cloud',
        label: 'CLOUD',
        title: 'CLOUD COMPUTING',
        subtitle: 'Building scalable digital infrastructures.',
        description:
          'Exploration of cloud infrastructures, virtualization, Docker, deployment and orchestration of digital services.',
        color: 'cyan',
      },
      {
        key: 'network',
        label: 'NETWORK',
        title: 'NETWORK ENGINEERING',
        subtitle: 'Connecting systems. Enabling communication.',
        description:
          'Design, administration and security of computer networks, routing, switching and communication infrastructures.',
        color: 'blue',
      },
      {
        key: 'security',
        label: 'CYBERSECURITY',
        title: 'CYBERSECURITY',
        subtitle: 'Protecting the digital world.',
        description:
          'Exploration of system security, VPNs, network security, audits and protection mechanisms.',
        color: 'purple',
      },
    ],
  },
}

export const ACCENT_CLASSES: Record<Accent, string> = {
  cyan: 'text-cyan-300 border-cyan-400/30 bg-cyan-400/10',
  blue: 'text-blue-300 border-blue-400/30 bg-blue-400/10',
  purple: 'text-purple-300 border-purple-400/30 bg-purple-400/10',
}

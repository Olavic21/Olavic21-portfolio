import { useState } from 'react'
import Footer from './components/Footer'
import { motion } from 'framer-motion'
import {
  ArrowDown,
  ArrowUpRight,
  Code2,
  BriefcaseBusiness,
  Globe,
  Menu,
  X,
  Mail,
  Send,
  MapPin,
} from 'lucide-react'
import DigitalUniverse from './scenes/DigitalUniverse'

function App() {
  const [language, setLanguage] = useState<'FR' | 'EN'>('FR')
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeDomain, setActiveDomain] = useState<
    'cloud' | 'network' | 'security' | null
  >(null)

  const content = {
    FR: {
      nav: ['Accueil', 'À propos', 'Compétences', 'Projets', 'Contact'],
      greeting: 'BONJOUR, JE SUIS',
      role: 'Élève ingénieur en travaux télécoms',
      description:
        "Je conçois et explore des solutions numériques à travers le développement logiciel, le cloud computing, les réseaux et la cybersécurité.",
      explore: 'Explorer mon univers',
      contact: 'Me contacter',
      availability: 'Disponible pour de nouvelles opportunités',
      location: 'Yaoundé, Cameroun',
      github: 'Voir sur GitHub',
    },
    EN: {
      nav: ['Home', 'About', 'Skills', 'Projects', 'Contact'],
      greeting: 'HELLO, I AM',
      role: 'Computer Science Engineering Student',
      description:
        'I design and explore digital solutions through software development, cloud computing, networking and cybersecurity.',
      explore: 'Explore my universe',
      contact: 'Get in touch',
      availability: 'Open to new opportunities',
      location: 'Yaoundé, Cameroon',
      github: 'View on GitHub',
    },
  }

  const t = content[language]

  const aboutContent = {
    FR: {
      eyebrow: 'DÉCOUVRONS MON UNIVERS',
      title: 'Au-delà du code,',
      highlight: 'une vision.',
      intro:
        'Je suis un futur ingénieur passionné par les technologies numériques et la conception de solutions innovantes.',
      paragraph:
        "Actuellement étudiant à SUP’PTIC, je développe progressivement mes compétences dans plusieurs domaines de l'informatique et des télécommunications. J'aime comprendre comment les systèmes fonctionnent, explorer de nouvelles technologies et transformer des idées en réalisations concrètes.",
      quote:
        'La technologie prend tout son sens lorsqu’elle permet de construire quelque chose d’utile.',
      cards: [
        {
          number: '01',
          title: 'Formation',
          description:
            'Élève ingénieur à SUP’PTIC, avec un intérêt particulier pour les systèmes informatiques et les télécommunications.',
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

    EN: {
      eyebrow: 'DISCOVER MY UNIVERSE',
      title: 'Beyond code,',
      highlight: 'a vision.',
      intro:
        'I am a future engineer passionate about digital technologies and building innovative solutions.',
      paragraph:
        'Currently studying at SUP’PTIC, I am progressively developing my skills across several areas of computing and telecommunications. I enjoy understanding how systems work, exploring new technologies and turning ideas into practical solutions.',
      quote:
        'Technology becomes meaningful when it helps build something useful.',
      cards: [
        {
          number: '01',
          title: 'Education',
          description:
            'Engineering student at SUP’PTIC, particularly interested in computer systems and telecommunications.',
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
  }

  const skillsContent = {
    FR: {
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

    EN: {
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
  }

  const projectsContent = {
    FR: {
      eyebrow: 'MES RÉALISATIONS',
      title: 'Des projets,',
      highlight: 'des solutions concrètes.',
      description:
        'Des expériences de développement, des collaborations et des initiatives personnelles à travers lesquelles je transforme des idées en solutions numériques.',
      featuredLabel: 'PROJETS COLLABORATIFS',
      otherLabel: 'AUTRES RÉALISATIONS',
      experienceLabel: 'EXPÉRIENCE PROFESSIONNELLE',

      projects: [
        {
          number: '01',
          name: 'SUP’ONE AI',
          github: 'https://github.com/nkoumougrinnel/SupOneAI',
          category: 'ARTIFICIAL INTELLIGENCE',
          description:
            'Un assistant conversationnel intelligent développé pour le Club Informatique SUP’PTIC. Le projet exploite une architecture RAG pour fournir des réponses contextualisées et faciliter l’accès à l’information.',
          role: ['Backend Developer'],
          technologies: [
            'Python',
            'Django',
            'FAISS',
            'Sentence Transformers',
            'Google Gemini',
          ],
          type: 'featured',
        },
        {
          number: '02',
          name: 'Lekki',
          github: 'https://github.com/nkoumougrinnel/Lekki',
          category: 'AI & KNOWLEDGE MANAGEMENT',
          description:
            'Une plateforme intelligente de gestion documentaire organisée en workspaces. Son assistant IA analyse les documents pour répondre aux questions, générer des quiz et des évaluations et accompagner les utilisateurs dans leurs révisions.',
          role: ['Backend Developer', 'Database Manager'],
          technologies: [
            'Python',
            'FastAPI',
            'SQLAlchemy',
            'SQLite',
            'Google GenAI',
          ],
          type: 'featured',
        },
        {
          number: '03',
          name: 'NOH-CloudMesh',
          github: 'https://github.com/Olavic21/NOH-CloudMesh',
          category: 'NETWORKING & SOFTWARE ENGINEERING',
          description:
            'Une application collaborative de communication et de partage en environnement réseau. Le projet repose sur une architecture client-serveur utilisant TCP et des échanges JSON.',
          role: ['Backend Developer', 'Full-Stack Developer'],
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
          role: ['Project Developer'],
          technologies: [
            'React',
            'TypeScript',
            'Tailwind CSS',
            'FastAPI',
            'SQLite',
          ],
          type: 'other',
        },
        {
          number: '05',
          name: 'NetWatch Cloud',
          github: 'https://github.com/Olavic21/netwatch-cloud',
          category: 'CLOUD & NETWORK MONITORING',
          description:
            'Une plateforme de supervision permettant de surveiller la disponibilité des équipements réseau et de centraliser les informations de monitoring.',
          role: ['Project Developer'],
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
          role: ['Backend Developer'],
          technologies: ['Python', 'FastAPI', 'PostgreSQL', 'JWT', 'Docker'],
          type: 'other',
        },
      ],

      experience: {
        name: 'CAMTEL-OnePortal',
        github: 'https://github.com/Olavic21/CAMTEL-OnePortal',
        category: 'WEB DEVELOPMENT',
        description:
          'Participation au développement d’une plateforme web de présentation et de gestion des produits de CAMTEL, dans le cadre de mon expérience au sein de l’entreprise.',
        context: 'CAMTEL — Douala',
        role: 'Development Contributor',
        technologies: [
          'React',
          'TypeScript',
          'Django REST Framework',
          'PostgreSQL',
          'Docker',
        ],
      },
    },

    EN: {
      eyebrow: 'MY WORK',
      title: 'Projects,',
      highlight: 'real-world solutions.',
      description:
        'Development experiences, collaborations and personal initiatives through which I turn ideas into digital solutions.',
      featuredLabel: 'COLLABORATIVE PROJECTS',
      otherLabel: 'OTHER PROJECTS',
      experienceLabel: 'PROFESSIONAL EXPERIENCE',

      projects: [
        {
          number: '01',
          name: 'SUP’ONE AI',
          github: 'https://github.com/nkoumougrinnel/SupOneAI',
          category: 'ARTIFICIAL INTELLIGENCE',
          description:
            'An intelligent conversational assistant developed for the SUP’PTIC Computer Science Club. The project uses a RAG architecture to provide contextual answers and facilitate access to information.',
          role: ['Backend Developer'],
          technologies: [
            'Python',
            'Django',
            'FAISS',
            'Sentence Transformers',
            'Google Gemini',
          ],
          type: 'featured',
        },
        {
          number: '02',
          name: 'Lekki',
          github: 'https://github.com/nkoumougrinnel/Lekki',
          category: 'AI & KNOWLEDGE MANAGEMENT',
          description:
            'An intelligent document management platform organized into workspaces. Its AI assistant analyzes documents to answer questions, generate quizzes and assessments, and support users in their learning.',
          role: ['Backend Developer', 'Database Manager'],
          technologies: [
            'Python',
            'FastAPI',
            'SQLAlchemy',
            'SQLite',
            'Google GenAI',
          ],
          type: 'featured',
        },
        {
          number: '03',
          name: 'NOH-CloudMesh',
          github: 'https://github.com/Olavic21/NOH-CloudMesh',
          category: 'NETWORKING & SOFTWARE ENGINEERING',
          description:
            'A collaborative application for communication and sharing in a network environment. The project relies on a client-server architecture using TCP and JSON exchanges.',
          role: ['Backend Developer', 'Full-Stack Developer'],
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
          role: ['Project Developer'],
          technologies: [
            'React',
            'TypeScript',
            'Tailwind CSS',
            'FastAPI',
            'SQLite',
          ],
          type: 'other',
        },
        {
          number: '05',
          name: 'NetWatch Cloud',
          github: 'https://github.com/Olavic21/netwatch-cloud',
          category: 'CLOUD & NETWORK MONITORING',
          description:
            'A monitoring platform designed to track network equipment availability and centralize monitoring information.',
          role: ['Project Developer'],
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
          role: ['Backend Developer'],
          technologies: ['Python', 'FastAPI', 'PostgreSQL', 'JWT', 'Docker'],
          type: 'other',
        },
      ],

      experience: {
        name: 'CAMTEL-OnePortal',
        github: 'https://github.com/Olavic21/CAMTEL-OnePortal',
        category: 'WEB DEVELOPMENT',
        description:
          'Contributed to the development of a web platform for presenting and managing CAMTEL products as part of my experience within the company.',
        context: 'CAMTEL — Douala',
        role: 'Development Contributor',
        technologies: [
          'React',
          'TypeScript',
          'Django REST Framework',
          'PostgreSQL',
          'Docker',
        ],
      },
    },
  }

  const contactContent = {
    FR: {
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
    EN: {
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
  }

  const domains = {
    cloud: {
      title: 'CLOUD COMPUTING',
      subtitle: 'Building scalable digital infrastructures.',
      description:
        'Exploration des infrastructures cloud, de la virtualisation, de Docker, du déploiement et de l’orchestration des services numériques.',
    },
    network: {
      title: 'NETWORK ENGINEERING',
      subtitle: 'Connecting systems. Enabling communication.',
      description:
        'Conception, administration et sécurisation des réseaux informatiques, routage, commutation et infrastructures de communication.',
    },
    security: {
      title: 'CYBERSECURITY',
      subtitle: 'Protecting the digital world.',
      description:
        'Exploration de la sécurité des systèmes, des VPN, de la sécurité réseau, des audits et des mécanismes de protection.',
    },
  }

  const skillColorClasses = {
    cyan: 'hover:border-cyan-400/40',
    blue: 'hover:border-blue-400/40',
    purple: 'hover:border-purple-400/40',
  }

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#050816] text-white">
      {/* Background effects */}
      <div className="pointer-events-none fixed inset-0">
        <div className="absolute -left-40 -top-40 h-[500px] w-[500px] rounded-full bg-cyan-500/10 blur-[140px]" />

        <div className="absolute -bottom-40 -right-40 h-[500px] w-[500px] rounded-full bg-blue-600/10 blur-[140px]" />

        <div
          className="absolute inset-0 opacity-[0.08]"
          style={{
            backgroundImage:
              'linear-gradient(rgba(255,255,255,0.15) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.15) 1px, transparent 1px)',
            backgroundSize: '60px 60px',
          }}
        />
      </div>

      {/* Navigation */}
      <header className="relative z-20 mx-auto flex max-w-7xl items-center justify-between px-6 py-7 lg:px-12">
        <a href="#home" className="text-xl font-black tracking-widest">
          OLAVIC<span className="text-cyan-400">21</span>
          <span className="ml-2 text-xs font-normal text-gray-500">.DEV</span>
        </a>

        <nav className="hidden items-center gap-9 md:flex">
          {t.nav.map((item, index) => (
            <a
              key={item}
              href={`#${['home', 'about', 'skills', 'projects', 'contact'][index]}`}
              className="text-sm text-gray-400 transition hover:text-cyan-400"
            >
              {item}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <button
            onClick={() => setLanguage(language === 'FR' ? 'EN' : 'FR')}
            className="flex items-center gap-2 rounded-full border border-white/10 px-3 py-2 text-xs transition hover:border-cyan-400/50"
          >
            <Globe size={14} className="text-cyan-400" />
            {language}
          </button>

          <button
            className="text-gray-300 md:hidden"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation"
          >
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </header>

      {/* Mobile navigation */}
      {menuOpen && (
        <nav className="relative z-30 flex flex-col gap-5 border-y border-white/10 bg-[#080d20] px-8 py-7 md:hidden">
          {t.nav.map((item, index) => (
            <a
              key={item}
              href={`#${['home', 'about', 'skills', 'projects', 'contact'][index]}`}
              onClick={() => setMenuOpen(false)}
              className="text-gray-300 transition hover:text-cyan-400"
            >
              {item}
            </a>
          ))}
        </nav>
      )}

      {/* Hero section */}
      <section
        id="home"
        className="relative z-10 mx-auto flex min-h-[85vh] max-w-7xl flex-col items-center justify-center gap-16 px-6 py-20 lg:flex-row lg:px-12"
      >
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9 }}
          className="flex-1"
        >
          <div className="mb-8 inline-flex items-center gap-3 rounded-full border border-cyan-400/20 bg-cyan-400/5 px-4 py-2">
            <span className="h-2 w-2 animate-pulse rounded-full bg-cyan-400" />
            <span className="text-xs tracking-wide text-cyan-300">
              {t.availability}
            </span>
          </div>

          <p className="mb-5 text-sm font-semibold tracking-[0.35em] text-cyan-400">
            {t.greeting}
          </p>

          <h1 className="text-5xl font-black leading-tight tracking-tight sm:text-6xl lg:text-7xl">
            OLAMA
            <br />
            <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-500 bg-clip-text text-transparent">
              VICTOIRE
            </span>
            <br />
            AIMÉ<span className="text-cyan-400">.</span>
          </h1>

          <h2 className="mt-7 text-xl font-medium text-gray-300 sm:text-2xl">
            {t.role}
          </h2>

          <p className="mt-6 max-w-xl text-base leading-8 text-gray-400">
            {t.description}
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href="#about"
              className="group flex items-center gap-3 rounded-lg bg-cyan-400 px-6 py-4 text-sm font-bold text-[#050816] transition hover:bg-cyan-300"
            >
              {t.explore}
              <ArrowDown
                size={17}
                className="transition group-hover:translate-y-1"
              />
            </a>

            <a
              href="#contact"
              className="flex items-center gap-3 rounded-lg border border-white/15 px-6 py-4 text-sm font-semibold transition hover:border-cyan-400 hover:text-cyan-400"
            >
              {t.contact}
              <ArrowUpRight size={17} />
            </a>
          </div>

          <div className="mt-12 flex items-center gap-6">
            <a
              href="https://github.com/Olavic21"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="text-gray-500 transition hover:text-cyan-400"
            >
              <Code2 size={21} />
            </a>

            <a
              href="https://www.linkedin.com/in/olama-aime-021vic"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="text-gray-500 transition hover:text-cyan-400"
            >
              <BriefcaseBusiness size={21} />
            </a>

            <span className="h-px w-16 bg-white/20" />

            <span className="text-xs text-gray-500">{t.location}</span>
          </div>
        </motion.div>

        {/* Digital universe visual */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2 }}
          className="relative flex flex-1 items-center justify-center"
        >
          <DigitalUniverse />

          <button
            onClick={() =>
              setActiveDomain(activeDomain === 'cloud' ? null : 'cloud')
            }
            className={`absolute left-0 top-1/4 rounded-lg border px-4 py-3 backdrop-blur-md transition-all duration-300 ${
              activeDomain === 'cloud'
                ? 'border-cyan-400 bg-cyan-400/20 shadow-[0_0_25px_rgba(34,211,238,0.3)]'
                : 'border-cyan-400/20 bg-[#0a1025]/90 hover:border-cyan-400'
            }`}
          >
            <span className="text-xs font-semibold text-cyan-300">CLOUD</span>
          </button>

          <button
            onClick={() =>
              setActiveDomain(activeDomain === 'network' ? null : 'network')
            }
            className={`absolute right-0 top-1/3 rounded-lg border px-4 py-3 backdrop-blur-md transition-all duration-300 ${
              activeDomain === 'network'
                ? 'border-blue-400 bg-blue-400/20 shadow-[0_0_25px_rgba(59,130,246,0.3)]'
                : 'border-blue-400/20 bg-[#0a1025]/90 hover:border-blue-400'
            }`}
          >
            <span className="text-xs font-semibold text-blue-300">
              NETWORK
            </span>
          </button>

          <button
            onClick={() =>
              setActiveDomain(activeDomain === 'security' ? null : 'security')
            }
            className={`absolute bottom-4 left-1/2 -translate-x-1/2 rounded-lg border px-4 py-3 backdrop-blur-md transition-all duration-300 ${
              activeDomain === 'security'
                ? 'border-purple-400 bg-purple-400/20 shadow-[0_0_25px_rgba(168,85,247,0.3)]'
                : 'border-purple-400/20 bg-[#0a1025]/90 hover:border-purple-400'
            }`}
          >
            <span className="text-xs font-semibold text-purple-300">
              CYBERSECURITY
            </span>
          </button>
        </motion.div>

        {/* Domain information panel */}
        {activeDomain && (
          <motion.div
            key={activeDomain}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute bottom-2 left-1/2 z-20 w-[90%] max-w-md -translate-x-1/2 rounded-xl border border-cyan-400/20 bg-[#0a1025]/95 p-6 shadow-[0_0_40px_rgba(34,211,238,0.08)] backdrop-blur-xl lg:bottom-8"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="mb-2 text-xs tracking-[0.3em] text-cyan-400">
                  DIGITAL EXPERTISE
                </p>
                <h3 className="text-lg font-bold text-white">
                  {domains[activeDomain].title}
                </h3>
              </div>

              <button
                onClick={() => setActiveDomain(null)}
                className="text-gray-400 hover:text-white"
                aria-label="Fermer"
              >
                <X size={20} />
              </button>
            </div>

            <p className="mt-3 text-sm font-medium text-cyan-300">
              {domains[activeDomain].subtitle}
            </p>

            <p className="mt-3 text-sm leading-7 text-gray-400">
              {domains[activeDomain].description}
            </p>
          </motion.div>
        )}
      </section>

      {/* Bottom indicator */}
      <div className="relative z-10 flex justify-center pb-8">
        <span className="text-[10px] tracking-[0.5em] text-gray-600">
          BEYOND CODE. BUILDING THE DIGITAL WORLD.
        </span>
      </div>

      {/* About section */}
      <section
        id="about"
        className="relative z-10 mx-auto max-w-7xl scroll-mt-20 px-6 py-28 lg:px-12"
      >
        <div className="grid items-center gap-16 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8 }}
          >
            <p className="mb-5 text-xs font-bold tracking-[0.4em] text-cyan-400">
              {aboutContent[language].eyebrow}
            </p>

            <h2 className="text-4xl font-black leading-tight sm:text-5xl lg:text-6xl">
              {aboutContent[language].title}
              <br />
              <span className="bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
                {aboutContent[language].highlight}
              </span>
            </h2>

            <p className="mt-8 text-xl font-medium leading-relaxed text-gray-200">
              {aboutContent[language].intro}
            </p>

            <p className="mt-6 text-base leading-8 text-gray-400">
              {aboutContent[language].paragraph}
            </p>

            <div className="mt-10 border-l-2 border-cyan-400 pl-6">
              <p className="text-sm italic leading-7 text-cyan-200">
                "{aboutContent[language].quote}"
              </p>
            </div>
          </motion.div>

          <div className="grid gap-5">
            {aboutContent[language].cards.map((card, index) => (
              <motion.div
                key={card.number}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                whileHover={{ x: 8 }}
                className="group rounded-2xl border border-white/10 bg-white/[0.03] p-7 backdrop-blur-xl transition-all duration-300 hover:border-cyan-400/40 hover:bg-cyan-400/[0.04]"
              >
                <div className="flex items-start gap-6">
                  <span className="text-2xl font-black text-cyan-400/60 transition group-hover:text-cyan-400">
                    {card.number}
                  </span>

                  <div>
                    <h3 className="text-xl font-bold text-white">
                      {card.title}
                    </h3>
                    <p className="mt-3 text-sm leading-7 text-gray-400">
                      {card.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills section */}
      <section
        id="skills"
        className="relative z-10 mx-auto max-w-7xl scroll-mt-20 px-6 py-28 lg:px-12"
      >
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-16 max-w-2xl"
        >
          <p className="mb-5 text-xs font-bold tracking-[0.4em] text-cyan-400">
            {skillsContent[language].eyebrow}
          </p>

          <h2 className="text-4xl font-black leading-tight sm:text-5xl lg:text-6xl">
            {skillsContent[language].title}
            <br />
            <span className="bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
              {skillsContent[language].highlight}
            </span>
          </h2>

          <p className="mt-6 text-base leading-8 text-gray-400">
            {skillsContent[language].description}
          </p>
        </motion.div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {skillsContent[language].groups.map((group, index) => (
            <motion.div
              key={group.number}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -8 }}
              className={`group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] p-7 backdrop-blur-xl transition-all duration-300 ${
                skillColorClasses[
                  group.color as keyof typeof skillColorClasses
                ]
              }`}
            >
              <div className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-cyan-400/[0.06] blur-3xl transition group-hover:bg-cyan-400/[0.12]" />

              <div className="relative">
                <div className="mb-8 flex items-center justify-between">
                  <span className="text-3xl font-black text-white/10">
                    {group.number}
                  </span>
                  <span className="h-2 w-2 rounded-full bg-cyan-400 shadow-[0_0_12px_rgba(34,211,238,0.8)]" />
                </div>

                <h3 className="text-xl font-bold text-white">
                  {group.title}
                </h3>

                <p className="mt-3 min-h-12 text-sm leading-6 text-gray-400">
                  {group.description}
                </p>

                <div className="mt-7 flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-lg border border-white/10 bg-white/[0.04] px-3 py-2 text-xs font-medium text-gray-300 transition hover:border-cyan-400/40 hover:text-cyan-300"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Projects section */}
      <section
        id="projects"
        className="relative z-10 mx-auto max-w-7xl scroll-mt-20 px-6 py-28 lg:px-12"
      >
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-20 max-w-3xl"
        >
          <p className="mb-5 text-xs font-bold tracking-[0.4em] text-cyan-400">
            {projectsContent[language].eyebrow}
          </p>

          <h2 className="text-4xl font-black leading-tight sm:text-5xl lg:text-6xl">
            {projectsContent[language].title}
            <br />
            <span className="bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
              {projectsContent[language].highlight}
            </span>
          </h2>

          <p className="mt-6 text-base leading-8 text-gray-400">
            {projectsContent[language].description}
          </p>
        </motion.div>

        {/* Featured projects */}
        <div className="mb-24">
          <div className="mb-10 flex items-center gap-5">
            <h3 className="text-sm font-bold tracking-[0.3em] text-white">
              {projectsContent[language].featuredLabel}
            </h3>
            <div className="h-px flex-1 bg-white/10" />
            <span className="text-xs text-cyan-400">01 — 03</span>
          </div>

          <div className="grid gap-7 lg:grid-cols-2">
            {projectsContent[language].projects
              .filter((project) => project.type === 'featured')
              .map((project, index) => (
                <motion.article
                  key={project.number}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.7, delay: index * 0.12 }}
                  whileHover={{ y: -8 }}
                  className={`group relative overflow-hidden rounded-2xl border border-white/10 bg-[#0a1025]/80 transition-all duration-500 hover:border-cyan-400/40 ${
                    index === 0 ? 'lg:col-span-2' : ''
                  }`}
                >
                  <div className="relative flex h-52 items-center justify-center overflow-hidden border-b border-white/10 bg-gradient-to-br from-cyan-500/[0.10] via-blue-500/[0.05] to-purple-500/[0.10]">
                    <div
                      className="absolute inset-0 opacity-20"
                      style={{
                        backgroundImage:
                          'linear-gradient(rgba(255,255,255,0.15) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.15) 1px, transparent 1px)',
                        backgroundSize: '35px 35px',
                      }}
                    />

                    <div className="relative flex h-24 w-24 items-center justify-center rounded-3xl border border-cyan-400/30 bg-[#050816]/80 shadow-[0_0_50px_rgba(34,211,238,0.12)] transition duration-500 group-hover:scale-110 group-hover:rotate-3">
                      <Code2 size={42} className="text-cyan-400" />
                    </div>

                    <span className="absolute left-6 top-6 text-xs font-bold tracking-widest text-white/40">
                      PROJECT_{project.number}
                    </span>

                    <span className="absolute bottom-5 right-6 text-[10px] tracking-widest text-cyan-300/70">
                      {project.category}
                    </span>
                  </div>

                  <div className="p-7 lg:p-9">
                    <div className="mb-5 flex flex-wrap gap-2">
                      {project.role.map((role) => (
                        <span
                          key={role}
                          className="rounded-full border border-cyan-400/20 bg-cyan-400/[0.06] px-3 py-1.5 text-[10px] font-bold tracking-wide text-cyan-300"
                        >
                          {role}
                        </span>
                      ))}
                    </div>

                    <h3 className="text-2xl font-black text-white transition group-hover:text-cyan-300 lg:text-3xl">
                      {project.name}
                    </h3>

                    <p className="mt-4 text-sm leading-7 text-gray-400">
                      {project.description}
                    </p>

                    {'contribution' in project && (
                      <div className="mt-5 rounded-xl border border-purple-400/20 bg-purple-400/[0.04] p-4">
                        <p className="mb-2 text-[10px] font-bold tracking-widest text-purple-300">
                          {language === 'FR'
                            ? 'MA CONTRIBUTION'
                            : 'MY CONTRIBUTION'}
                        </p>
                        <p className="text-sm leading-6 text-gray-400">
                          {project.contribution}
                        </p>
                      </div>
                    )}

                    {'team' in project && (
                      <p className="mt-4 text-xs text-gray-500">
                        {project.team}
                      </p>
                    )}

                    <div className="mt-7 flex flex-wrap gap-2">
                      {project.technologies.map((technology) => (
                        <span
                          key={technology}
                          className="rounded-md border border-white/10 bg-white/[0.04] px-3 py-2 text-xs text-gray-300"
                        >
                          {technology}
                        </span>
                      ))}
                    </div>

                    <div className="mt-8 flex items-center justify-between border-t border-white/10 pt-5">
                      <span className="text-xs tracking-widest text-gray-500">
                        OLAVIC21
                      </span>

                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 text-xs font-semibold text-cyan-400 transition hover:text-cyan-300"
                      >
                        <Code2 size={16} />
                        {t.github}
                        <ArrowUpRight size={15} />
                      </a>
                    </div>
                  </div>
                </motion.article>
              ))}
          </div>
        </div>

        {/* Other projects */}
        <div className="mb-24">
          <div className="mb-10 flex items-center gap-5">
            <h3 className="text-sm font-bold tracking-[0.3em] text-white">
              {projectsContent[language].otherLabel}
            </h3>
            <div className="h-px flex-1 bg-white/10" />
            <span className="text-xs text-cyan-400">04 — 06</span>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {projectsContent[language].projects
              .filter((project) => project.type === 'other')
              .map((project, index) => (
                <motion.article
                  key={project.number}
                  initial={{ opacity: 0, y: 35 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  whileHover={{ y: -7 }}
                  className="group rounded-2xl border border-white/10 bg-white/[0.03] p-7 backdrop-blur-xl transition-all duration-300 hover:border-cyan-400/40"
                >
                  <div className="mb-8 flex items-center justify-between">
                    <span className="text-3xl font-black text-white/10">
                      {project.number}
                    </span>

                    <Code2
                      size={22}
                      className="text-cyan-400/60 transition group-hover:text-cyan-400"
                    />
                  </div>

                  <p className="text-[10px] font-bold tracking-widest text-cyan-400">
                    {project.category}
                  </p>

                  <h3 className="mt-3 text-xl font-bold text-white transition group-hover:text-cyan-300">
                    {project.name}
                  </h3>

                  <p className="mt-4 min-h-28 text-sm leading-7 text-gray-400">
                    {project.description}
                  </p>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {project.technologies.map((technology) => (
                      <span
                        key={technology}
                        className="rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-1.5 text-[10px] text-gray-300"
                      >
                        {technology}
                      </span>
                    ))}
                  </div>

                  <div className="mt-7 flex items-center justify-between border-t border-white/10 pt-5">
                    <span className="text-xs font-semibold text-cyan-300">
                      {project.role.join(' · ')}
                    </span>

                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${t.github}: ${project.name}`}
                      className="flex items-center gap-2 text-cyan-400 transition hover:text-cyan-300"
                    >
                      <Code2 size={18} />
                      <ArrowUpRight size={15} />
                    </a>
                  </div>
                </motion.article>
              ))}
          </div>
        </div>

        {/* Professional experience */}
        <div>
          <div className="mb-10 flex items-center gap-5">
            <h3 className="text-sm font-bold tracking-[0.3em] text-white">
              {projectsContent[language].experienceLabel}
            </h3>
            <div className="h-px flex-1 bg-white/10" />
          </div>

          <motion.article
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="group relative overflow-hidden rounded-2xl border border-blue-400/20 bg-gradient-to-br from-blue-500/[0.08] to-transparent p-8 lg:p-12"
          >
            <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-blue-500/[0.08] blur-[90px]" />

            <div className="relative grid gap-10 lg:grid-cols-[1fr_auto] lg:items-center">
              <div>
                <div className="mb-5 flex items-center gap-3">
                  <BriefcaseBusiness className="text-blue-400" size={20} />
                  <span className="text-xs font-bold tracking-[0.3em] text-blue-300">
                    {projectsContent[language].experience.context}
                  </span>
                </div>

                <h3 className="text-3xl font-black text-white lg:text-4xl">
                  {projectsContent[language].experience.name}
                </h3>

                <p className="mt-5 max-w-2xl text-sm leading-8 text-gray-400">
                  {projectsContent[language].experience.description}
                </p>

                <div className="mt-7 flex flex-wrap gap-2">
                  {projectsContent[language].experience.technologies.map(
                    (technology) => (
                      <span
                        key={technology}
                        className="rounded-md border border-white/10 bg-white/[0.04] px-3 py-2 text-xs text-gray-300"
                      >
                        {technology}
                      </span>
                    ),
                  )}
                </div>
              </div>

              <div className="flex flex-col gap-4 lg:items-end">
                <span className="rounded-full border border-blue-400/20 bg-blue-400/[0.08] px-4 py-2 text-xs font-bold text-blue-300">
                  {projectsContent[language].experience.role}
                </span>

                <span className="text-xs tracking-widest text-gray-500">
                  PROFESSIONAL EXPERIENCE
                </span>

                <a
                  href={projectsContent[language].experience.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 flex items-center gap-2 text-sm font-semibold text-blue-300 transition hover:text-blue-200"
                >
                  <Code2 size={18} />
                  {t.github}
                  <ArrowUpRight size={16} />
                </a>
              </div>
            </div>
          </motion.article>
        </div>
      </section>

      {/* Contact section */}
      <section
        id="contact"
        className="relative z-10 mx-auto max-w-7xl scroll-mt-20 px-6 py-28 lg:px-12"
      >
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-16 max-w-3xl"
        >
          <p className="mb-5 text-xs font-bold tracking-[0.4em] text-cyan-400">
            {contactContent[language].eyebrow}
          </p>

          <h2 className="text-4xl font-black leading-tight sm:text-5xl lg:text-6xl">
            {contactContent[language].title}
            <br />
            <span className="bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
              {contactContent[language].highlight}
            </span>
          </h2>

          <p className="mt-6 max-w-2xl text-base leading-8 text-gray-400">
            {contactContent[language].description}
          </p>
        </motion.div>

        <div className="grid gap-10 lg:grid-cols-2">
          {/* Contact information */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="flex flex-col justify-between rounded-2xl border border-white/10 bg-white/[0.03] p-8 backdrop-blur-xl lg:p-10"
          >
            <div>
              <div className="mb-10 inline-flex h-14 w-14 items-center justify-center rounded-xl border border-cyan-400/20 bg-cyan-400/10">
                <Mail size={26} className="text-cyan-400" />
              </div>

              <h3 className="text-2xl font-bold text-white">
                {contactContent[language].emailLabel}
              </h3>

              <a
                href="mailto:aimeolama27@gmail.com"
                className="mt-4 block break-all text-lg text-cyan-300 transition hover:text-cyan-200"
              >
                aimeolama27@gmail.com
              </a>

              <div className="mt-12 flex items-center gap-4">
                <MapPin className="text-cyan-400" size={22} />
                <div>
                  <p className="text-xs tracking-widest text-gray-500">
                    {contactContent[language].locationLabel}
                  </p>
                  <p className="mt-1 text-sm text-gray-300">
                    {contactContent[language].location}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-16 border-t border-white/10 pt-7">
              <p className="mb-5 text-xs tracking-widest text-gray-500">
                {contactContent[language].availability}
              </p>

              <div className="flex gap-5">
                <a
                  href="https://github.com/Olavic21"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="text-gray-400 transition hover:text-cyan-400"
                >
                  <Code2 size={23} />
                </a>

                <a
                  href="https://www.linkedin.com/in/olama-aime-021vic"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="text-gray-400 transition hover:text-cyan-400"
                >
                  <BriefcaseBusiness size={23} />
                </a>
              </div>
            </div>
          </motion.div>

          {/* Contact form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="rounded-2xl border border-cyan-400/20 bg-[#0a1025]/80 p-8 backdrop-blur-xl lg:p-10"
          >
            <h3 className="mb-8 text-2xl font-bold text-white">
              {contactContent[language].formTitle}
            </h3>

            <form
              action="https://formsubmit.co/aimeolama27@gmail.com"
              method="POST"
              className="space-y-6"
            >
              <input
                type="hidden"
                name="_subject"
                value="Nouveau message depuis OLAVIC21 Portfolio"
              />

              <input
                type="hidden"
                name="_template"
                value="table"
              />

              <div>
                <label className="mb-2 block text-sm text-gray-400">
                  {contactContent[language].name}
                </label>
                <input
                  type="text"
                  name="name"
                  required
                  placeholder={contactContent[language].name}
                  className="w-full rounded-lg border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-white outline-none transition placeholder:text-gray-600 focus:border-cyan-400"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm text-gray-400">
                  {contactContent[language].email}
                </label>
                <input
                  type="email"
                  name="email"
                  required
                  placeholder={contactContent[language].email}
                  className="w-full rounded-lg border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-white outline-none transition placeholder:text-gray-600 focus:border-cyan-400"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm text-gray-400">
                  {contactContent[language].subject}
                </label>
                <input
                  type="text"
                  name="subject"
                  required
                  placeholder={contactContent[language].subject}
                  className="w-full rounded-lg border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-white outline-none transition placeholder:text-gray-600 focus:border-cyan-400"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm text-gray-400">
                  {contactContent[language].message}
                </label>
                <textarea
                  name="message"
                  required
                  rows={5}
                  placeholder={contactContent[language].message}
                  className="w-full resize-none rounded-lg border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-white outline-none transition placeholder:text-gray-600 focus:border-cyan-400"
                />
              </div>

              <button
                type="submit"
                className="flex w-full items-center justify-center gap-3 rounded-lg bg-cyan-400 px-6 py-4 text-sm font-bold text-[#050816] transition hover:bg-cyan-300"
              >
                {contactContent[language].send}
                <Send size={17} />
              </button>
            </form>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 border-t border-white/10 px-6 py-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">
          <a href="#home" className="text-lg font-black tracking-widest">
            OLAVIC<span className="text-cyan-400">21</span>
            <span className="ml-2 text-xs font-normal text-gray-500">.DEV</span>
          </a>

          <p className="text-xs text-gray-500">
            © {new Date().getFullYear()} OLAVIC21. All rights reserved.
          </p>

          <p className="text-[10px] tracking-[0.2em] text-gray-600">
            BEYOND CODE. BUILDING THE DIGITAL WORLD.
          </p>
        </div>
      </footer>
      <Footer />
    </main>
  )
}

export default App
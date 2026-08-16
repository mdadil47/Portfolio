export type Project = {
  id: string
  name: string
  repository: string
  description: string
  category: string
  technologies: string[]
  tags: string[]
  featured: boolean
  tier: 'featured' | 'supporting' | 'foundations'
  date?: string
  image?: string
  demo?: string
  highlights?: string[]
  architecture?: string[]
  lessons?: string[]
  problem?: string
  solution?: string
  implementation?: string[]
  deployment?: string
}

export type EducationEntry = {
  degree: string
  institution: string
  location?: string
  period: string
  detail?: string
  result?: string
}

export type Certification = {
  title: string
  issuer: string
  date: string
  url?: string
}

const baseUrl = import.meta.env.BASE_URL

const asset = (path: string) => `${baseUrl}${path.replace(/^\//, '')}`

export const portfolio = {
  personal: {
    name: 'MD ADIL',
    firstName: 'MD',
    lastName: 'ADIL',
    title: 'Computer Science and Business Systems Undergraduate',
    tagline:
      'I build modern web applications and AI-powered products, with a focus on practical problem solving and continuous learning.',
    location: 'Chennai, India',
    phone: '7908768535',
    email: 'mdadil01120@gmail.com',
    github: 'https://github.com/mdadil47',
    linkedin: 'https://linkedin.com/in/md-adil-959b88292',
    resume: asset('assets/resume.pdf'),
  },

  summary:
    'Computer Science and Business Systems undergraduate with a strong foundation in data structures, algorithms, and web development. Experienced in building academic and mini projects using Java, Python, HTML, CSS, SQL, and Django. Quick learner with hands-on exposure to GitHub, Docker, and collaborative development, seeking opportunities to apply technical skills and grow in a real-world professional environment.',

  aboutPoints: [
    'Computer Science and Business Systems undergraduate at SRM Institute of Science and Technology',
    'Interested in software development and building practical, real-world applications',
    'Comfortable with modern web technologies and full-stack development',
    'Exploring AI-powered products and intelligent application features',
    'Building projects continuously to strengthen engineering skills',
  ],

  status: 'Open to opportunities',

  skills: {
    programmingLanguages: ['C', 'C++', 'Java', 'JavaScript', 'Python', 'TypeScript'],
    webTechnologies: ['CSS', 'Django', 'HTML', 'Next.js', 'React', 'REST APIs', 'Tailwind CSS'],
    tools: ['Docker', 'Git', 'GitHub', 'Railway'],
    databases: ['PostgreSQL', 'SQL', 'SQLite'],
    aiAnalytics: ['Data Analytics', 'Google AI Studio', 'Gemini API'],
  },

  languages: [
    { name: 'Bengali', level: 'Native Proficiency' },
    { name: 'English', level: 'Professional Working Proficiency' },
    { name: 'Hindi', level: 'Professional Working Proficiency' },
  ],

  projects: [
    {
      id: 'sports-tracker',
      name: 'Sports-Tracker',
      repository: 'https://github.com/mdadil47/sports-tracker',
      description:
        'A full-stack sports web application for following football and cricket with live scores, standings, results history, team squads, player profiles and detailed match statistics.',
      category: 'Live Sports Tracker',
      date: '07/2026',
      technologies: [
        'Next.js',
        'TypeScript',
        'PostgreSQL',
        'Prisma',
        'NextAuth.js',
        'Tailwind CSS',
        'TheSportsDB API',
        'Lucide React',
        'Vercel',
      ],
      tags: ['Full Stack', 'Sports', 'Next.js', 'PostgreSQL', 'AI/API'],
      featured: true,
      tier: 'featured',
      demo: 'https://sports-tracker-new.vercel.app/',
      image: asset('assets/projects/sports-tracker.png'),
      highlights: [
        'Live football scores and live cricket scores',
        'League standings and results history',
        'Unified team and player search with live autocomplete',
        'Live match indicators and today\'s matches',
        'Upcoming fixtures and past results',
        'Team pages and player profile pages',
        'Match → Team → Player navigation',
        'Football formation view and cricket match summaries',
        'Google OAuth login with NextAuth.js',
        'Database-session authentication with Prisma + PostgreSQL',
        'Mobile-responsive UI with dark theme',
        'Toast notifications and loading skeletons',
      ],
      architecture: [
        'Next.js app router with server components and API routes',
        'NextAuth.js authentication with Prisma adapter',
        'PostgreSQL database managed through Prisma ORM',
        'TheSportsDB REST API consumed for live match data',
        'Vercel deployment with CI/CD via GitHub',
      ],
      lessons: [
        'Integrating a third-party REST API at scale',
        'Database-session authentication and OAuth client configuration',
        'Resolving production-specific issues including domain routing',
        'Deploying and monitoring a live full-stack application',
      ],
      problem:
        'Keeping track of live football and cricket matches, standings, and player information across fragmented sources is tedious.',
      solution:
        'Built a unified platform that pulls live data from TheSportsDB API and presents scores, standings, fixtures, teams, and players in a single clean interface with authentication and saved data.',
      implementation: [
        'Google OAuth authentication with NextAuth.js using database-session strategy',
        'Prisma-backed PostgreSQL database for user and session data',
        'Third-party REST API integration for live sports data',
        'CI/CD pipeline via GitHub with Vercel deployment',
      ],
      deployment:
        'Deployed on Vercel with CI/CD via GitHub, resolving production-specific issues including OAuth client configuration and domain routing.',
    },
    {
      id: 'emonopoly',
      name: 'Emonopoly',
      repository: 'https://github.com/mdadil47/emonopoly',
      description:
        'A multiplayer digital bank for physical Monopoly games that replaces paper money with a shared phone-based application while keeping the physical board, dice and cards.',
      category: 'Multiplayer Digital Monopoly Bank',
      technologies: [
        'React 19',
        'TypeScript',
        'Vite',
        'Tailwind CSS',
        'Zustand',
        'Socket.IO',
        'Express',
        'PWA',
        'Render',
      ],
      tags: ['Full Stack', 'Real-time', 'PWA', 'React', 'Socket.IO'],
      featured: true,
      tier: 'featured',
      demo: 'https://emonopoly.onrender.com',
      image: asset('assets/projects/emonopoly.png'),
      highlights: [
        'Create or join a game with 6-character codes',
        'QR-code joining for nearby players',
        'Real-time synchronization across devices',
        'Player balances and transaction history',
        'Player-to-player, rent, and bank payments',
        'Property purchasing with street, railroad, and utility rent calculations',
        'Houses, hotels, mortgages, and auctions',
        'Jail management and host-controlled actions',
        'Transaction undo and end-game standings',
        'Save, resume, and persistent game state',
        'Offline-ready PWA',
      ],
      architecture: [
        'Server acts as the source of truth for game state',
        'Clients send actions rather than directly modifying balances',
        'Server validates actions and broadcasts updated game state',
        'Shared TypeScript types between client and server',
        'JSON-based persistence on the Express backend',
      ],
      lessons: [
        'Real-time communication with Socket.IO',
        'Designing a source-of-truth server architecture',
        'Shared types for end-to-end type safety',
        'Building an offline-ready PWA',
      ],
      problem:
        'Physical Monopoly games run into slow counting, disputes over money, and paper notes that get lost or mixed up.',
      solution:
        'Built a phone-based shared bank where the server owns the game state, validates every transaction, and syncs balances to all players in real time.',
      implementation: [
        'Socket.IO-based real-time state broadcasting',
        'Express backend acting as the source of truth',
        'Zustand client state mirroring server state',
        'Shared TypeScript types across client and server',
        'PWA with offline-readiness and persistent game state',
      ],
      deployment:
        'Deployed on Render with JSON-based persistence, designed to work as an installable PWA.',
    },
    {
      id: 'smartwardrobe',
      name: 'SmartWardrobe',
      repository: 'https://github.com/mdadil47/SmartWodrobe',
      description:
        'An AI-powered virtual wardrobe web application that helps users organize clothing digitally and receive intelligent outfit recommendations.',
      category: 'AI-Powered Virtual Wardrobe',
      date: '05/2026',
      technologies: [
        'TypeScript',
        'Vite',
        'React',
        'Google AI Studio',
        'Gemini API',
        'Node',
      ],
      tags: ['AI', 'Web', 'React', 'Gemini'],
      featured: true,
      tier: 'featured',
      demo: 'https://smartwardrobe-109798449558.asia-southeast1.run.app/',
      image: asset('assets/projects/smartwardrobe.png'),
      highlights: [
        'Digital wardrobe for organizing clothing',
        'Clothing upload and management',
        'Clothing categorization',
        'Color and style attribute analysis',
        'Season-aware recommendations',
        'Weather-aware outfit suggestions',
        'Occasion-based recommendations',
        'Personalized outfit suggestions via Gemini API',
      ],
      architecture: [
        'React frontend with TypeScript and Vite',
        'Google AI Studio (Gemini API) for styling suggestions',
        'Node/server components for AI-backed processing',
      ],
      lessons: [
        'Integrating the Gemini API into a real application',
        'Structuring AI prompts for consistent, useful output',
        'Designing recommendation logic around user attributes',
      ],
      problem:
        'Wardrobes are hard to organize, and choosing an outfit each day often ignores weather, season, or occasion.',
      solution:
        'Built a digital wardrobe that categorizes clothing and uses the Gemini API to suggest outfits tuned to the user\'s clothing, the weather, the season, and the occasion.',
      implementation: [
        'Gemini API integration through Google AI Studio',
        'Clothing upload and categorization flow',
        'Recommendation engine combining clothing attributes, weather, season, and occasion',
        'Responsive React + TypeScript UI',
      ],
      deployment: '',
    },
    {
      id: 'huda',
      name: 'Huda',
      repository: 'https://github.com/mdadil47/huda',
      description:
        'A thoughtful companion for discovering authentic Islamic teachings relevant to what someone is going through.',
      category: 'AI-Powered Islamic Guidance Companion',
      technologies: [
        'Next.js',
        'TypeScript',
        'API Routes',
        'Local Embeddings',
        'LLM Providers',
      ],
      tags: ['AI', 'Next.js', 'Retrieval'],
      featured: true,
      tier: 'featured',
      demo: 'https://huda-lovat.vercel.app/',
      image: asset('assets/projects/huda.png'),
      highlights: [
        'Mood selection and free-text situation description',
        'Theme detection and relevant hadith retrieval',
        'Guidance cards with "why this is relevant" explanations',
        'AI reflection with continuing chat',
        'Retrieval of fresh narrations and verification layer',
        'Source-verified badges with collection tiers and hadith grading',
        'Curated hadith database with topic-based retrieval and keyword search',
        'Local embeddings and optional LLM providers',
        'Offline/rule-based mode when no LLM key is available',
      ],
      architecture: [
        'AI does not invent hadith — the system retrieves actual source material from a curated database',
        'Retrieval system over a curated hadith dataset using local embeddings',
        'Optional LLM provider used only on retrieved material',
        'Verification layer with source-verified badges and hadith grading',
      ],
      lessons: [
        'Retrieval-augmented generation (RAG) done responsibly',
        'Designing a verification layer over religious content',
        'Graceful degradation when no API key is available',
        'Building with local embeddings for offline retrieval',
      ],
      problem:
        'Finding authentic, relevant Islamic guidance for a specific personal situation is difficult, and AI models can fabricate religious content.',
      solution:
        'Built a companion that retrieves hadith from a curated, source-verified database and only uses that retrieved material for responses — with a verification layer and offline mode.',
      implementation: [
        'Curated hadith dataset with collection tiers and grading',
        'Retrieval system using local embeddings and keyword search',
        'Optional LLM providers applied only to retrieved material',
        'Verification layer with source-verified badges',
        'Offline/rule-based mode when no LLM key is available',
      ],
      deployment: '',
    },
    {
      id: 'expense-tracker',
      name: 'Expense Tracker',
      repository: 'https://github.com/mdadil47/expense-tracker',
      description:
        'A mobile-friendly Progressive Web App for tracking personal expenses, installable and usable offline.',
      category: 'Personal Expense Tracker',
      technologies: ['HTML', 'CSS', 'JavaScript', 'PWA'],
      tags: ['PWA', 'Web', 'JavaScript'],
      featured: false,
      tier: 'supporting',
      demo: 'https://expense-tracker-adilwebdev.vercel.app/',
      image: asset('assets/projects/expense-tracker.png'),
      highlights: [
        'Mobile-first, touch-friendly interface',
        'Progressive Web App with manifest and service worker',
        'Installable experience on phones',
      ],
      architecture: [
        'Static frontend built with HTML, CSS, and JavaScript',
        'PWA manifest and service worker for offline support',
      ],
      lessons: [
        'Building installable PWA experiences with vanilla web technologies',
        'Mobile-first layout and touch interactions',
      ],
      problem: '',
      solution: '',
      implementation: [],
      deployment: '',
    },
    {
      id: 'offchat',
      name: 'OffChat',
      repository: 'https://github.com/mdadil47/OffChat',
      description:
        'A React Native project exploring close-range communication using Bluetooth signals rather than traditional internet connectivity.',
      category: 'Nearby Communication App',
      technologies: ['React Native', 'TypeScript', 'Android', 'iOS', 'Bluetooth'],
      tags: ['Mobile', 'React Native', 'TypeScript'],
      featured: false,
      tier: 'supporting',
      demo: '',
      image: asset('assets/projects/offchat.png'),
      highlights: [
        'Close-range Bluetooth-oriented communication concept',
        'React Native with TypeScript for Android and iOS',
        'Native mobile project structure with Jest testing configuration',
      ],
      architecture: [
        'React Native + TypeScript project structure',
        'Bluetooth-based communication concept for nearby devices',
      ],
      lessons: [
        'Mobile development with React Native and TypeScript',
        'Thinking through offline, proximity-based communication',
      ],
      problem: '',
      solution: '',
      implementation: [],
      deployment: '',
    },
    {
      id: 'lucky-draw',
      name: 'Momomia Lucky Draw',
      repository: 'https://github.com/mdadil47/lucky-discount-site',
      description:
        'A lightweight, mobile-friendly spin-the-wheel web application designed for Momomia promotions.',
      category: 'Interactive Lucky Draw Web App',
      technologies: ['HTML', 'CSS', 'JavaScript'],
      tags: ['Web', 'JavaScript', 'Interactive'],
      featured: false,
      tier: 'supporting',
      demo: '',
      image: asset('assets/projects/lucky-draw.png'),
      highlights: [
        '3-D-style wheel with CSS conic-gradient',
        'Radial prize labels and weighted prize odds',
        'Spin lock with a 12-hour restriction via LocalStorage',
        '30-second result countdown and automatic exit behavior',
        'Responsive design for mobile promotions',
      ],
      architecture: [
        'Static frontend built with HTML, CSS, and JavaScript',
        'LocalStorage for spin-state persistence',
      ],
      lessons: [
        'Building interactive, animated UI with pure CSS and JavaScript',
        'Client-side state persistence with LocalStorage',
      ],
      problem: '',
      solution: '',
      implementation: [],
      deployment: '',
    },
    {
      id: 'web-calculator',
      name: 'Web Calculator',
      repository: 'https://github.com/mdadil47/webdev',
      description:
        'A calculator built using HTML and CSS without JavaScript.',
      category: 'Fundamental Web Project',
      technologies: ['HTML', 'CSS'],
      tags: ['Web', 'HTML', 'CSS', 'Beginner'],
      featured: false,
      tier: 'foundations',
      demo: '',
      image: asset('assets/projects/web-calculator.png'),
      highlights: ['Pure HTML and CSS calculator', 'Demonstrates foundational layout and styling skills'],
      architecture: [],
      lessons: [
        'Foundational HTML structure and CSS styling',
        'Understanding the baseline before adding interactivity',
      ],
      problem: '',
      solution: '',
      implementation: [],
      deployment: '',
    },
    {
      id: 'c-language',
      name: 'C Language Projects',
      repository: 'https://github.com/mdadil47/C-Language',
      description:
        'A collection of C programming work and mini projects, including a simple unit converter.',
      category: 'Programming Fundamentals',
      technologies: ['C'],
      tags: ['C', 'Programming', 'Fundamentals'],
      featured: false,
      tier: 'foundations',
      demo: '',
      image: asset('assets/projects/c-language.png'),
      highlights: ['Unit Converter built in C', 'Early experimentation with C programming fundamentals'],
      architecture: [],
      lessons: [
        'C programming fundamentals and control flow',
        'Building small, focused command-line utilities',
      ],
      problem: '',
      solution: '',
      implementation: [],
      deployment: '',
    },
  ] as Project[],

  projectFilters: ['All', 'Featured', 'Full Stack', 'AI', 'Web', 'Mobile', 'PWA', 'Programming'],

  education: [
    {
      degree: 'B.Tech — Computer Science and Business Systems',
      institution: 'SRM Institute of Science and Technology',
      location: 'Vadapalani, Chennai',
      period: '07/2023 — 05/2027',
      detail: 'Till 6th Semester',
      result: 'GPA: 9.00 / 10',
    },
    {
      degree: 'Class XII',
      institution: 'Techno India Group of Schools',
      location: 'Prantik',
      period: '01/2021',
      detail: 'CBSE',
      result: '63.8%',
    },
    {
      degree: 'Class X',
      institution: 'The Heritage School',
      location: 'Rampurhat',
      period: '01/2019',
      detail: 'CBSE',
      result: '78.2%',
    },
  ],

  certifications: [
    { title: 'Data Science Course — Mastering the Fundamentals', issuer: 'Scaler', date: '04/2025' },
    { title: 'Java DSA Course — Master the Fundamentals', issuer: 'Scaler', date: '04/2025' },
    { title: 'Using GitHub Copilot with Python', issuer: 'Microsoft', date: '12/2024' },
    { title: 'Fundamentals of Azure AI Service', issuer: 'Microsoft', date: '12/2024' },
    { title: 'GitHub Copilot with Python', issuer: 'Microsoft', date: '12/2024' },
    { title: 'Data Structures in C++ Course', issuer: 'Scaler', date: '10/2024' },
  ],

  volunteering: [
    {
      role: 'Assistant Teacher — Community Development',
      organization: 'Abacus Kids Preschool',
      period: '06/2025 — 07/2025',
      description:
        'Volunteered at Abacus Kids Preschool during the summer break, assisting teachers in classroom activities, supporting children\'s learning and play, and helping maintain a safe and organized learning environment.',
    },
  ],

  github: {
    profile: 'https://github.com/mdadil47',
    heading: 'Code, experiments & projects',
    description:
      'All repositories are public. Explore the full journey from foundational C programs to full-stack, AI, mobile, and real-time applications.',
  },

  seo: {
    title: 'MD Adil — Computer Science & Business Systems Developer',
    description:
      'Portfolio of MD Adil, a Computer Science and Business Systems undergraduate building modern web applications and AI-powered products.',
    canonical: 'https://mdadil47.github.io/Portfolio/',
  },
}

export type Portfolio = typeof portfolio
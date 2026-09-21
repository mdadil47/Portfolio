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
import type { ProjectItem } from '../utils/projectFilter';

export const PERSONAL_INFO = {
  brandName: 'PixelAayush',
  brandLogo: '/assets/aistudio/loog_ca76ee17.jpg',
  location: 'Nepal',
  contactEmail: 'pixelaayush@gmail.com',
  heroHeading: 'Building Digital Experiences That Stand Out.',
  heroIntro:
    "Hey, I'm PixelAayush — a Web Developer, Hosting Owner, and Technology Enthusiast from Nepal.",
  typingRoles: [
    'Web Developer',
    'Minecraft Hosting Owner',
    'Creative Builder',
    'Tech Enthusiast',
  ],
  identities: [
    'Web Developer',
    'Minecraft Hosting Owner',
    'Computer Science Student',
    'Gamer',
    'Tech Enthusiast',
  ],
  aboutParagraphs: [
    "I'm a passionate web developer and technology enthusiast interested in building modern websites, digital products, and innovative online experiences.",
    'I enjoy turning creative ideas into functional digital projects, exploring new technologies, and developing solutions that combine design, performance, and usability.',
    "I'm also involved in the gaming community and Minecraft server hosting industry, where I work on hosting services, gaming communities, and web-based projects.",
    'My goal is to continuously improve my development skills, build meaningful products, and establish myself in the technology industry.',
  ],
  profileImage: '/src/assets/images/profile_studio_cobalt_1796369273729.jpg',
  profileAlt: 'Dark studio workstation of PixelAayush with dual monitors and cobalt blue rim lighting',
};

export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  items: string[];
}

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'frontend',
    title: 'Frontend',
    subtitle: 'Interfaces, layout systems, and responsive interactions',
    items: ['HTML5', 'CSS3', 'JavaScript', 'Responsive Web Design'],
  },
  {
    id: 'backend',
    title: 'Backend',
    subtitle: 'Server logic, API endpoints, and application routing',
    items: ['PHP', 'Node.js', 'Express.js'],
  },
  {
    id: 'database',
    title: 'Database',
    subtitle: 'Structured relational data modeling and queries',
    items: ['MySQL', 'PostgreSQL'],
  },
  {
    id: 'tools',
    title: 'Tools & Technologies',
    subtitle: 'Version control, styling frameworks, and motion tooling',
    items: ['Git', 'GitHub', 'VS Code', 'GSAP', 'Tailwind CSS'],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'flaggerhost',
    title: 'FlaggerHost',
    summary:
      'A Minecraft hosting brand focused on providing affordable and reliable game server hosting solutions.',
    details:
      'FlaggerHost is my active venture in the Minecraft hosting space, centered on accessible pricing, dependable server uptime, and community-oriented support for players and server owners.',
    status: 'ongoing',
    galleryCategory: 'Hosting',
    category: 'Game Server Hosting',
    stack: ['HTML5', 'CSS3', 'JavaScript', 'PHP', 'MySQL'],
    highlights: [
      'Affordable game server hosting architecture tailored for Minecraft communities',
      'Clean service storefront and client-friendly technical workflow',
      'Ongoing brand development and infrastructure operations',
    ],
    image: '/src/assets/images/project_flaggerhost_cobalt_1796369273500.jpg',
    imageAlt: 'Matte black cloud server blades and cubic voxel storage modules with cobalt blue LED highlights representing FlaggerHost',
  },
  {
    id: 'astrixra',
    title: 'Astrixra',
    summary:
      'A Discord bot project designed to provide useful server management, moderation, and community features.',
    details:
      'Astrixra is an ongoing Discord automation project built to help gaming and creator servers stay organized with reliable moderation commands, utility workflows, and member engagement tools.',
    status: 'ongoing',
    galleryCategory: 'Web App',
    category: 'Discord Bot & Management',
    stack: ['Node.js', 'JavaScript', 'Express.js', 'PostgreSQL'],
    highlights: [
      'Server management and moderation command workflows',
      'Community utility features designed for active Discord servers',
      'Modular command structure built for maintainability',
    ],
    image: '/src/assets/images/project_astrixra_cobalt_1796369275261.jpg',
    imageAlt: 'Interconnected frosted glass hexagonal nodes linked by cobalt optical filaments representing Astrixra',
  },
  {
    id: 'flagger-esports-manager',
    title: 'Flagger Esports Manager',
    summary:
      'An esports tournament management platform concept focused on helping tournament organizers manage teams, tournaments, matches, and results.',
    details:
      'Conceived for community tournament hosts who outgrow spreadsheets, Flagger Esports Manager explores structured bracket scheduling, team registration flows, and verified match reporting.',
    status: 'concept',
    galleryCategory: 'Concept',
    category: 'Esports Platform Concept',
    stack: ['JavaScript', 'Tailwind CSS', 'Node.js', 'Express.js', 'PostgreSQL'],
    highlights: [
      'Structured team rosters, bracket stages, and match score tracking',
      'Organizer-first dashboard concept for running competitive events',
      'Built around clean data states for teams and results',
    ],
    image: '/src/assets/images/project_esports_cobalt_1796369275605.jpg',
    imageAlt: 'Minimalist carbon and cobalt glass tournament bracket topology representing Flagger Esports Manager',
  },
  {
    id: 'pasalpage',
    title: 'PasalPage',
    summary:
      'A Nepal-focused digital business website concept designed to help local businesses establish an online presence.',
    details:
      'PasalPage explores how neighborhood shops and local service providers across Nepal can launch fast, mobile-ready storefronts and business profiles without complex technical overhead.',
    status: 'concept',
    galleryCategory: 'Concept',
    category: 'Local Web Concept · Nepal',
    stack: ['HTML5', 'Tailwind CSS', 'JavaScript', 'PHP', 'MySQL'],
    highlights: [
      'Designed around local Nepali business discovery and mobile-first visitors',
      'Clean product showcase and direct contact structure',
      'Focused on lightweight performance for everyday connections',
    ],
    image: '/src/assets/images/project_pasalpage_cobalt_1796369275595.jpg',
    imageAlt: 'Frosted glass storefront tiles with cobalt accent frames over dark Himalayan silhouettes for PasalPage',
  },
  {
    id: 'pixelclips-ai',
    title: 'PixelClips AI',
    summary:
      'An AI-powered video clipping application concept designed to identify interesting moments from videos and livestreams.',
    details:
      'PixelClips AI is a product concept exploring automated highlight detection across long-form gaming videos and livestreams so creators can review and export short-form moments faster.',
    status: 'concept',
    galleryCategory: 'Concept',
    category: 'Creator Tool Concept',
    stack: ['JavaScript', 'Tailwind CSS', 'Node.js', 'Express.js'],
    highlights: [
      'Timeline-centric concept for spotting high-energy stream moments',
      'Streamlined review flow from raw VOD to shareable clip candidates',
      'Crafted for gaming creators and highlight editors',
    ],
    image: '/src/assets/images/project_pixelclips_cobalt_1796369276307.jpg',
    imageAlt: 'Luminous cobalt blue waveform timeline bars over brushed dark aluminum representing PixelClips AI',
  },
];

export interface JourneyStep {
  id: string;
  phase: string;
  title: string;
  description: string;
  focus: string;
}

export const JOURNEY_STEPS: JourneyStep[] = [
  {
    id: 'learn-web',
    phase: 'Stage 01',
    title: 'Learning Web Development',
    description:
      'Started by mastering semantic HTML5, modern CSS3 layout systems, JavaScript fundamentals, and responsive design principles across desktop and mobile screens.',
    focus: 'HTML5 · CSS3 · JavaScript · Responsive Design',
  },
  {
    id: 'explore-backend',
    phase: 'Stage 02',
    title: 'Exploring Backend Development',
    description:
      'Expanded beyond the browser to understand server-side logic, routing, form handling, and relational databases with PHP, Node.js, Express.js, MySQL, and PostgreSQL.',
    focus: 'PHP · Node.js · Express.js · MySQL · PostgreSQL',
  },
  {
    id: 'build-projects',
    phase: 'Stage 03',
    title: 'Building Personal Projects',
    description:
      'Applied frontend and backend fundamentals by designing original digital products and concepts—combining Tailwind CSS, GSAP animations, and clean user workflows.',
    focus: 'Product Concepts · UI Craft · Git & GitHub',
  },
  {
    id: 'minecraft-hosting',
    phase: 'Stage 04',
    title: 'Working on Minecraft Hosting',
    description:
      'Founded FlaggerHost to bring affordable, reliable Minecraft server hosting to players while gaining hands-on experience running a technology-focused service brand.',
    focus: 'FlaggerHost · Service Operations · Community Trust',
  },
  {
    id: 'gaming-community',
    phase: 'Stage 05',
    title: 'Developing Gaming & Community Projects',
    description:
      'Continuing to build tools for online communities—including the Astrixra Discord bot and tournament platform concepts—while studying Computer Science in Nepal.',
    focus: 'Astrixra · Esports Concepts · CS Studies',
  },
];

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  description: string;
  highlights: string[];
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'web-dev',
    number: '01',
    title: 'Website Development',
    description:
      'Modern, responsive websites and brand interfaces built with semantic HTML5, Tailwind CSS, JavaScript, and purposeful GSAP motion.',
    highlights: [
      'Responsive desktop, tablet, and mobile layouts',
      'Clean typography and accessible user interfaces',
      'Smooth scroll-triggered animations and micro-interactions',
    ],
  },
  {
    id: 'backend-dev',
    number: '02',
    title: 'Backend Development',
    description:
      'Structured server-side applications, REST endpoints, and relational data workflows powered by Node.js, Express.js, PHP, MySQL, and PostgreSQL.',
    highlights: [
      'Input validation and secure request handling',
      'Relational database schema design and queries',
      'Maintainable API routes and server integrations',
    ],
  },
  {
    id: 'gaming-hosting',
    number: '03',
    title: 'Gaming & Hosting Solutions',
    description:
      'Practical solutions for gaming communities—from Minecraft hosting operations with FlaggerHost to Discord moderation bots and tournament workflows.',
    highlights: [
      'Minecraft server hosting insights via FlaggerHost',
      'Community management and Discord bot automation',
      'Custom web portals for gaming groups and events',
    ],
  },
];

export interface SocialLinkItem {
  id: string;
  label: string;
  handle: string;
  href: string;
  isPlaceholder: boolean;
}

export const SOCIAL_LINKS: SocialLinkItem[] = [
  {
    id: 'github',
    label: 'GitHub',
    handle: 'github.com/zyloxxynvrdie',
    href: 'https://github.com/zyloxxynvrdie',
    isPlaceholder: false,
  },
  {
    id: 'discord',
    label: 'Discord',
    handle: 'discord.com/users/1033034899470430268',
    href: 'https://discord.com/users/1033034899470430268',
    isPlaceholder: false,
  },
  {
    id: 'youtube',
    label: 'YouTube',
    handle: 'youtube.com/@PixelAayush12',
    href: 'https://www.youtube.com/@PixelAayush12',
    isPlaceholder: false,
  },
];

import { Section, SectionColors, Sections, SkillCategory } from './types';
import Home from '@/components/home';
import Works from '@/components/works';
import Projects from '@/components/projects';
import About from '@/components/about';
import Experiences from '@/components/experiences';
import Contact from '@/components/contact';
import Aitriplanner from '@/assets/images/aitriplanner-cover.webp';
import thewaitercompany from '@/assets/images/thewaitercompany-cover.webp';
import webalora from '@/assets/images/webalora-cover.webp';
import Sparkonomy from '@/assets/images/sparkonomy.webp';
import Metamorpher from '@/assets/images/Metamorpher.webp';
import Wavex from '@/assets/images/wavex.webp';
import LocalGovAI from '@/assets/images/LocalGovAI.webp';

export const ANIMATION_DURATION = {
 SHORT: 0.2,
 MEDIUM: 0.4,
 LONG: 0.8,
 MOBILE: {
  SHORT: 0.15,
  MEDIUM: 0.3,
  LONG: 0.6,
 },
};

export const mobileButtonVariants = {
 hidden: { opacity: 0, y: 10 },
 visible: (i: number) => ({
  opacity: 1,
  y: 0,
  transition: {
   delay: i * 0.1,
   duration: 0.5,
  },
 }),
 exit: {
  opacity: 0,
  y: 10,
  transition: { duration: 0.3 },
 },
};

export const SECTIONS: Section[] = [
 { content: <Home />, title: 'Home' },
 { content: <Works />, title: 'Works' },
 { content: <Projects />, title: 'Projects' }, // New section
 { content: <About />, title: 'About' }, // New section
 { content: <Experiences />, title: 'Experiences' },
 { content: <Contact />, title: 'Contact' },
];

export const THEMES: Record<string, SectionColors> = {
 main: {
  background: 'var(--theme-1-background)',
  primary: 'var(--theme-1-primary)',
  secondary: 'var(--theme-1-secondary)',
  accent: 'var(--theme-1-accent)',
 },
 Aitriplanner: {
  background: 'var(--theme-2-background)',
  primary: 'var(--theme-2-primary)',
  secondary: 'var(--theme-2-secondary)',
  accent: 'var(--theme-2-accent)',
 },
 thewaitercompany: {
  background: 'var(--theme-3-background)',
  primary: 'var(--theme-3-primary)',
  secondary: 'var(--theme-3-secondary)',
  accent: 'var(--theme-3-accent)',
 },
 threepointonefour: {
  background: 'var(--theme-4-background)',
  primary: 'var(--theme-4-primary)',
  secondary: 'var(--theme-4-secondary)',
  accent: 'var(--theme-4-accent)',
 },
 experiences: {
  background: 'var(--theme-5-background)',
  primary: 'var(--theme-5-primary)',
  secondary: 'var(--theme-5-secondary)',
  accent: 'var(--theme-5-accent)',
 },
 metamorpher: {
  background: 'var(--theme-6-background)',
  primary: 'var(--theme-6-primary)',
  secondary: 'var(--theme-6-secondary)',
  accent: 'var(--theme-6-accent)',
 },
 aiTripPlanner: {
  background: 'var(--theme-7-background)',
  primary: 'var(--theme-7-primary)',
  secondary: 'var(--theme-7-secondary)',
  accent: 'var(--theme-7-accent)',
 },
 waiterWebsite: {
  background: 'var(--theme-8-background)',
  primary: 'var(--theme-8-primary)',
  secondary: 'var(--theme-8-secondary)',
  accent: 'var(--theme-8-accent)',
 },
 about: {
  background: 'var(--theme-9-background)',
  primary: 'var(--theme-9-primary)',
  secondary: 'var(--theme-9-secondary)',
  accent: 'var(--theme-9-accent)',
 },
 LocalGovAI: {
  background: 'var(--theme-10-background)',
  primary: 'var(--theme-10-primary)',
  secondary: 'var(--theme-10-secondary)',
  accent: 'var(--theme-10-accent)',
 },
};

export const SECTION_THEME_MAP: {
 [key: number]: SectionColors | { [subKey: number]: SectionColors };
} = {
 [Sections.Home]: THEMES.main,
 [Sections.Works]: {
  0: THEMES.Aitriplanner,
  1: THEMES.thewaitercompany,
  2: THEMES.threepointonefour,
 },
 [Sections.Projects]: {
  0: THEMES.metamorpher,
  1: THEMES.LocalGovAI,
  2: THEMES.aiTripPlanner,
  3: THEMES.waiterWebsite,
 },
 [Sections.About]: THEMES.about,
 [Sections.Experience]: THEMES.experiences,
 [Sections.Contact]: THEMES.main,
};

export const WORKS_ITEMS = [
 {
  cover: webalora,
  title: 'WebAlora',
  subject: 'Web Development and Maintenance',
  description:
   'Webalora is a Professional IT solutions for finance and legal sectors, delivering excellence in technology services.',
  link: 'https://webalora.com/',
  techStack: ['Next.js', 'Typescript', 'Strapi', 'SEO Optimization'],
 },
 {
  cover: Sparkonomy,
  title: 'StepNex Technologies',
  subject: 'Frontend Developer Intern',
  description:
   'Involved in the design and development of ERP system. Working on any frontend task assigned including UI design, coding, and debugging',
  link: 'https://www.sparkonomy.com/',
  techStack: ['Vite', 'TypeScript', 'WebGL', 'Three.js', 'GSAP'],
 },
 {
  cover: thewaitercompany,
  title: 'TheWaiterCompany',
  subject: 'Prototyping and Implementation',
  description:
   'TheWaiterCompany is a QR code-based platform that simplifies restaurant operations through digital ordering and inventory management.',
  link: 'https://www.thewaitercompany.in/',
  techStack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'MongoDB', 'REST APIs'],
 },
];

export const PROJECTS_ITEMS = [
 {
  cover: Metamorpher,
  title: 'MetaMorpher',
  subject: 'Web-based Multimedia Conversion Tool',
  description:
   'A browser-based multimedia conversion tool for images, audio, and video files with client-side processing for enhanced privacy.',
  demoLink: 'https://metamorpher.kroszborg.co/',
  techStack: ['Next.js', 'TypeScript', 'TailwindCSS', 'WebAssembly', 'FFmpeg'],
 },
 {
  cover: LocalGovAI,
  title: 'LocalGov.AI',
  subject: 'Understand Your Local Laws in Plain English',
  description:
   'LocalGov.AI is your AI-powered guide to understanding local government laws and policies in plain English',
  demoLink: 'https://localgov.kroszborg.co/',
  techStack: ['Next.js', 'TypeScript', 'TailwindCSS', 'OpenAI'],
 },
 {
  cover: Aitriplanner,
  title: 'AI Trip Planner',
  subject: 'AI-Powered Travel Planning',
  description:
   'A responsive interface with GPT-based AI algorithms for real-time, tailored travel recommendations and itinerary generation.',
  demoLink: 'https://palechatoursandtravels.vercel.app/',
  techStack: ['Next.js', 'TypeScript', 'OpenAI', 'Vercel', 'TailwindCSS'],
 },
 {
  cover: Wavex,
  title: 'WaveX AI',
  subject: 'Startup Product Development',
  description:
   'Connect with investors who believe in your vision through our AI-powered matching platform.',
  demoLink: 'https://wave-xai.vercel.app/',
  techStack: ['Next.js', 'TypeScript', 'TailwindCSS', 'OpenAI', 'Vercel'],
 },
];

export const WORK_SUBSECTIONS = WORKS_ITEMS.length;
export const PROJECT_SUBSECTIONS = PROJECTS_ITEMS.length;

export const experiences = [
 { date: 'Feb 2025 - Present', title: 'WebAlora', role: 'Website Developer' },
 {
  date: 'Feb 2025 - May 2025',
  title: 'StepNex Technologies',
  role: 'Frontend Developer Intern',
 },
 {
  date: 'Oct 2024 - Mar 2025',
  title: 'The Waiter Company',
  role: 'Frontend Developer Intern',
 },
];

// Skills data for the About section - updated from resume
export const SKILLS: SkillCategory[] = [
 {
  category: 'Frontend Development',
  items: [
   'React.js',
   'Next.js',
   'TypeScript',
   'JavaScript (ES6+)',
   'HTML5',
   'CSS3',
   'Tailwind CSS',
   'THREE.js',
   'GSAP',
  ],
 },
 {
  category: 'Backend & Database',
  items: ['Node.js', 'Express.js', 'MongoDB', 'MySQL', 'Python', 'REST APIs'],
 },
 {
  category: 'Developer Tools',
  items: [
   'Git',
   'Docker',
   'Webpack',
   'VS Code',
   'Vercel',
   'CI/CD',
   'SEO Optimization',
  ],
 },
 {
  category: 'Technical Skills',
  items: [
   'Responsive Design',
   'Performance Optimization',
   'Web Accessibility',
   'Analytics Integration',
  ],
 },
];

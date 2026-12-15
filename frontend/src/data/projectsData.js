import heroBg from '../assets/images/hero-bg.png';
import logoImg from '../assets/images/logo.png';

/**
 * Reusable project showcase data for SAREN TECH.
 * Replace `screenshot` and `liveUrl` as new project assets are added.
 */
export const PROJECTS_DATA = [
  {
    id: 'saren-tech-platform',
    title: 'SAREN TECH Official Platform',
    category: 'Web Application',
    screenshot: heroBg,
    description:
      'Responsive company web platform featuring glassmorphism navigation, scroll-driven service architecture, and Django REST integration.',
    techStack: ['React.js', 'Plain CSS', 'Django REST', 'MySQL'],
    liveUrl: null,
    staggerClass: 'stagger-left',
  },
  {
    id: 'brand-identity-system',
    title: 'SAREN TECH Digital Identity',
    category: 'Brand & UI System',
    screenshot: logoImg,
    description:
      'Cohesive visual design system built around crisp typography, high-contrast surfaces, and #FF5A00 interactive highlights.',
    techStack: ['UI Architecture', 'CSS Grid', 'Responsive Design'],
    liveUrl: null,
    staggerClass: 'stagger-center',
  },
  {
    id: 'full-stack-api-core',
    title: 'Scalable Web & API Core',
    category: 'Custom Software',
    screenshot: heroBg,
    description:
      'Modular frontend-to-backend architecture engineered for client inquiries, service management, and portfolio publishing.',
    techStack: ['Vite', 'Axios', 'Python', 'Django Admin'],
    liveUrl: null,
    staggerClass: 'stagger-right',
  },
];

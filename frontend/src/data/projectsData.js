import heroBg from '../assets/images/hero-bg.png';
import logoImg from '../assets/images/logo.png';

/**
 * Client project showcase data for SAREN TECH.
 * Swap `title`, `category`, `screenshot`, and `liveUrl` as live client launches are added.
 */
export const PROJECTS_DATA = [
  {
    id: 'client-booking-platform',
    title: 'Event & Service Booking Platform',
    category: 'Client Web App',
    screenshot: heroBg,
    description:
      'Built a fast, mobile-first booking and discovery web application from scratch with real-time slot availability, automated inquiry routing, and an admin dashboard.',
    techStack: ['React.js', 'REST API', 'MySQL', 'Responsive UI', 'SEO'],
    liveUrl: null,
    staggerClass: 'stagger-left',
  },
  {
    id: 'client-edtech-portal',
    title: 'EdTech Counseling & Lead Portal',
    category: 'Client Platform',
    screenshot: logoImg,
    description:
      'Revamped a client’s student counseling platform into a high-converting, responsive web experience with interactive country guides, lead capture funnels, and CRM sync.',
    techStack: ['React.js', 'Django REST', 'MySQL', 'Analytics', 'UI/UX'],
    liveUrl: null,
    staggerClass: 'stagger-center',
  },
  {
    id: 'client-commerce-suite',
    title: 'Custom D2C Storefront & Operations Hub',
    category: 'Custom Software',
    screenshot: heroBg,
    description:
      'Engineered an end-to-end digital storefront and inventory workflow system tailored for a growing retail brand, improving checkout speed and order tracking.',
    techStack: ['Vite', 'Python', 'Django Admin', 'Payment API', 'Cloud'],
    liveUrl: null,
    staggerClass: 'stagger-right',
  },
];

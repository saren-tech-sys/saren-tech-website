import serviceWebsiteImg from '../assets/services/service-website.png';
import serviceMobileImg from '../assets/services/service-mobile.png';
import serviceSoftwareImg from '../assets/services/service-software.png';
import serviceVideoImg from '../assets/services/service-video.png';
import serviceMarketingImg from '../assets/services/service-marketing.png';
import {
  CpuLayersIcon,
  FilmPlayIcon,
  GlobeCodeIcon,
  SmartphoneIcon,
  TrendUpIcon,
} from '../components/common/Icons';

export const SERVICES_DATA = [
  {
    id: 'website-development',
    number: '01',
    visualSlot: 'website',
    visualLabel: 'WEBSITE',
    icon: GlobeCodeIcon,
    image: serviceWebsiteImg,
    title: 'Website Development',
    description:
      'Custom, responsive websites and web applications built for speed, accessibility, and long-term scalability.',
    features: [
      'Responsive layouts tailored for desktop, tablet, and mobile',
      'Clean frontend architecture with React and modern APIs',
      'SEO-ready structure and fast page load performance',
    ],
    tags: ['React.js', 'Vite', 'Responsive UI', 'SEO Ready'],
  },
  {
    id: 'mobile-app-development',
    number: '02',
    visualSlot: 'mobile',
    visualLabel: 'MOBILE APP',
    icon: SmartphoneIcon,
    image: serviceMobileImg,
    title: 'Mobile App Development',
    description:
      'Intuitive iOS and Android applications engineered to deliver reliable performance and seamless user experiences.',
    features: [
      'Cross-platform and native mobile app engineering',
      'Smooth navigation, offline support, and push notifications',
      'End-to-end API integration and store deployment readiness',
    ],
    tags: ['iOS & Android', 'REST APIs', 'Offline Sync'],
  },
  {
    id: 'custom-software-development',
    number: '03',
    visualSlot: 'software',
    visualLabel: 'SOFTWARE',
    icon: CpuLayersIcon,
    image: serviceSoftwareImg,
    title: 'Custom Software Development',
    description:
      'Tailored backend systems, internal dashboards, and workflow automation built around your exact business operations.',
    features: [
      'Scalable REST APIs and database architecture with Django & MySQL',
      'Role-based admin panels and business workflow tools',
      'Maintainable, modular codebase built for future expansion',
    ],
    tags: ['Python', 'Django REST', 'MySQL', 'Admin Panels'],
  },
  {
    id: 'video-editing-content',
    number: '04',
    visualSlot: 'video',
    visualLabel: 'VIDEO & CONTENT',
    icon: FilmPlayIcon,
    image: serviceVideoImg,
    title: 'Video Editing & Content Creation',
    description:
      'Sharp, engaging visual storytelling and branded media designed to capture attention across digital platforms.',
    features: [
      'High-retention short-form and long-form video editing',
      'Product explainers, motion graphics, and brand reels',
      'Consistent visual pacing aligned with your brand identity',
    ],
    tags: ['Brand Reels', 'Motion Graphics', 'Product Videos'],
  },
  {
    id: 'digital-marketing',
    number: '05',
    visualSlot: 'marketing',
    visualLabel: 'MARKETING',
    icon: TrendUpIcon,
    image: serviceMarketingImg,
    title: 'Digital Marketing',
    description:
      'Data-driven digital campaigns focused on expanding your reach, strengthening brand visibility, and converting customers.',
    features: [
      'Search engine optimization and targeted social campaigns',
      'Conversion-focused landing funnels and analytics tracking',
      'Clear reporting tied to measurable business growth',
    ],
    tags: ['SEO', 'Social Campaigns', 'Analytics'],
  },
];

import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import ServiceVisual from './ServiceVisual';
import './Services.css';

const SERVICES_DATA = [
  {
    id: 'website-development',
    number: '01',
    visualSlot: 'website',
    visualLabel: 'WEBSITE',
    title: 'Website Development',
    description:
      'Custom, responsive websites and web applications built for speed, accessibility, and long-term scalability.',
    features: [
      'Responsive layouts tailored for desktop, tablet, and mobile',
      'Clean frontend architecture with React and modern APIs',
      'SEO-ready structure and fast page load performance',
    ],
  },
  {
    id: 'mobile-app-development',
    number: '02',
    visualSlot: 'mobile',
    visualLabel: 'MOBILE APP',
    title: 'Mobile App Development',
    description:
      'Intuitive iOS and Android applications engineered to deliver reliable performance and seamless user experiences.',
    features: [
      'Cross-platform and native mobile app engineering',
      'Smooth navigation, offline support, and push notifications',
      'End-to-end API integration and store deployment readiness',
    ],
  },
  {
    id: 'custom-software-development',
    number: '03',
    visualSlot: 'software',
    visualLabel: 'SOFTWARE',
    title: 'Custom Software Development',
    description:
      'Tailored backend systems, internal dashboards, and workflow automation built around your exact business operations.',
    features: [
      'Scalable REST APIs and database architecture with Django & MySQL',
      'Role-based admin panels and business workflow tools',
      'Maintainable, modular codebase built for future expansion',
    ],
  },
  {
    id: 'video-editing-content',
    number: '04',
    visualSlot: 'video',
    visualLabel: 'VIDEO & CONTENT',
    title: 'Video Editing & Content Creation',
    description:
      'Sharp, engaging visual storytelling and branded media designed to capture attention across digital platforms.',
    features: [
      'High-retention short-form and long-form video editing',
      'Product explainers, motion graphics, and brand reels',
      'Consistent visual pacing aligned with your brand identity',
    ],
  },
  {
    id: 'digital-marketing',
    number: '05',
    visualSlot: 'marketing',
    visualLabel: 'MARKETING',
    title: 'Digital Marketing',
    description:
      'Data-driven digital campaigns focused on expanding your reach, strengthening brand visibility, and converting customers.',
    features: [
      'Search engine optimization and targeted social campaigns',
      'Conversion-focused landing funnels and analytics tracking',
      'Clear reporting tied to measurable business growth',
    ],
  },
];

export default function Services() {
  const [activeId, setActiveId] = useState(SERVICES_DATA[0].id);
  const sectionRef = useRef(null);
  const rightContainerRef = useRef(null);
  const itemRefs = useRef({});
  const ratiosRef = useRef(new Map());

  useEffect(() => {
    const mediaQuery = window.matchMedia('(min-width: 900px)');
    let observer = null;
    let rafId = null;

    const handleDesktopScroll = () => {
      if (rafId) return;
      rafId = requestAnimationFrame(() => {
        rafId = null;
        const section = sectionRef.current;
        const rightContainer = rightContainerRef.current;
        if (!section || !rightContainer) return;

        const rect = section.getBoundingClientRect();
        const totalTrack = section.offsetHeight - window.innerHeight;
        if (totalTrack <= 0) return;

        const scrolled = Math.min(Math.max(-rect.top, 0), totalTrack);
        const progress = scrolled / totalTrack;

        const maxRightScroll =
          rightContainer.scrollHeight - rightContainer.clientHeight;
        if (maxRightScroll > 0) {
          rightContainer.scrollTop = progress * maxRightScroll;
        }

        const activeIndex = Math.min(
          SERVICES_DATA.length - 1,
          Math.round(progress * (SERVICES_DATA.length - 1))
        );
        const nextId = SERVICES_DATA[activeIndex].id;
        setActiveId((prev) => (prev === nextId ? prev : nextId));
      });
    };

    const setupInteraction = () => {
      if (observer) {
        observer.disconnect();
        observer = null;
      }
      window.removeEventListener('scroll', handleDesktopScroll);
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
      ratiosRef.current.clear();

      if (mediaQuery.matches) {
        handleDesktopScroll();
        window.addEventListener('scroll', handleDesktopScroll, { passive: true });
      } else {
        observer = new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              const id = entry.target.getAttribute('data-service-id');
              if (!id) return;
              ratiosRef.current.set(
                id,
                entry.isIntersecting ? entry.intersectionRatio : 0
              );
            });

            let bestId = null;
            let bestRatio = 0;
            ratiosRef.current.forEach((ratio, id) => {
              if (ratio > bestRatio) {
                bestRatio = ratio;
                bestId = id;
              }
            });

            if (bestId && bestRatio > 0) {
              setActiveId((prev) => (prev === bestId ? prev : bestId));
            }
          },
          {
            root: null,
            rootMargin: '-30% 0px -40% 0px',
            threshold: [0, 0.25, 0.5, 0.75, 1],
          }
        );

        SERVICES_DATA.forEach((service) => {
          const el = itemRefs.current[service.id];
          if (el) observer.observe(el);
        });
      }
    };

    setupInteraction();
    mediaQuery.addEventListener('change', setupInteraction);

    return () => {
      window.removeEventListener('scroll', handleDesktopScroll);
      mediaQuery.removeEventListener('change', setupInteraction);
      if (observer) observer.disconnect();
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  const handleSelectService = (id) => {
    setActiveId(id);
    const index = SERVICES_DATA.findIndex((item) => item.id === id);
    const section = sectionRef.current;

    if (window.matchMedia('(min-width: 900px)').matches && section && index !== -1) {
      const totalTrack = section.offsetHeight - window.innerHeight;
      const sectionTop = section.getBoundingClientRect().top + window.scrollY;
      const targetY =
        sectionTop + (index / (SERVICES_DATA.length - 1)) * totalTrack;
      window.scrollTo({ top: targetY, behavior: 'smooth' });
    } else {
      const target = itemRefs.current[id];
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }
  };

  return (
    <section
      ref={sectionRef}
      className="saren-services-section"
      id="services"
      aria-label="Our Services"
    >
      <div className="saren-services-sticky">
        <div className="saren-services-container">
          <div className="saren-services-header">
            <p className="saren-services-eyebrow">WHAT WE DO</p>
            <h2 className="saren-services-heading">
              Solutions Built to Help You Build, Create &amp; Grow.
            </h2>
          </div>

          <div className="saren-services-layout">
            {/* Left Side (40%): Stationary Visual Diagram */}
            <div className="saren-services-left">
              <ServiceVisual
                services={SERVICES_DATA}
                activeId={activeId}
                onSelect={handleSelectService}
              />
            </div>

            {/* Right Side (60%): Scrollable Services */}
            <div
              ref={rightContainerRef}
              className="saren-services-right"
              aria-label="Services list"
            >
              {SERVICES_DATA.map((service) => {
                const isActive = service.id === activeId;
                return (
                  <article
                    key={service.id}
                    data-service-id={service.id}
                    ref={(el) => {
                      itemRefs.current[service.id] = el;
                    }}
                    className={`saren-service-card${isActive ? ' is-active' : ''}`}
                  >
                    <div className="saren-service-meta">
                      <span className="saren-service-number">{service.number}</span>
                      <span className="saren-service-divider" aria-hidden="true" />
                    </div>

                    <h3 className="saren-service-title">{service.title}</h3>
                    <p className="saren-service-desc">{service.description}</p>

                    <ul className="saren-service-features">
                      {service.features.map((feature) => (
                        <li key={feature} className="saren-service-feature-item">
                          <span className="saren-feature-dot" aria-hidden="true" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>

                    <Link to="/services" className="saren-service-link">
                      Explore Service
                      <span className="saren-service-arrow" aria-hidden="true">
                        &rarr;
                      </span>
                    </Link>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

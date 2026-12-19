import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckIcon } from '../common/Icons';
import { SERVICES_DATA } from '../../data/servicesData';
import ServiceVisual from './ServiceVisual';
import './Services.css';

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
          Math.floor(progress * SERVICES_DATA.length * 0.999)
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

    if (
      window.matchMedia('(min-width: 900px)').matches &&
      section &&
      index !== -1
    ) {
      const totalTrack = section.offsetHeight - window.innerHeight;
      const sectionTop = section.getBoundingClientRect().top + window.scrollY;
      const targetY =
        sectionTop + ((index + 0.5) / SERVICES_DATA.length) * totalTrack;
      if (window.__lenis) {
        window.__lenis.scrollTo(targetY, { duration: 1.0 });
      } else {
        window.scrollTo({ top: targetY, behavior: 'smooth' });
      }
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
                const Icon = service.icon;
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
                      <span className="saren-service-icon-badge" aria-hidden="true">
                        <Icon />
                      </span>
                      <span className="saren-service-divider" aria-hidden="true" />
                    </div>

                    <h3 className="saren-service-title">{service.title}</h3>
                    <p className="saren-service-desc">{service.description}</p>

                    <ul className="saren-service-features">
                      {service.features.map((feature) => (
                        <li key={feature} className="saren-service-feature-item">
                          <span className="saren-feature-check" aria-hidden="true">
                            <CheckIcon />
                          </span>
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="saren-service-footer">
                      <ul className="saren-service-tags" aria-label="Capabilities">
                        {service.tags.map((tag) => (
                          <li key={tag} className="saren-service-tag">
                            {tag}
                          </li>
                        ))}
                      </ul>

                      <Link to="/services" className="saren-service-link">
                        Explore Service
                        <span className="saren-service-arrow" aria-hidden="true">
                          &rarr;
                        </span>
                      </Link>
                    </div>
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

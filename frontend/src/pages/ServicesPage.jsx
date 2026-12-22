import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Navbar from '../components/Navbar/Navbar';
import HalftoneWordmarkFooter from '../components/Footer/HalftoneWordmarkFooter';
import { CheckIcon } from '../components/common/Icons';
import { SERVICES_DATA } from '../data/servicesData';
import { fetchServicesWithFallback } from '../utils/siteContent';
import servicesHeroImg from '../assets/services/services-hero.png';
import './ServicesPage.css';

const DELIVERY_PROCESS = [
  {
    step: '01',
    title: 'Discovery & Scope',
    desc: 'We align on business goals, user flows, technical requirements, and launch milestones.',
  },
  {
    step: '02',
    title: 'Design & Architecture',
    desc: 'Wireframes, visual systems, and scalable backend schemas crafted before a single line ships.',
  },
  {
    step: '03',
    title: 'Iterative Engineering',
    desc: 'Weekly staging previews so you can test features early and guide refinements in real time.',
  },
  {
    step: '04',
    title: 'Launch & Growth',
    desc: 'Production deployment, performance audits, analytics setup, and post-launch support.',
  },
];

const ENGAGEMENT_MODELS = [
  {
    id: 'fixed',
    num: '01',
    tag: 'FIXED SCOPE',
    title: 'Project-Based Delivery',
    description:
      'Ideal for launching a company website, MVP mobile app, or targeted campaign with clearly defined milestones and timelines.',
    highlights: [
      'New Websites & MVPs',
      'Weekly Milestone Demos',
      'Clear Scope & Launch Timeline',
    ],
  },
  {
    id: 'dedicated',
    num: '02',
    tag: 'DEDICATED TEAM',
    title: 'Ongoing Product Engineering',
    description:
      'Continuous full-stack development, UI refinements, and feature rollouts built around your evolving product roadmap.',
    highlights: [
      'Scaling Platforms & Apps',
      'Direct Sprint Collaboration',
      'Continuous Feature & API Delivery',
    ],
  },
  {
    id: 'retainer',
    num: '03',
    tag: 'GROWTH & MEDIA',
    title: 'Content & Marketing Retainer',
    description:
      'Consistent brand video production, SEO optimization, and conversion-focused campaigns to sustain customer growth.',
    highlights: [
      'Brand Reach & Leads',
      'Monthly Video & Content Drops',
      'SEO & Funnel Tracking',
    ],
  },
];

export default function ServicesPage() {
  const { hash } = useLocation();
  const [services, setServices] = useState(SERVICES_DATA);
  const [selectedId, setSelectedId] = useState('all');
  const [mobileExpandedId, setMobileExpandedId] = useState(SERVICES_DATA[0].id);

  useEffect(() => {
    let active = true;
    fetchServicesWithFallback().then((list) => {
      if (active && list.length > 0) {
        setServices(list);
      }
    });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.replace('#', ''));
      if (target) {
        setTimeout(() => {
          target.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }, 80);
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [hash]);

  const visibleServices =
    selectedId === 'all'
      ? services
      : services.filter((service) => service.id === selectedId);

  return (
    <div className="services-page">
      <Navbar />

      <main>
        {/* 1. Executive Split Masthead + Delivery Guarantees */}
        <section className="services-page-hero" aria-label="Our Services">
          <div className="services-page-container">
            <div className="services-page-header-split">
              <div className="services-page-hero-left">
                <span className="services-page-kicker">CAPABILITIES</span>
                <h1 className="services-page-title">
                  Digital Solutions{' '}
                  <span className="services-page-accent">
                    Built to Perform.
                  </span>
                </h1>
                <p className="services-page-lead">
                  From high-speed websites and mobile applications to custom
                  backend software, video storytelling, and digital marketing —
                  we engineer everything needed to scale your business online.
                </p>

                <div className="services-hero-actions">
                  <Link to="/contact" className="services-hero-btn-primary">
                    Start a Project &rarr;
                  </Link>
                  <a href="#catalog" className="services-hero-btn-secondary">
                    Explore Capabilities
                  </a>
                </div>
              </div>

              {/* Right: Isometric Digital Solutions Illustration */}
              <div className="services-hero-visual">
                <img
                  src={servicesHeroImg}
                  alt="Digital product engineering and design"
                  className="services-hero-illustration"
                />
              </div>
            </div>

            {/* Clean Architectural Filter Bar */}
            <div
              className="services-page-filter-dock"
              role="tablist"
              aria-label="Filter services"
            >
              <button
                type="button"
                role="tab"
                aria-selected={selectedId === 'all'}
                className={`services-page-filter-btn ${selectedId === 'all' ? 'is-active' : ''
                  }`}
                onClick={() => setSelectedId('all')}
              >
                All Services ({services.length})
              </button>
              {services.map((service) => (
                <button
                  key={service.id}
                  type="button"
                  role="tab"
                  aria-selected={selectedId === service.id}
                  className={`services-page-filter-btn ${selectedId === service.id ? 'is-active' : ''
                    }`}
                  onClick={() => setSelectedId(service.id)}
                >
                  {service.title}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* 2. Detailed Service Dossiers (Alternating Left/Right) */}
        <section
          id="catalog"
          className="services-page-catalog"
          aria-label="Service Capabilities"
        >
          <div className="services-page-container">
            <div className="services-page-list">
              {visibleServices.map((service, index) => {
                const IconComponent = service.icon;
                const isReversed = index % 2 === 1;
                const isExpanded =
                  selectedId !== 'all' || mobileExpandedId === service.id;
                const serviceNum = String(
                  services.findIndex((s) => s.id === service.id) + 1
                ).padStart(2, '0');

                return (
                  <article
                    key={service.id}
                    id={`service-${service.id}`}
                    className={`services-page-card${isReversed ? ' is-reversed' : ''
                      }${isExpanded ? ' is-expanded' : ''}`}
                  >
                    {/* Mobile Compact Accordion Trigger */}
                    <button
                      type="button"
                      className="services-page-mobile-trigger"
                      aria-expanded={isExpanded}
                      onClick={() =>
                        setMobileExpandedId((prev) =>
                          prev === service.id ? '' : service.id
                        )
                      }
                    >
                      <span className="services-page-icon-wrap">
                        <IconComponent />
                      </span>
                      <span className="services-page-mobile-meta">
                        <span className="services-page-mobile-label">
                          {serviceNum} &middot; {service.visualLabel}
                        </span>
                        <span className="services-page-mobile-title">
                          {service.title}
                        </span>
                      </span>
                      <span
                        className="services-page-mobile-toggle"
                        aria-hidden="true"
                      >
                        {isExpanded ? '\u2212' : '+'}
                      </span>
                    </button>

                    <div className="services-page-card-left">
                      <div className="services-page-card-head">
                        <span className="services-page-icon-wrap">
                          <IconComponent />
                        </span>
                        <div className="services-page-card-meta">
                          <span className="services-page-card-num">
                            {serviceNum}
                          </span>
                          <span className="services-page-card-label">
                            {service.visualLabel}
                          </span>
                        </div>
                      </div>

                      <h2 className="services-page-card-title">
                        {service.title}
                      </h2>
                      <p className="services-page-card-desc">
                        {service.description}
                      </p>

                      <div className="services-page-deliverables">
                        <p className="services-page-features-title">
                          KEY DELIVERABLES
                        </p>
                        <ul className="services-page-features">
                          {service.features.map((feature) => (
                            <li
                              key={feature}
                              className="services-page-feature-item"
                            >
                              <CheckIcon className="services-page-check" />
                              <span>{feature}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="services-page-card-footer">
                        <div className="services-page-tags">
                          {service.tags.map((tag) => (
                            <span key={tag} className="services-page-tag">
                              {tag}
                            </span>
                          ))}
                        </div>

                        <Link to="/contact" className="services-page-card-cta">
                          Discuss {service.visualLabel} &rarr;
                        </Link>
                      </div>
                    </div>

                    <div className="services-page-card-right">
                      <div className="services-page-visual-stage">
                        <span className="services-page-visual-watermark" aria-hidden="true">
                          {serviceNum}
                        </span>
                        {service.image ? (
                          <img
                            src={service.image}
                            alt={service.title}
                            className="services-page-visual-img"
                            loading="lazy"
                          />
                        ) : (
                          <div className="services-page-visual-fallback">
                            <span className="services-page-visual-fallback-icon">
                              <IconComponent />
                            </span>
                            <span className="services-page-visual-fallback-label">
                              {service.visualLabel} ENGINEERING
                            </span>
                          </div>
                        )}
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* 3. 4-Step Delivery Process */}
        <section
          className="services-process-section"
          aria-label="Our Delivery Process"
        >
          <div className="services-page-container">
            <div className="services-process-header">
              <span className="services-page-kicker">WORKFLOW</span>
              <h2 className="services-page-section-heading">
                From Idea to Production in Four Disciplined Phases
              </h2>
            </div>

            <div className="services-process-grid">
              {DELIVERY_PROCESS.map((item) => (
                <article key={item.step} className="services-process-card">
                  <span className="services-process-step">{item.step}</span>
                  <h3 className="services-process-title">{item.title}</h3>
                  <p className="services-process-desc">{item.desc}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 4. Editorial Engagement Ledger */}
        <section
          className="services-page-models"
          aria-label="Engagement Models"
        >
          <div className="services-page-container">
            <div className="services-page-models-header">
              <div>
                <span className="services-page-kicker">HOW WE ENGAGE</span>
                <h2 className="services-page-section-heading">
                  Flexible Collaboration Tailored to Your Scope
                </h2>
              </div>
              <p className="services-page-section-sub">
                Whether you need a one-time launch, an embedded engineering
                partner, or ongoing growth support — we adapt to how your team
                works.
              </p>
            </div>

            <div className="services-engage-ledger">
              {ENGAGEMENT_MODELS.map((model) => (
                <article key={model.id} className="services-engage-row">
                  <div className="services-engage-row-id">
                    <span className="services-engage-row-num">
                      {model.num}
                    </span>
                    <div className="services-engage-row-heading">
                      <span className="services-engage-row-tag">
                        {model.tag}
                      </span>
                      <h3 className="services-engage-row-title">
                        {model.title}
                      </h3>
                    </div>
                  </div>

                  <div className="services-engage-row-body">
                    <p className="services-engage-row-desc">
                      {model.description}
                    </p>
                    <ul className="services-engage-row-points">
                      {model.highlights.map((item) => (
                        <li key={item} className="services-engage-row-point">
                          <CheckIcon className="services-engage-row-check" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="services-engage-row-action">
                    <Link to="/contact" className="services-engage-row-cta">
                      Discuss Model &rarr;
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 5. Bottom CTA */}
        <section className="services-page-cta-band" aria-label="Start a Project">
          <div className="services-page-container services-page-cta-inner">
            <h2 className="services-page-cta-heading">
              Not Sure Which Service Fits Best?
            </h2>
            <p className="services-page-cta-sub">
              Share your goals with us and we&apos;ll recommend the right mix of
              web, mobile, software, or marketing solutions.
            </p>
            <div className="services-page-cta-actions">
              <Link to="/contact" className="services-page-btn-primary">
                Let&apos;s Talk &rarr;
              </Link>
              <Link to="/projects" className="services-page-btn-ghost">
                Explore Our Work
              </Link>
            </div>
          </div>
        </section>
      </main>

      <HalftoneWordmarkFooter />
    </div>
  );
}

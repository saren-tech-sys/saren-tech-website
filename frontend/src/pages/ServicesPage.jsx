import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar/Navbar';
import HalftoneWordmarkFooter from '../components/Footer/HalftoneWordmarkFooter';
import { CheckIcon } from '../components/common/Icons';
import { SERVICES_DATA } from '../data/servicesData';
import './ServicesPage.css';

const ENGAGEMENT_MODELS = [
  {
    id: 'fixed',
    num: '01',
    tag: 'FIXED SCOPE',
    title: 'Project-Based Delivery',
    description:
      'Ideal for launching a company website, MVP mobile app, or targeted campaign with clearly defined milestones and timelines.',
    highlights: [
      'Best for: New Websites & MVPs',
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
      'Best for: Scaling Platforms & Apps',
      'Direct Slack / Sprint Collaboration',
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
      'Best for: Brand Reach & Leads',
      'Monthly Video & Content Drops',
      'SEO & Funnel Performance Tracking',
    ],
  },
];

export default function ServicesPage() {
  const [selectedId, setSelectedId] = useState('all');
  const [mobileExpandedId, setMobileExpandedId] = useState(SERVICES_DATA[0].id);
  const [activeModelId, setActiveModelId] = useState(ENGAGEMENT_MODELS[0].id);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const visibleServices =
    selectedId === 'all'
      ? SERVICES_DATA
      : SERVICES_DATA.filter((service) => service.id === selectedId);

  return (
    <div className="services-page">
      <Navbar />

      <main>
        {/* 1. Architectural Split Header + Interactive Capability Matrix */}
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
                  we build everything needed to take your business online.
                </p>
              </div>

              {/* Right: Interactive Capability Matrix */}
              <div
                className="services-matrix-card"
                aria-label="Service Quick Selector"
              >
                <div className="services-matrix-top">
                  <span className="services-matrix-label">
                    CORE DISCIPLINES
                  </span>
                  <button
                    type="button"
                    className={`services-matrix-all ${
                      selectedId === 'all' ? 'is-active' : ''
                    }`}
                    onClick={() => setSelectedId('all')}
                  >
                    View All ({SERVICES_DATA.length})
                  </button>
                </div>

                <div className="services-matrix-grid">
                  {SERVICES_DATA.map((service) => {
                    const IconComponent = service.icon;
                    const isSelected = selectedId === service.id;
                    return (
                      <button
                        key={service.id}
                        type="button"
                        className={`services-matrix-tile ${
                          isSelected ? 'is-selected' : ''
                        }`}
                        onClick={() =>
                          setSelectedId(isSelected ? 'all' : service.id)
                        }
                      >
                        <span className="services-matrix-icon">
                          <IconComponent />
                        </span>
                        <span className="services-matrix-name">
                          {service.visualLabel}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Segmented Tab Dock */}
            <div
              className="services-page-filter-dock"
              role="tablist"
              aria-label="Filter services"
            >
              <button
                type="button"
                role="tab"
                aria-selected={selectedId === 'all'}
                className={`services-page-filter-btn ${
                  selectedId === 'all' ? 'is-active' : ''
                }`}
                onClick={() => setSelectedId('all')}
              >
                All Services
              </button>
              {SERVICES_DATA.map((service) => (
                <button
                  key={service.id}
                  type="button"
                  role="tab"
                  aria-selected={selectedId === service.id}
                  className={`services-page-filter-btn ${
                    selectedId === service.id ? 'is-active' : ''
                  }`}
                  onClick={() => setSelectedId(service.id)}
                >
                  {service.title}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* 2. Detailed Service Cards */}
        <section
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
                return (
                  <article
                    key={service.id}
                    id={`service-${service.id}`}
                    className={`services-page-card${
                      isReversed ? ' is-reversed' : ''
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
                          {service.visualLabel}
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
                        <span className="services-page-card-label">
                          {service.visualLabel}
                        </span>
                      </div>

                      <h2 className="services-page-card-title">
                        {service.title}
                      </h2>
                      <p className="services-page-card-desc">
                        {service.description}
                      </p>

                      <div className="services-page-tags">
                        {service.tags.map((tag) => (
                          <span key={tag} className="services-page-tag">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="services-page-card-right">
                      <div>
                        <p className="services-page-features-title">
                          Key Deliverables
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

                      <Link to="/contact" className="services-page-card-cta">
                        Discuss {service.visualLabel} &rarr;
                      </Link>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* 3. Interactive Engagement Mode Switcher */}
        <section
          className="services-page-models"
          aria-label="Engagement Models"
        >
          <div className="services-page-container">
            <div className="services-page-models-header">
              <span className="services-page-eyebrow services-page-eyebrow--light">
                HOW WE ENGAGE
              </span>
              <h2 className="services-page-section-heading">
                Flexible Collaboration Tailored to Your Scope
              </h2>
              <p className="services-page-section-sub">
                Choose the collaboration model that fits your stage—from
                fixed-scope launches to ongoing engineering and growth.
              </p>
            </div>

            <div className="services-engage-shell">
              <div
                className="services-engage-tabs"
                role="tablist"
                aria-label="Engagement Models"
              >
                {ENGAGEMENT_MODELS.map((model) => {
                  const isActive = activeModelId === model.id;
                  return (
                    <button
                      key={model.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      className={`services-engage-tab${
                        isActive ? ' is-active' : ''
                      }`}
                      onClick={() => setActiveModelId(model.id)}
                    >
                      <span className="services-engage-num">{model.num}</span>
                      <span className="services-engage-tab-text">
                        <span className="services-engage-tab-tag">
                          {model.tag}
                        </span>
                        <span className="services-engage-tab-title">
                          {model.title}
                        </span>
                      </span>
                      <span
                        className="services-engage-tab-arrow"
                        aria-hidden="true"
                      >
                        &rarr;
                      </span>
                    </button>
                  );
                })}
              </div>

              {(() => {
                const currentModel =
                  ENGAGEMENT_MODELS.find((m) => m.id === activeModelId) ||
                  ENGAGEMENT_MODELS[0];
                return (
                  <article
                    key={currentModel.id}
                    className="services-engage-spotlight"
                    role="tabpanel"
                  >
                    <div className="services-engage-spot-top">
                      <span className="services-engage-spot-pill">
                        {currentModel.tag}
                      </span>
                      <span className="services-engage-spot-num">
                        {currentModel.num} / 03
                      </span>
                    </div>

                    <h3 className="services-engage-spot-title">
                      {currentModel.title}
                    </h3>
                    <p className="services-engage-spot-desc">
                      {currentModel.description}
                    </p>

                    <ul className="services-engage-spot-list">
                      {currentModel.highlights.map((item) => (
                        <li key={item} className="services-engage-spot-item">
                          <CheckIcon className="services-engage-spot-check" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    <Link to="/contact" className="services-engage-spot-cta">
                      Choose {currentModel.tag} &rarr;
                    </Link>
                  </article>
                );
              })()}
            </div>
          </div>
        </section>

        {/* 4. Bottom CTA */}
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

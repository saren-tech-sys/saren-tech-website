import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar/Navbar';
import HalftoneWordmarkFooter from '../components/Footer/HalftoneWordmarkFooter';
import { CheckIcon } from '../components/common/Icons';
import { SERVICES_DATA } from '../data/servicesData';
import './ServicesPage.css';

const ENGAGEMENT_MODELS = [
  {
    tag: 'FIXED SCOPE',
    title: 'Project-Based Delivery',
    description:
      'Ideal for launching a company website, MVP mobile app, or targeted campaign with clearly defined milestones and timelines.',
  },
  {
    tag: 'DEDICATED TEAM',
    title: 'Ongoing Product Engineering',
    description:
      'Continuous full-stack development, UI refinements, and feature rollouts built around your evolving product roadmap.',
  },
  {
    tag: 'GROWTH & MEDIA',
    title: 'Content & Marketing Retainer',
    description:
      'Consistent brand video production, SEO optimization, and conversion-focused campaigns to sustain customer growth.',
  },
];

export default function ServicesPage() {
  const [selectedId, setSelectedId] = useState('all');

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
        {/* 1. Clean Light Editorial Header */}
        <section className="services-page-hero" aria-label="Our Services">
          <div className="services-page-container">
            <div className="services-page-header-split">
              <div>
                <span className="services-page-eyebrow services-page-eyebrow--light">
                  CAPABILITIES
                </span>
                <h1 className="services-page-title">
                  Digital Solutions{' '}
                  <span className="services-page-accent">
                    Built to Perform.
                  </span>
                </h1>
              </div>

              <p className="services-page-lead">
                From high-speed websites and mobile applications to custom
                backend software, video storytelling, and digital marketing — we
                build everything needed to take your business online.
              </p>
            </div>

            <div
              className="services-page-filter-row"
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
              {visibleServices.map((service) => {
                const IconComponent = service.icon;
                return (
                  <article
                    key={service.id}
                    id={`service-${service.id}`}
                    className="services-page-card"
                  >
                    <div>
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

        {/* 3. Engagement Models */}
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
                Whether you need a single launch or a long-term engineering and
                growth partner, we structure delivery around your goals.
              </p>
            </div>

            <div className="services-page-models-grid">
              {ENGAGEMENT_MODELS.map((model) => (
                <article key={model.tag} className="services-page-model-card">
                  <span className="services-page-model-tag">{model.tag}</span>
                  <h3 className="services-page-model-title">{model.title}</h3>
                  <p className="services-page-model-desc">{model.description}</p>
                </article>
              ))}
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

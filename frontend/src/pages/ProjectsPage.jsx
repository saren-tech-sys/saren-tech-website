import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar/Navbar';
import HalftoneWordmarkFooter from '../components/Footer/HalftoneWordmarkFooter';
import { PROJECTS_DATA } from '../data/projectsData';
import './ProjectsPage.css';

export default function ProjectsPage() {
  const [activeCategory, setActiveCategory] = useState('All');

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const categories = useMemo(
    () => ['All', ...new Set(PROJECTS_DATA.map((p) => p.category))],
    []
  );

  const visibleProjects =
    activeCategory === 'All'
      ? PROJECTS_DATA
      : PROJECTS_DATA.filter((p) => p.category === activeCategory);

  return (
    <div className="projects-page">
      <Navbar />

      <main>
        {/* 1. Light Editorial Header */}
        <section className="projects-page-hero" aria-label="Our Projects">
          <div className="projects-page-container">
            <div className="projects-page-header-split">
              <div>
                <span className="projects-page-eyebrow">SELECTED WORKS</span>
                <h1 className="projects-page-title">
                  Projects Engineered for{' '}
                  <span className="projects-page-accent">Impact.</span>
                </h1>
              </div>

              <p className="projects-page-lead">
                Explore how SAREN TECH combines clean engineering, responsive UI
                design, and scalable architecture to deliver reliable digital
                products.
              </p>
            </div>

            <div
              className="projects-page-filters"
              role="tablist"
              aria-label="Filter projects by category"
            >
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={activeCategory === cat}
                  className={`projects-page-filter-btn ${
                    activeCategory === cat ? 'is-active' : ''
                  }`}
                  onClick={() => setActiveCategory(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* 2. Projects Grid */}
        <section
          className="projects-page-showcase"
          aria-label="Projects Showcase"
        >
          <div className="projects-page-container">
            <div className="projects-page-grid">
              {visibleProjects.map((project) => (
                <article key={project.id} className="projects-page-card">
                  <div className="projects-page-frame">
                    <div className="projects-page-frame-bar" aria-hidden="true">
                      <span className="projects-frame-dot" />
                      <span className="projects-frame-dot" />
                      <span className="projects-frame-dot" />
                    </div>
                    <div className="projects-page-media">
                      <img
                        src={project.screenshot}
                        alt={project.title}
                        className="projects-page-img"
                        loading="lazy"
                      />
                    </div>
                  </div>

                  <div className="projects-page-card-body">
                    <span className="projects-page-cat">
                      {project.category}
                    </span>
                    <h2 className="projects-page-card-title">
                      {project.title}
                    </h2>
                    <p className="projects-page-card-desc">
                      {project.description}
                    </p>

                    <div className="projects-page-tech">
                      {project.techStack.map((tech) => (
                        <span key={tech} className="projects-page-tech-tag">
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="projects-page-card-footer">
                      <Link to="/contact" className="projects-page-link">
                        Request Similar Build &rarr;
                      </Link>
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="projects-page-live"
                        >
                          View Live &#8599;
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 3. Bottom CTA */}
        <section className="projects-page-cta" aria-label="Start a Project">
          <div className="projects-page-container projects-page-cta-inner">
            <h2 className="projects-page-cta-heading">
              Have a Project in Mind?
            </h2>
            <p className="projects-page-cta-sub">
              Let&apos;s turn your idea into a fast, scalable website, mobile
              app, or custom software platform.
            </p>
            <div className="projects-page-cta-actions">
              <Link to="/contact" className="projects-btn-primary">
                Let&apos;s Talk &rarr;
              </Link>
              <Link to="/services" className="projects-btn-ghost">
                Explore Services
              </Link>
            </div>
          </div>
        </section>
      </main>

      <HalftoneWordmarkFooter />
    </div>
  );
}

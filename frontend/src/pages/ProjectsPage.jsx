import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar/Navbar';
import HalftoneWordmarkFooter from '../components/Footer/HalftoneWordmarkFooter';
import ProjectItem from '../components/Portfolio/ProjectItem';
import TimelineCar from '../components/Portfolio/TimelineCar';
import { cachedApiGet, getCachedEndpointData } from '../utils/siteContent';
import { PROJECTS_DATA } from '../data/projectsData';
import '../components/Portfolio/Portfolio.css';
import './ProjectsPage.css';

function mapProjects(list) {
  return list.map((item) => ({
    id: `api-project-${item.id}`,
    title: item.title,
    category: item.category,
    screenshot:
      item.thumbnail ||
      item.thumbnail_url ||
      PROJECTS_DATA[0].screenshot,
    description: item.summary,
    techStack: item.tech_stack
      ? item.tech_stack
          .split(',')
          .map((t) => t.trim())
          .filter(Boolean)
      : ['Web App'],
    liveUrl: item.live_url || null,
  }));
}

export default function ProjectsPage() {
  const [projects, setProjects] = useState(() => {
    const cached = getCachedEndpointData('/projects/');
    const list = Array.isArray(cached) ? cached : cached?.results || [];
    return list.length > 0 ? mapProjects(list) : PROJECTS_DATA;
  });
  const [activeCategory, setActiveCategory] = useState('All');
  const [showAll, setShowAll] = useState(false);
  const [visibleIds, setVisibleIds] = useState(() => new Set());
  const [activeId, setActiveId] = useState(null);
  const [carGlowBurst, setCarGlowBurst] = useState(false);
  const itemRefs = useRef({});
  const timelineRef = useRef(null);
  const lineRef = useRef(null);
  const carRef = useRef(null);

  useEffect(() => {
    if (!activeId) return undefined;
    setCarGlowBurst(true);
    const timer = window.setTimeout(() => setCarGlowBurst(false), 850);
    return () => window.clearTimeout(timer);
  }, [activeId]);

  useEffect(() => {
    window.scrollTo(0, 0);
    let active = true;
    cachedApiGet('/projects/')
      .then((data) => {
        const list = Array.isArray(data) ? data : data?.results || [];
        if (active && list.length > 0) {
          setProjects(mapProjects(list));
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  const categories = useMemo(
    () => ['All', ...new Set(projects.map((p) => p.category))],
    [projects]
  );

  const filteredProjects = useMemo(
    () =>
      activeCategory === 'All'
        ? projects
        : projects.filter((p) => p.category === activeCategory),
    [activeCategory, projects]
  );

  const visibleProjects = useMemo(
    () => (showAll ? filteredProjects : filteredProjects.slice(0, 2)),
    [filteredProjects, showAll]
  );

  useEffect(() => {
    setActiveId(null);

    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.getAttribute('data-project-id');
          if (!id) return;
          setVisibleIds((prev) => {
            if (prev.has(id)) return prev;
            const next = new Set(prev);
            next.add(id);
            return next;
          });
        });
      },
      {
        rootMargin: '0px 0px -10% 0px',
        threshold: 0.1,
      }
    );

    visibleProjects.forEach((project) => {
      const el = itemRefs.current[project.id];
      if (!el) return;
      revealObserver.observe(el);
    });

    let rafId = null;
    let currentY = 0;
    let targetY = 0;

    const syncActiveProjectToCar = (carY) => {
      const lineEl = lineRef.current;
      const carEl = carRef.current;
      if (!lineEl || !carEl) return;

      const lineRect = lineEl.getBoundingClientRect();
      const carCenterY = lineRect.top + carY + carEl.offsetHeight * 0.5;

      let matchedId = null;
      visibleProjects.forEach((project) => {
        const el = itemRefs.current[project.id];
        if (!el) return;
        const r = el.getBoundingClientRect();
        if (carCenterY >= r.top - 24 && carCenterY <= r.bottom + 24) {
          matchedId = project.id;
        }
      });

      setActiveId((prev) => (prev === matchedId ? prev : matchedId));
    };

    const computeTarget = () => {
      const timelineEl = timelineRef.current;
      const lineEl = lineRef.current;
      const carEl = carRef.current;
      if (!timelineEl || !lineEl || !carEl) return;

      const timelineRect = timelineEl.getBoundingClientRect();
      const startOffset = 6;
      const endOffset = Math.max(
        startOffset,
        lineEl.offsetHeight - carEl.offsetHeight
      );

      const triggerY = window.innerHeight * 0.55;
      const raw = (triggerY - timelineRect.top) / Math.max(1, timelineRect.height);
      const progress = Math.min(1, Math.max(0, raw));
      targetY = startOffset + progress * (endOffset - startOffset);
    };

    const tick = () => {
      const carEl = carRef.current;
      if (!carEl) {
        rafId = null;
        return;
      }

      computeTarget();
      const diff = targetY - currentY;
      if (Math.abs(diff) < 0.25) {
        currentY = targetY;
        carEl.style.transform = `translate(-50%, ${currentY.toFixed(2)}px)`;
        syncActiveProjectToCar(currentY);
        rafId = null;
        return;
      }

      currentY += diff * 0.18;
      carEl.style.transform = `translate(-50%, ${currentY.toFixed(2)}px)`;
      syncActiveProjectToCar(currentY);
      rafId = requestAnimationFrame(tick);
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = requestAnimationFrame(tick);
      }
    };

    computeTarget();
    currentY = targetY;
    if (carRef.current) {
      carRef.current.style.transform = `translate(-50%, ${currentY.toFixed(2)}px)`;
    }
    syncActiveProjectToCar(currentY);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      revealObserver.disconnect();
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [visibleProjects]);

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
                  onClick={() => {
                    setActiveCategory(cat);
                    setShowAll(false);
                  }}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* 2. Homepage-Style Alternating Vertical Timeline with Laptop Mockups */}
        <section
          className="projects-page-timeline-band"
          aria-label="Projects Timeline"
        >
          <div className="projects-page-container">
            <div
              ref={timelineRef}
              className="saren-timeline projects-page-timeline"
            >
              <div ref={lineRef} className="saren-timeline-line" aria-hidden="true">
                <TimelineCar carRef={carRef} isGlowing={carGlowBurst} />
              </div>

              <div className="saren-timeline-items">
                {visibleProjects.map((project, index) => (
                  <ProjectItem
                    key={project.id}
                    project={project}
                    index={index}
                    isVisible={visibleIds.has(project.id)}
                    isActive={activeId === project.id}
                    itemRef={(el) => {
                      itemRefs.current[project.id] = el;
                    }}
                  />
                ))}
              </div>
            </div>

            {!showAll && filteredProjects.length > 2 && (
              <div className="projects-see-more-wrap">
                <button
                  type="button"
                  className="projects-see-more-btn"
                  onClick={() => setShowAll(true)}
                >
                  See More Projects ({filteredProjects.length - 2}) &darr;
                </button>
              </div>
            )}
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

            {!showAll && filteredProjects.length > 2 && (
              <div className="projects-see-more-wrap">
                <button
                  type="button"
                  className="projects-see-more-btn"
                  onClick={() => setShowAll(true)}
                >
                  See More Projects ({filteredProjects.length - 2}) &darr;
                </button>
              </div>
            )}
          </div>
        </section>
      </main>

      <HalftoneWordmarkFooter />
    </div>
  );
}

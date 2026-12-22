import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { cachedApiGet, getCachedEndpointData } from '../../utils/siteContent';
import { PROJECTS_DATA } from '../../data/projectsData';
import ProjectItem from './ProjectItem';
import './Portfolio.css';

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

export default function Portfolio() {
  const [projects, setProjects] = useState(() => {
    const cached = getCachedEndpointData('/projects/');
    const list = Array.isArray(cached) ? cached : cached?.results || [];
    return list.length > 0 ? mapProjects(list) : PROJECTS_DATA;
  });
  const [visibleIds, setVisibleIds] = useState(() => new Set());
  const [activeId, setActiveId] = useState(null);
  const [carGlowBurst, setCarGlowBurst] = useState(false);
  useEffect(() => {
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

  useEffect(() => {
    if (!activeId) return undefined;
    setCarGlowBurst(true);
    const timer = window.setTimeout(() => setCarGlowBurst(false), 850);
    return () => window.clearTimeout(timer);
  }, [activeId]);
  const itemRefs = useRef({});
  const ratiosRef = useRef(new Map());
  const timelineRef = useRef(null);
  const lineRef = useRef(null);
  const carRef = useRef(null);

  useEffect(() => {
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
        rootMargin: '0px 0px -12% 0px',
        threshold: 0.15,
      }
    );

    projects.forEach((project) => {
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
      projects.forEach((project) => {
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
      const lineRect = lineEl.getBoundingClientRect();
      const isDesktop = window.innerWidth >= 768;
      const headingEl = timelineEl
        .closest('.saren-portfolio-container')
        ?.querySelector('.saren-portfolio-heading');
      const headingRect = headingEl?.getBoundingClientRect();

      const startOffset =
        isDesktop && headingRect
          ? Math.max(6, headingRect.bottom - lineRect.top + 6)
          : 6;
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
  }, [projects]);

  return (
    <section
      className="saren-portfolio-section"
      id="projects"
      aria-label="Client Projects"
    >
      <div className="saren-portfolio-container">
        <div className="saren-portfolio-header">
          <h2 className="saren-portfolio-heading">Client Projects</h2>
        </div>

        <div ref={timelineRef} className="saren-timeline">
          <div ref={lineRef} className="saren-timeline-line" aria-hidden="true">
            <div
              ref={carRef}
              className={`saren-timeline-car${carGlowBurst ? ' is-glowing' : ''}`}
            >
              <svg viewBox="0 0 32 46" fill="none">
                {/* Headlight Beams */}
                <path
                  className="car-beam"
                  d="M8 38 L4 46 L13 46 L11 38 Z"
                  fill="rgba(0, 229, 255, 0.28)"
                />
                <path
                  className="car-beam"
                  d="M21 38 L19 46 L28 46 L24 38 Z"
                  fill="rgba(0, 229, 255, 0.28)"
                />
                {/* 4 Stealth Robotic Wheels */}
                <rect x="1.5" y="8" width="4.5" height="9" rx="1.5" fill="#050608" stroke="#475569" strokeWidth="1" />
                <rect x="26" y="8" width="4.5" height="9" rx="1.5" fill="#050608" stroke="#475569" strokeWidth="1" />
                <rect x="1.5" y="24" width="4.5" height="9" rx="1.5" fill="#050608" stroke="#475569" strokeWidth="1" />
                <rect x="26" y="24" width="4.5" height="9" rx="1.5" fill="#050608" stroke="#475569" strokeWidth="1" />
                {/* Matte Obsidian Chassis */}
                <rect
                  x="6"
                  y="4"
                  width="20"
                  height="34"
                  rx="6"
                  fill="#090a0d"
                  stroke="#334155"
                  strokeWidth="1.5"
                />
                {/* Armored Hood Accent */}
                <path
                  d="M10 8 H22 L20 15 H12 Z"
                  fill="#161922"
                />
                {/* Cyan Sensor Canopy */}
                <rect
                  x="9"
                  y="17"
                  width="14"
                  height="10"
                  rx="3"
                  fill="#0b1220"
                  stroke="#00e5ff"
                  strokeWidth="1.3"
                />
                {/* Blinking Orange Indicator Core */}
                <circle className="car-indicator" cx="16" cy="11.5" r="2.6" fill="#ff5a00" />
                {/* Twin Blinking Headlights */}
                <rect className="car-headlight" x="8" y="35.5" width="4.5" height="2.2" rx="1" fill="#00e5ff" />
                <rect className="car-headlight" x="19.5" y="35.5" width="4.5" height="2.2" rx="1" fill="#00e5ff" />
              </svg>
            </div>
          </div>

          <div className="saren-timeline-items">
            {projects.map((project, index) => (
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

        <div className="saren-portfolio-cta">
          <Link to="/projects" className="saren-portfolio-view-more">
            Explore All Client Work
            <span className="saren-portfolio-arrow" aria-hidden="true">
              &rarr;
            </span>
          </Link>
        </div>
      </div>

      <div className="saren-portfolio-bottom-seam" aria-hidden="true">
        <svg
          className="saren-portfolio-seam-svg"
          viewBox="0 0 1440 76"
          preserveAspectRatio="none"
        >
          <polygon points="0,24 720,74 1440,8 1440,76 0,76" fill="#eef2f7" />
          <polyline
            points="0,24 720,74 1440,8"
            fill="none"
            stroke="rgba(255, 255, 255, 0.85)"
            strokeWidth="2"
          />
          <polyline
            points="540,61 720,74 900,57"
            fill="none"
            stroke="#ff5a00"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    </section>
  );
}

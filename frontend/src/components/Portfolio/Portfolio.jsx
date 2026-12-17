import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { PROJECTS_DATA } from '../../data/projectsData';
import ProjectItem from './ProjectItem';
import './Portfolio.css';

export default function Portfolio() {
  const [visibleIds, setVisibleIds] = useState(() => new Set());
  const [activeId, setActiveId] = useState(PROJECTS_DATA[0]?.id || null);
  const itemRefs = useRef({});
  const ratiosRef = useRef(new Map());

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

    const activeObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const id = entry.target.getAttribute('data-project-id');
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
        rootMargin: '-28% 0px -38% 0px',
        threshold: [0, 0.25, 0.5, 0.75, 1],
      }
    );

    PROJECTS_DATA.forEach((project) => {
      const el = itemRefs.current[project.id];
      if (!el) return;
      revealObserver.observe(el);
      activeObserver.observe(el);
    });

    return () => {
      revealObserver.disconnect();
      activeObserver.disconnect();
    };
  }, []);

  return (
    <section
      className="saren-portfolio-section"
      id="projects"
      aria-label="Latest Works"
    >
      <div className="saren-portfolio-glow" aria-hidden="true" />

      <div className="saren-portfolio-container">
        <div className="saren-portfolio-header">
          <p className="saren-portfolio-eyebrow">OUR WORK</p>
          <h2 className="saren-portfolio-heading">
            Latest Works<span className="saren-portfolio-dot">.</span>
          </h2>
          <p className="saren-portfolio-subtitle">
            Turning ideas into digital experiences that make an impact.
          </p>
        </div>

        <div className="saren-timeline">
          <div className="saren-timeline-line" aria-hidden="true" />

          <div className="saren-timeline-items">
            {PROJECTS_DATA.map((project, index) => (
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
            View More
            <span className="saren-portfolio-arrow" aria-hidden="true">
              &rarr;
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}

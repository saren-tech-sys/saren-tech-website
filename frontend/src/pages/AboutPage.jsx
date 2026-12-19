import { useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Navbar from '../components/Navbar/Navbar';
import './AboutPage.css';

const PILLARS = [
  {
    number: '01',
    title: 'BUILD',
    description:
      'Clean, maintainable engineering across websites, mobile apps, and custom backend systems built to scale reliably.',
  },
  {
    number: '02',
    title: 'CREATE',
    description:
      'Purposeful user interfaces, brand systems, and engaging visual content crafted for clarity and modern digital presence.',
  },
  {
    number: '03',
    title: 'GROW',
    description:
      'Performance-focused funnels, SEO architecture, and measurable digital marketing designed to connect you with customers.',
  },
];

const WORKFLOW_STEPS = [
  {
    number: '01',
    title: 'Discovery',
    description:
      'We align on your business goals, target users, and technical scope before writing a single line of code.',
  },
  {
    number: '02',
    title: 'Architecture & UI',
    description:
      'Clear interface design and modular system planning so every screen and API fits together cleanly.',
  },
  {
    number: '03',
    title: 'Engineering',
    description:
      'Focused full-stack development using modern frontend frameworks, REST APIs, and structured databases.',
  },
  {
    number: '04',
    title: 'Launch & Growth',
    description:
      'Production deployment, performance tuning, and ongoing digital marketing support to help your brand expand.',
  },
];

export default function AboutPage() {
  const pageRef = useRef(null);
  const { hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const target = document.querySelector(hash);
      if (target) {
        if (window.__lenis) {
          window.__lenis.scrollTo(target, { duration: 0.9 });
        } else {
          target.scrollIntoView({ behavior: 'smooth' });
        }
      }
    } else if (window.__lenis) {
      window.__lenis.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo(0, 0);
    }
  }, [hash]);

  useEffect(() => {

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    const elements = pageRef.current?.querySelectorAll('[data-reveal]') || [];
    if (prefersReducedMotion) {
      elements.forEach((el) => el.classList.add('is-revealed'));
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-revealed');
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.14, rootMargin: '0px 0px -8% 0px' }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={pageRef} className="saren-about-page">
      <Navbar />

      <main className="saren-about-main">
        {/* Intro Hero */}
        <section className="about-hero" aria-label="About SAREN TECH">
          <div className="about-container">
            <p className="about-eyebrow">ABOUT US</p>
            <h1 className="about-hero-title">
              We Help Modern Businesses{' '}
              <span className="about-accent">Build, Create &amp; Grow</span>.
            </h1>
            <p className="about-hero-lead">
              SAREN TECH is a software development and digital solutions company
              partnering with startups and growing businesses to engineer
              websites, mobile apps, custom software, and digital growth systems.
            </p>

            <div className="about-hero-actions">
              <Link to="/contact" className="about-btn about-btn-primary">
                Let&apos;s Talk
              </Link>
              <Link to="/services" className="about-btn about-btn-secondary">
                Explore Services
              </Link>
            </div>
          </div>
        </section>

        {/* Core Pillars */}
        <section
          id="pillars"
          className="about-pillars-section"
          aria-label="Core Pillars"
        >
          <div className="about-container">
            <div className="about-section-header" data-reveal="">
              <p className="about-eyebrow">OUR FOUNDATION</p>
              <h2 className="about-section-heading">
                BUILD. CREATE. GROW<span className="about-accent">.</span>
              </h2>
            </div>

            <div className="about-pillars-grid">
              {PILLARS.map((pillar, index) => (
                <article
                  key={pillar.title}
                  data-reveal=""
                  style={{ '--reveal-delay': `${index * 80}ms` }}
                  className="about-pillar-card"
                >
                  <div className="about-card-meta">
                    <span className="about-card-number">{pillar.number}</span>
                    <span className="about-card-divider" aria-hidden="true" />
                  </div>
                  <h3 className="about-pillar-title">{pillar.title}</h3>
                  <p className="about-pillar-desc">{pillar.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Approach / How We Work */}
        <section
          id="approach"
          className="about-approach-section"
          aria-label="Our Approach"
        >
          <div className="about-approach-glow" aria-hidden="true" />
          <div className="about-container about-approach-inner">
            <div className="about-approach-intro" data-reveal="">
              <p className="about-eyebrow">HOW WE WORK</p>
              <h2 className="about-section-heading about-heading-light">
                Focused Execution, End to End
                <span className="about-accent">.</span>
              </h2>
              <p className="about-approach-lead">
                No bloated templates or unnecessary layers—just clean code,
                thoughtful interfaces, and dependable delivery tailored to your
                business workflow.
              </p>
            </div>

            <div className="about-steps-grid">
              {WORKFLOW_STEPS.map((step, index) => (
                <article
                  key={step.number}
                  data-reveal=""
                  style={{ '--reveal-delay': `${index * 75}ms` }}
                  className="about-step-card"
                >
                  <span className="about-step-number">{step.number}</span>
                  <h3 className="about-step-title">{step.title}</h3>
                  <p className="about-step-desc">{step.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Closing CTA */}
        <section className="about-cta-section" aria-label="Start a Project">
          <div className="about-container">
            <div className="about-cta-box" data-reveal="">
              <div>
                <p className="about-eyebrow">NEXT STEP</p>
                <h2 className="about-cta-title">
                  Ready to take your business online?
                </h2>
              </div>

              <div className="about-cta-actions">
                <Link to="/contact" className="about-btn about-btn-primary">
                  Start a Project <span aria-hidden="true">&rarr;</span>
                </Link>
                <Link to="/projects" className="about-btn about-btn-secondary">
                  View Our Work
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

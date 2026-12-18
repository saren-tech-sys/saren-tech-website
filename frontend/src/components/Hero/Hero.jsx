import { Link } from 'react-router-dom';
import Laptop3D from './Laptop3D';
import './Hero.css';

export default function Hero() {
  const handleExploreClick = (e) => {
    const target = document.getElementById('projects');
    if (!target) return;
    e.preventDefault();
    if (window.__lenis) {
      window.__lenis.scrollTo(target, { duration: 1.1 });
    } else {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleServicesClick = (e) => {
    const target = document.getElementById('services');
    if (!target) return;
    e.preventDefault();
    if (window.__lenis) {
      window.__lenis.scrollTo(target, { duration: 1.0 });
    } else {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="saren-hero" aria-label="SAREN TECH Hero">
      <div className="saren-hero-container">
        {/* LEFT COLUMN (45%): Agency Message */}
        <div className="saren-hero-content">
          <p className="saren-hero-eyebrow">YOUR VISION. OUR MISSION.</p>

          <h1 className="saren-hero-heading">
            <span>LET&apos;S TAKE YOUR</span>
            <span>
              BUSINESS <span className="saren-hero-accent">ONLINE.</span>
            </span>
          </h1>

          <p className="saren-hero-description">
            We build your digital presence with websites, apps and marketing
            that connect you with customers.
          </p>

          <div className="saren-hero-actions">
            <Link to="/contact" className="saren-hero-btn saren-hero-btn-primary">
              Let&apos;s Talk
            </Link>
            <a
              href="#projects"
              onClick={handleExploreClick}
              className="saren-hero-btn saren-hero-btn-secondary"
            >
              Explore Our Work
            </a>
          </div>
        </div>

        {/* RIGHT COLUMN (55%): Realistic 3D Opening Laptop */}
        <div className="saren-hero-visual">
          <Laptop3D />
        </div>
      </div>

      {/* Architectural Stepped Seam & Scroll Bridge into What We Do */}
      <div className="saren-hero-divider">
        <svg
          className="saren-hero-seam"
          viewBox="0 0 1440 84"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <polygon points="0,84 0,28 520,28 580,70 860,70 920,28 1440,28 1440,84" fill="#1c1f26" />
          <polyline
            points="0,28 520,28 580,70 860,70 920,28 1440,28"
            fill="none"
            stroke="rgba(255, 90, 0, 0.4)"
            strokeWidth="2"
          />
        </svg>

        <a
          href="#services"
          onClick={handleServicesClick}
          className="saren-hero-scroll-pill"
        >
          <span className="saren-scroll-dot" aria-hidden="true" />
          <span>Explore Services</span>
          <span className="saren-scroll-arrow" aria-hidden="true">
            &darr;
          </span>
        </a>
      </div>

      {/* Architectural Stepped Seam & Scroll Bridge into What We Do */}
      <div className="saren-hero-divider">
        <svg
          className="saren-hero-seam"
          viewBox="0 0 1440 84"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <polygon points="0,84 0,28 520,28 580,70 860,70 920,28 1440,28 1440,84" fill="#1c1f26" />
          <polyline
            points="0,28 520,28 580,70 860,70 920,28 1440,28"
            fill="none"
            stroke="rgba(255, 90, 0, 0.4)"
            strokeWidth="2"
          />
        </svg>

        <a
          href="#services"
          onClick={handleServicesClick}
          className="saren-hero-scroll-pill"
        >
          <span className="saren-scroll-dot" aria-hidden="true" />
          <span>Explore Services</span>
          <span className="saren-scroll-arrow" aria-hidden="true">
            &darr;
          </span>
        </a>
      </div>
    </section>
  );
}

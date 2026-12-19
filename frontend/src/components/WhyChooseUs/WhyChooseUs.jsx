import { Link } from 'react-router-dom';
import './WhyChooseUs.css';

export default function WhyChooseUs() {
  return (
    <section
      className="saren-why-section"
      id="why-choose-us"
      aria-label="Why Choose Us"
    >
      <div className="saren-why-container">
        <header className="saren-why-header">
          <span className="saren-why-eyebrow">WHY CHOOSE US</span>
          <h2 className="saren-why-heading">
            Built for Clarity, Speed, and Long-Term Value
            <span className="saren-why-dot">.</span>
          </h2>
          <p className="saren-why-subtitle">
            We combine thoughtful interface design with solid full-stack
            engineering so your website, app, or custom software performs
            reliably from day one.
          </p>
        </header>

        <div className="saren-why-grid">
          {/* Card 1: Engineering */}
          <article className="saren-why-card">
            <div className="saren-why-visual saren-why-visual--code" aria-hidden="true">
              <div className="saren-why-code-bar">
                <span className="saren-why-dot-red" />
                <span className="saren-why-dot-amber" />
                <span className="saren-why-dot-green" />
                <span className="saren-why-code-file">architecture.jsx</span>
              </div>
              <div className="saren-why-code-lines">
                <div className="saren-why-code-row">
                  <span className="tok-kw">export const</span>
                  <span className="tok-fn">AppStack</span>
                  <span className="tok-op">= () =&gt; {'{'}</span>
                </div>
                <div className="saren-why-code-row indent">
                  <span className="tok-kw">return</span>
                  <span className="tok-str">&quot;Modular &amp; Scalable&quot;</span>
                  <span className="tok-op">;</span>
                </div>
                <div className="saren-why-code-row">
                  <span className="tok-op">{'}'};</span>
                </div>
              </div>
            </div>

            <div className="saren-why-card-body">
              <span className="saren-why-card-tag">ARCHITECTURE</span>
              <h3 className="saren-why-card-title">
                Clean, Maintainable Engineering
              </h3>
              <p className="saren-why-card-desc">
                Modular React, Node.js, and cloud-ready codebases structured for
                long-term reliability, security, and fast iteration.
              </p>
            </div>
          </article>

          {/* Card 2: UI/UX Craft */}
          <article className="saren-why-card">
            <div className="saren-why-visual saren-why-visual--ui" aria-hidden="true">
              <div className="saren-why-ui-desktop">
                <div className="saren-why-ui-nav">
                  <span className="saren-why-ui-logo" />
                  <span className="saren-why-ui-pills" />
                </div>
                <div className="saren-why-ui-hero">
                  <span className="saren-why-ui-accent" />
                  <span className="saren-why-ui-line" />
                  <span className="saren-why-ui-line short" />
                </div>
              </div>
              <div className="saren-why-ui-mobile">
                <span className="saren-why-ui-accent" />
                <span className="saren-why-ui-line" />
                <span className="saren-why-ui-line short" />
              </div>
            </div>

            <div className="saren-why-card-body">
              <span className="saren-why-card-tag">UI / UX CRAFT</span>
              <h3 className="saren-why-card-title">
                Design-Led User Experiences
              </h3>
              <p className="saren-why-card-desc">
                Responsive interfaces with purposeful typography, smooth motion,
                and accessible layouts across desktop, tablet, and mobile.
              </p>
            </div>
          </article>

          {/* Card 3: Transparent Delivery */}
          <article className="saren-why-card">
            <div className="saren-why-visual saren-why-visual--delivery" aria-hidden="true">
              <div className="saren-why-steps">
                <div className="saren-why-step is-done">
                  <span className="saren-why-step-dot">&#10003;</span>
                  <span className="saren-why-step-label">Scope</span>
                </div>
                <span className="saren-why-step-track is-filled" />
                <div className="saren-why-step is-done">
                  <span className="saren-why-step-dot">&#10003;</span>
                  <span className="saren-why-step-label">Build</span>
                </div>
                <span className="saren-why-step-track is-filled" />
                <div className="saren-why-step is-current">
                  <span className="saren-why-step-dot" />
                  <span className="saren-why-step-label">Launch</span>
                </div>
              </div>
            </div>

            <div className="saren-why-card-body">
              <span className="saren-why-card-tag">DELIVERY</span>
              <h3 className="saren-why-card-title">
                Transparent Milestones &amp; Speed
              </h3>
              <p className="saren-why-card-desc">
                Direct collaboration with the team building your product, clear
                sprint checkpoints, and predictable launch timelines.
              </p>
            </div>
          </article>

          {/* Card 4: Scalability */}
          <article className="saren-why-card">
            <div className="saren-why-visual saren-why-visual--growth" aria-hidden="true">
              <svg
                className="saren-why-growth-svg"
                viewBox="0 0 280 96"
                fill="none"
              >
                <defs>
                  <linearGradient
                    id="whyGrowthFill"
                    x1="0"
                    y1="0"
                    x2="0"
                    y2="1"
                  >
                    <stop offset="0%" stopColor="#ff5a00" stopOpacity="0.28" />
                    <stop offset="100%" stopColor="#ff5a00" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <line
                  x1="0"
                  y1="24"
                  x2="280"
                  y2="24"
                  stroke="rgba(15,23,42,0.06)"
                  strokeDasharray="4 4"
                />
                <line
                  x1="0"
                  y1="56"
                  x2="280"
                  y2="56"
                  stroke="rgba(15,23,42,0.06)"
                  strokeDasharray="4 4"
                />
                <path
                  d="M12,82 C58,76 86,58 128,52 C172,46 208,24 264,14 L264,92 L12,92 Z"
                  fill="url(#whyGrowthFill)"
                />
                <path
                  d="M12,82 C58,76 86,58 128,52 C172,46 208,24 264,14"
                  stroke="#ff5a00"
                  strokeWidth="2.8"
                  strokeLinecap="round"
                />
                <circle cx="264" cy="14" r="5" fill="#ff5a00" />
                <circle
                  cx="264"
                  cy="14"
                  r="10"
                  fill="#ff5a00"
                  fillOpacity="0.18"
                />
              </svg>
            </div>

            <div className="saren-why-card-body">
              <span className="saren-why-card-tag">SCALABILITY</span>
              <h3 className="saren-why-card-title">
                Built to Grow With Your Business
              </h3>
              <p className="saren-why-card-desc">
                Performance-tuned builds, SEO-ready structure, and ongoing
                technical support so your digital presence evolves smoothly.
              </p>
            </div>
          </article>
        </div>

        <div className="saren-why-actions">
          <Link to="/contact" className="saren-why-cta">
            Start a Project
            <span className="saren-why-cta-arrow" aria-hidden="true">
              &rarr;
            </span>
          </Link>
          <a href="#team" className="saren-why-secondary-link">
            Meet the Team
          </a>
        </div>
      </div>

      <div className="saren-why-bottom-seam" aria-hidden="true">
        <span className="saren-why-seam-line" />
        <span className="saren-why-seam-pill" />
        <span className="saren-why-seam-line" />
      </div>
    </section>
  );
}

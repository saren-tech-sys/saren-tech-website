import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar/Navbar';
import HalftoneWordmarkFooter from '../components/Footer/HalftoneWordmarkFooter';
import { TEAM_DATA } from '../components/Team/teamData';
import './AboutPage.css';

const MANIFESTO_TABS = [
  {
    id: 'vision',
    label: '01 / Vision',
    heading: 'Technology should feel effortless for the people using it.',
    body: 'Too many digital products are slowed down by bloated templates, fragmented tools, or disconnected agencies. At SAREN TECH, we unite engineering, interface design, and growth strategy under one roof so every website, app, and software platform works as one cohesive system.',
  },
  {
    id: 'craft',
    label: '02 / Craft',
    heading: 'Clean code and sharp aesthetics are never mutually exclusive.',
    body: 'From modular React frontends and Plain CSS precision to Django REST APIs and MySQL data architecture, we build for speed, accessibility, and long-term maintainability—never taking shortcuts that break as your business grows.',
  },
  {
    id: 'partnership',
    label: '03 / Partnership',
    heading: 'Direct collaboration from first sketch to post-launch scale.',
    body: 'You talk directly with the builders shipping your product. Weekly milestones, honest technical guidance, and dedicated post-launch care mean your digital presence keeps evolving long after launch day.',
  },
];

const DISCIPLINES = [
  'Websites & Web Apps',
  'Mobile Applications',
  'Custom Software',
  'Video & Brand Media',
  'Digital Marketing',
];

export default function AboutPage() {
  const [activeTab, setActiveTab] = useState(MANIFESTO_TABS[0].id);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const currentManifesto =
    MANIFESTO_TABS.find((t) => t.id === activeTab) || MANIFESTO_TABS[0];

  return (
    <div className="about-editorial-page">
      <Navbar />

      <main>
        {/* 1. Light Editorial Masthead (Distinct from Dark Homepage Hero) */}
        <section className="about-masthead" aria-label="About SAREN TECH">
          <div className="about-wrap">
            <div className="about-masthead-meta">
              <span className="about-meta-pill">STUDIO PROFILE</span>
              <span className="about-meta-tagline">BUILD. CREATE. GROW.</span>
            </div>

            <h1 className="about-masthead-title">
              We&apos;re{' '}
              <span className="about-masthead-orange">SAREN TECH</span> — a
              digital product &amp; software studio turning ambitious ideas into
              lasting experiences.
            </h1>

            <div className="about-masthead-bottom">
              <p className="about-masthead-lead">
                Founded on a simple belief: <strong>Your Vision. Our Mission.</strong>{' '}
                We partner with founders, growing businesses, and brands to
                design, engineer, and scale high-performing websites, mobile
                apps, and custom software.
              </p>

              <div className="about-masthead-links">
                <Link to="/contact" className="about-pill-btn">
                  Work With Us &rarr;
                </Link>
                <Link to="/projects" className="about-text-link">
                  See Selected Works
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* 2. Scrolling Discipline Ticker Strip */}
        <div className="about-discipline-strip" aria-label="Core Disciplines">
          <div className="about-wrap about-discipline-inner">
            {DISCIPLINES.map((item) => (
              <span key={item} className="about-discipline-item">
                <span className="about-discipline-dot" aria-hidden="true" />
                {item}
              </span>
            ))}
          </div>
        </div>

        {/* 3. Asymmetric Editorial Bento (Dark + Orange + Light Collage) */}
        <section className="about-bento-section" aria-label="Who We Are">
          <div className="about-wrap">
            <div className="about-bento-grid">
              {/* Wide Dark Anchor Tile */}
              <article className="about-bento-tile about-bento-tile--dark">
                <span className="about-tile-kicker">OUR IDENTITY</span>
                <h2 className="about-tile-heading">
                  One Focused Studio. Full-Stack Execution.
                </h2>
                <p className="about-tile-copy">
                  Instead of juggling separate freelancers for UI design,
                  backend APIs, video production, and SEO, SAREN TECH brings
                  every discipline together so your brand speaks with one clear
                  voice.
                </p>
              </article>

              {/* Signature Orange Statement Tile */}
              <article className="about-bento-tile about-bento-tile--orange">
                <span className="about-tile-kicker">MANIFESTO</span>
                <p className="about-tile-quote">
                  &ldquo;Think Bigger. Build Smarter. Grow Faster.&rdquo;
                </p>
                <span className="about-tile-footnote">
                  SAREN TECH · DIGITAL STUDIO
                </span>
              </article>

              {/* Light Tile 1 */}
              <article className="about-bento-tile about-bento-tile--light">
                <span className="about-tile-kicker">ARCHITECTURE</span>
                <h3 className="about-tile-subheading">
                  Modern Stack, Zero Bloat
                </h3>
                <p className="about-tile-copy-dark">
                  Built with React, Vite, Plain CSS precision, Python/Django
                  REST APIs, and MySQL—engineered for real-world speed and
                  maintainability.
                </p>
              </article>

              {/* Light Tile 2 */}
              <article className="about-bento-tile about-bento-tile--light">
                <span className="about-tile-kicker">COLLABORATION</span>
                <h3 className="about-tile-subheading">
                  Built Around Real Business Goals
                </h3>
                <p className="about-tile-copy-dark">
                  Every pixel and endpoint is tied to clarity, customer trust,
                  and measurable growth—not generic agency templates.
                </p>
              </article>
            </div>
          </div>
        </section>

        {/* 4. Interactive Manifesto Switcher */}
        <section
          className="about-manifesto-section"
          aria-label="Our Philosophy"
        >
          <div className="about-wrap about-manifesto-grid">
            <div className="about-manifesto-tabs" role="tablist">
              <p className="about-manifesto-eyebrow">HOW WE THINK</p>
              {MANIFESTO_TABS.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={activeTab === tab.id}
                  className={`about-manifesto-tab ${
                    activeTab === tab.id ? 'is-active' : ''
                  }`}
                  onClick={() => setActiveTab(tab.id)}
                >
                  <span>{tab.label}</span>
                  <span className="about-tab-arrow" aria-hidden="true">
                    &rarr;
                  </span>
                </button>
              ))}
            </div>

            <div className="about-manifesto-panel" role="tabpanel">
              <h2 className="about-manifesto-heading">
                {currentManifesto.heading}
              </h2>
              <p className="about-manifesto-body">{currentManifesto.body}</p>
            </div>
          </div>
        </section>

        {/* 5. Editorial Team Roster Grid */}
        <section className="about-roster-section" aria-label="Our Team">
          <div className="about-wrap">
            <div className="about-roster-head">
              <div>
                <span className="about-meta-pill">THE TEAM</span>
                <h2 className="about-roster-title">
                  The People Behind SAREN TECH
                </h2>
              </div>
              <Link to="/contact" className="about-text-link">
                Start a Conversation &rarr;
              </Link>
            </div>

            <div className="about-roster-grid">
              {TEAM_DATA.map((member) => (
                <article key={member.id} className="about-roster-card">
                  <div className="about-roster-top">
                    <span className="about-roster-num">{member.number}</span>
                    <span className="about-roster-initials">
                      {member.initials}
                    </span>
                  </div>
                  <h3 className="about-roster-name">{member.name}</h3>
                  <p className="about-roster-role">{member.designation}</p>
                  <p className="about-roster-bio">{member.description}</p>
                  <div className="about-roster-skills">
                    {member.skills.slice(0, 3).map((skill) => (
                      <span key={skill} className="about-roster-skill">
                        {skill}
                      </span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>

      <HalftoneWordmarkFooter />
    </div>
  );
}

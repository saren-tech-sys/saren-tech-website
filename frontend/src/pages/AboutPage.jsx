import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Navbar from '../components/Navbar/Navbar';
import HalftoneWordmarkFooter from '../components/Footer/HalftoneWordmarkFooter';
import { TEAM_DATA } from '../components/Team/teamData';
import { fetchTeamWithFallback } from '../utils/siteContent';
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
  const [teamMembers, setTeamMembers] = useState(TEAM_DATA);
  const [activeMemberIdx, setActiveMemberIdx] = useState(0);
  const { hash } = useLocation();

  useEffect(() => {
    let active = true;
    fetchTeamWithFallback().then((list) => {
      if (active && list.length > 0) {
        setTeamMembers(list);
      }
    });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (hash) {
      const target = document.querySelector(hash);
      if (target) {
        if (window.__lenis) {
          window.__lenis.scrollTo(target, { duration: 0.9 });
        } else {
          target.scrollIntoView({ behavior: 'smooth' });
        }
        return;
      }
    }

    if (window.__lenis) {
      window.__lenis.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo(0, 0);
    }
  }, [hash]);

  return (
    <div className="about-editorial-page">
      <Navbar />

      <main>
        {/* 1. Illustrated Editorial Masthead */}
        <section className="about-masthead" aria-label="About SAREN TECH">
          <div className="about-wrap">
            <div className="about-masthead-left">
              <div className="about-masthead-meta">
                <span className="about-meta-kicker">ABOUT US</span>
                <span className="about-meta-tagline">BUILD. CREATE. GROW.</span>
              </div>
              <h1 className="about-masthead-title">
                We Help Businesses{' '}
                <span className="about-masthead-orange">
                  Build, Create &amp; Grow
                </span>
                .
              </h1>
              <p className="about-masthead-lead">
                SAREN TECH is a software development and digital solutions
                company partnering with startups and growing businesses to
                engineer websites, mobile apps, custom software, and digital
                growth systems.
              </p>
              <div className="about-masthead-links">
                <Link to="/contact" className="about-pill-btn">
                  Let&apos;s Talk <span aria-hidden="true">&rarr;</span>
                </Link>
                <Link to="/services" className="about-text-link">
                  Explore Services
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* 2. Discipline Strip */}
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

        {/* 3. Asymmetric Editorial Bento */}
        <section
          id="pillars"
          className="about-bento-section"
          aria-label="Who We Are"
        >
          <div className="about-wrap">
            <div className="about-section-intro">
              <span className="about-meta-kicker">OUR APPROACH</span>
              <h2 className="about-section-title">
                Engineering Precision Meets Creative Clarity
              </h2>
            </div>

            <div className="about-bento-grid">
              <article className="about-bento-tile about-bento-tile--dark">
                <span className="about-tile-kicker">OUR IDENTITY</span>
                <h3 className="about-tile-heading">
                  One Focused Studio. Full-Stack Execution.
                </h3>
                <p className="about-tile-copy">
                  Instead of juggling separate freelancers for UI design,
                  backend APIs, video production, and SEO, SAREN TECH brings
                  every discipline together so your brand speaks with one clear
                  voice.
                </p>
              </article>

              <article className="about-bento-tile about-bento-tile--accent">
                <span className="about-tile-kicker">MANIFESTO</span>
                <p className="about-tile-quote">
                  &ldquo;Think Bigger. Build Smarter. Grow Faster.&rdquo;
                </p>
                <span className="about-tile-footnote">
                  SAREN TECH · DIGITAL STUDIO
                </span>
              </article>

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

        {/* 4. Three-Column Editorial Philosophy Pillars */}
        <section
          className="about-manifesto-section"
          aria-label="Our Philosophy"
        >
          <div className="about-wrap">
            <div className="about-section-intro">
              <span className="about-meta-kicker">HOW WE THINK</span>
              <h2 className="about-section-title">
                Principles Guiding Every Product We Ship
              </h2>
            </div>

            <div className="about-principles-row">
              {MANIFESTO_TABS.map((pillar) => {
                const [num, title] = pillar.label.split(' / ');
                return (
                  <article key={pillar.id} className="about-principle-col">
                    <div className="about-principle-top">
                      <span className="about-principle-num">{num}</span>
                      <span className="about-principle-tag">{title}</span>
                    </div>
                    <h3 className="about-principle-heading">
                      {pillar.heading}
                    </h3>
                    <p className="about-principle-body">{pillar.body}</p>
                    <span
                      className="about-principle-bar"
                      aria-hidden="true"
                    />
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* 5. Editorial Team Roster Grid */}
        <section
          id="team"
          className="about-roster-section"
          aria-label="Our Team"
        >
          <div className="about-wrap">
            <div className="about-roster-head">
              <div>
                <span className="about-meta-kicker">THE TEAM</span>
                <h2 className="about-roster-title">
                  The People Behind SAREN TECH
                </h2>
              </div>
              <Link to="/contact" className="about-text-link">
                Start a Conversation &rarr;
              </Link>
            </div>

            <div className="about-directory-shell">
              {/* Left: Interactive Studio Roster Rows */}
              <div
                className="about-directory-list"
                role="tablist"
                aria-label="Team Members"
              >
                {teamMembers.map((member, index) => {
                  const isActive = activeMemberIdx === index;
                  return (
                    <button
                      key={member.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      className={`about-directory-row${
                        isActive ? ' is-active' : ''
                      }`}
                      onMouseEnter={() => setActiveMemberIdx(index)}
                      onClick={() => setActiveMemberIdx(index)}
                    >
                      <span className="about-dir-num">{member.number}</span>
                      {member.image ? (
                        <img
                          src={member.image}
                          alt=""
                          className="about-dir-thumb"
                          aria-hidden="true"
                        />
                      ) : (
                        <span className="about-dir-thumb-fallback" aria-hidden="true">
                          {member.initials}
                        </span>
                      )}
                      <span className="about-dir-main">
                        <span className="about-dir-name">{member.name}</span>
                        <span className="about-dir-role">
                          {member.designation}
                        </span>
                      </span>
                      <span className="about-dir-arrow" aria-hidden="true">
                        &rarr;
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Right: Active Team Member Spotlight */}
              {(() => {
                const activeMember =
                  teamMembers[activeMemberIdx] || teamMembers[0];
                return (
                  <article
                    className="about-directory-spotlight"
                    role="tabpanel"
                  >
                    <div key={activeMember.id} className="about-spot-inner">
                      <div className="about-spot-photo-stage">
                        {activeMember.image ? (
                          <img
                            src={activeMember.image}
                            alt={activeMember.name}
                            className="about-spot-photo"
                          />
                        ) : (
                          <div className="about-spot-photo-placeholder">
                            <span className="about-spot-photo-initials">
                              {activeMember.initials}
                            </span>
                            <span className="about-spot-photo-hint">
                              Team Member Photo
                            </span>
                          </div>
                        )}
                        <span className="about-spot-num-badge">
                          {activeMember.number} /{' '}
                          {String(teamMembers.length).padStart(2, '0')}
                        </span>
                      </div>

                      <div className="about-spot-header">
                        <h3 className="about-spot-name">{activeMember.name}</h3>
                        <p className="about-spot-role">
                          {activeMember.designation}
                        </p>
                      </div>

                      <p className="about-spot-bio">{activeMember.description}</p>

                      <div className="about-spot-skills-wrap">
                        <span className="about-spot-skills-label">
                          CORE EXPERTISE
                        </span>
                        <div className="about-spot-skills">
                          {activeMember.skills.map((skill) => (
                            <span key={skill} className="about-spot-skill">
                              {skill}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })()}
            </div>
          </div>
        </section>

        {/* 6. Minimal Closing Strip */}
        <section className="about-closing-strip" aria-label="Work With Us">
          <div className="about-wrap about-closing-inner">
            <div>
              <span className="about-meta-kicker">READY TO START?</span>
              <h2 className="about-closing-title">
                Let&apos;s Turn Your Vision Into a Digital Product.
              </h2>
            </div>
            <div className="about-closing-actions">
              <Link to="/contact" className="about-pill-btn">
                Start a Project &rarr;
              </Link>
              <Link to="/services" className="about-text-link">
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

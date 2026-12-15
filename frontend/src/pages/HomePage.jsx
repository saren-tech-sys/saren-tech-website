import { Link } from 'react-router-dom';

const SERVICES = [
  {
    number: '01',
    title: 'Website Development',
    description: 'Fast, responsive, and scalable web applications engineered with modern architecture.',
  },
  {
    number: '02',
    title: 'Mobile App Development',
    description: 'Cross-platform and native mobile experiences built for reliability and speed.',
  },
  {
    number: '03',
    title: 'Video Editing & Content Creation',
    description: 'Sharp visual storytelling and digital media tailored for modern brands.',
  },
  {
    number: '04',
    title: 'Digital Marketing',
    description: 'Data-driven campaigns focused on measurable reach, conversion, and growth.',
  },
  {
    number: '05',
    title: 'Custom Software Development',
    description: 'Tailored internal tools, APIs, and enterprise systems designed around your workflow.',
  },
];

const PILLARS = [
  {
    title: 'BUILD',
    description: 'Solid engineering foundations with clean, maintainable code and reliable infrastructure.',
  },
  {
    title: 'CREATE',
    description: 'Thoughtful digital products, interfaces, and media crafted with clarity and purpose.',
  },
  {
    title: 'GROW',
    description: 'Scalable systems and digital strategies that help your business expand with confidence.',
  },
];

export default function HomePage() {
  return (
    <div>
      {/* Hero Section */}
      <section className="section-bordered hero">
        <div className="container">
          <p className="eyebrow">BUILD. CREATE. GROW.</p>
          <h1 className="hero-title">
            Software &amp; Digital Solutions Built for Modern Businesses.
          </h1>
          <p className="hero-subtitle">
            SAREN TECH partners with startups and growing companies to engineer reliable web
            platforms, mobile applications, custom software, and digital growth systems.
          </p>
          <div className="hero-actions">
            <Link to="/contact" className="btn btn-primary">
              Get in Touch
            </Link>
            <Link to="/services" className="btn btn-outline">
              Explore Services
            </Link>
          </div>
        </div>
      </section>

      {/* Core Pillars */}
      <section className="section-bordered section-surface pillars-section">
        <div className="container">
          <div className="pillars-grid">
            {PILLARS.map((pillar) => (
              <div key={pillar.title} className="card">
                <h2 className="eyebrow" style={{ color: 'var(--color-black)' }}>
                  {pillar.title}
                </h2>
                <p className="card-text">{pillar.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="section-bordered services-section">
        <div className="container">
          <div className="section-header">
            <div>
              <p className="eyebrow">What We Do</p>
              <h2 className="section-title">Our Services</h2>
            </div>
            <Link to="/services" className="text-link">
              View all services
            </Link>
          </div>

          <div className="services-grid">
            {SERVICES.map((service) => (
              <div key={service.number} className="card">
                <span className="card-number">{service.number}</span>
                <h3 className="card-title">{service.title}</h3>
                <p className="card-text">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="section-dark cta-banner">
        <div className="container cta-inner">
          <div>
            <h2 className="section-title" style={{ marginTop: 0 }}>
              Ready to build your next project?
            </h2>
            <p className="cta-subtitle">
              Tell us about your idea and let&apos;s turn it into a scalable product.
            </p>
          </div>
          <Link to="/contact" className="btn btn-inverse">
            Contact Us
          </Link>
        </div>
      </section>
    </div>
  );
}

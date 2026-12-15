import { Link } from 'react-router-dom';
import heroBg from '../../assets/images/hero-bg.png';
import './Hero.css';

export default function Hero() {
  return (
    <section className="saren-hero" aria-label="SAREN TECH Hero">
      <img
        src={heroBg}
        alt="SAREN TECH mountain workspace"
        className="saren-hero-bg"
      />
      <div className="saren-hero-overlay" aria-hidden="true" />

      <div className="saren-hero-content">
        <p className="saren-hero-statement">Your Vision. Our Mission.</p>

        <h1 className="saren-hero-headline">
          LET&apos;S TAKE YOUR BUSINESS ONLINE.
        </h1>

        <p className="saren-hero-subheadline">
          We build your digital presence with websites, apps and marketing that
          connect you with customers.
        </p>

        <div className="saren-hero-actions">
          <Link to="/contact" className="saren-hero-btn saren-hero-btn-primary">
            Let&apos;s Talk
          </Link>
          <Link to="/projects" className="saren-hero-btn saren-hero-btn-secondary">
            Explore Our Work
          </Link>
        </div>
      </div>
    </section>
  );
}

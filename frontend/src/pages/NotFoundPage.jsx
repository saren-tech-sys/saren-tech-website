import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar/Navbar';
import HalftoneWordmarkFooter from '../components/Footer/HalftoneWordmarkFooter';
import notFoundImg from '../assets/images/not-found-404.jpg';
import './NotFoundPage.css';

export default function NotFoundPage() {
  return (
    <div className="saren-notfound-page">
      <Navbar />
      <main className="saren-notfound-main">
        <section
          className="saren-notfound-shell"
          aria-labelledby="notfound-heading"
        >
          <div className="saren-notfound-visual">
            <img
              src={notFoundImg}
              alt="404 Error — Page Not Found illustration"
              className="saren-notfound-img"
            />
          </div>

          <div className="saren-notfound-content">
            <span className="saren-notfound-code">ERROR 404</span>
            <h1 id="notfound-heading" className="saren-notfound-title">
              Oops! Page <span className="saren-notfound-accent">Not Found.</span>
            </h1>
            <p className="saren-notfound-lead">
              The page you&apos;re looking for may have moved, been renamed, or
              doesn&apos;t exist anymore. Let&apos;s get you back on track.
            </p>

            <div className="saren-notfound-actions">
              <Link
                to="/"
                className="saren-notfound-btn saren-notfound-btn-primary"
              >
                Back to Home &rarr;
              </Link>
              <Link
                to="/contact"
                className="saren-notfound-btn saren-notfound-btn-secondary"
              >
                Let&apos;s Talk
              </Link>
            </div>

            <div className="saren-notfound-quicklinks">
              <span>Popular pages:</span>
              <Link to="/services">Services</Link>
              <Link to="/projects">Projects</Link>
              <Link to="/about">About Us</Link>
            </div>
          </div>
        </section>
      </main>
      <HalftoneWordmarkFooter />
    </div>
  );
}

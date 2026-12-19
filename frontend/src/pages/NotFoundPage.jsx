import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar/Navbar';
import HalftoneWordmarkFooter from '../components/Footer/HalftoneWordmarkFooter';
import './NotFoundPage.css';

export default function NotFoundPage() {
  return (
    <div className="saren-notfound-page">
      <Navbar />
      <main className="saren-notfound-main">
        <section className="saren-notfound-card" aria-labelledby="notfound-heading">
          <p className="saren-notfound-code">ERROR 404</p>
          <h1 id="notfound-heading" className="saren-notfound-title">
            Page Not Found
          </h1>
          <p className="saren-notfound-lead">
            The page you are looking for may have moved or no longer exists.
          </p>
          <div className="saren-notfound-actions">
            <Link to="/" className="saren-notfound-btn saren-notfound-btn-primary">
              Back to Home
            </Link>
            <Link to="/contact" className="saren-notfound-btn saren-notfound-btn-secondary">
              Let&apos;s Talk
            </Link>
          </div>
        </section>
      </main>
      <HalftoneWordmarkFooter />
    </div>
  );
}

import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-top">
          <div>
            <p className="brand-name">SAREN TECH</p>
            <p className="footer-tagline">BUILD. CREATE. GROW.</p>
          </div>

          <div className="footer-links">
            <Link to="/">Home</Link>
            <Link to="/about">About Us</Link>
            <Link to="/services">Services</Link>
            <Link to="/projects">Projects</Link>
            <Link to="/contact">Contact Us</Link>
          </div>
        </div>

        <div className="footer-bottom">
          &copy; {new Date().getFullYear()} SAREN TECH. All rights reserved.
        </div>
      </div>
    </footer>
  );
}

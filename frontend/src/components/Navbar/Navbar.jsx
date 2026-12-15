import { useEffect, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import logo from '../../assets/images/logo.png';
import './Navbar.css';

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Services', to: '/services' },
  { label: 'Projects', to: '/projects' },
  { label: 'Contact', to: '/contact' },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className={`saren-navbar${scrolled ? ' is-scrolled' : ''}${menuOpen ? ' menu-is-open' : ''}`}>
      <div className="saren-navbar-container">
        {/* Left: Brand Logo */}
        <Link to="/" className="saren-logo" onClick={closeMenu}>
          <img
            src={logo}
            alt="SAREN TECH - BUILD. CREATE. GROW."
            className="saren-logo-img"
          />
        </Link>

        {/* Center: Navigation Links */}
        <nav className="saren-nav-center" aria-label="Primary navigation">
          <ul className="saren-nav-list">
            {NAV_LINKS.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    `saren-nav-link${isActive ? ' active' : ''}`
                  }
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        {/* Right: Login + Let's Talk CTA */}
        <div className="saren-nav-actions">
          <NavLink
            to="/login"
            className={({ isActive }) =>
              `saren-login-link${isActive ? ' active' : ''}`
            }
          >
            Login
          </NavLink>
          <Link to="/contact" className="saren-cta-btn">
            Let&apos;s Talk
          </Link>
        </div>

        {/* Mobile Hamburger Toggle */}
        <button
          type="button"
          className={`saren-hamburger${menuOpen ? ' is-open' : ''}`}
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
        >
          <span className="saren-hamburger-line" />
          <span className="saren-hamburger-line" />
          <span className="saren-hamburger-line" />
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      <div className={`saren-mobile-drawer${menuOpen ? ' is-open' : ''}`}>
        <ul className="saren-mobile-list">
          {NAV_LINKS.map((item) => (
            <li key={item.to}>
              <NavLink
                to={item.to}
                end={item.to === '/'}
                onClick={closeMenu}
                className={({ isActive }) =>
                  `saren-mobile-link${isActive ? ' active' : ''}`
                }
              >
                {item.label}
              </NavLink>
            </li>
          ))}
        </ul>
        <div className="saren-mobile-actions">
          <NavLink
            to="/login"
            onClick={closeMenu}
            className={({ isActive }) =>
              `saren-mobile-login${isActive ? ' active' : ''}`
            }
          >
            Login
          </NavLink>
          <Link to="/contact" onClick={closeMenu} className="saren-cta-btn saren-mobile-cta">
            Let&apos;s Talk
          </Link>
        </div>
      </div>
    </header>
  );
}

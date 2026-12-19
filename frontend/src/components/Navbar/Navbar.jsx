import { useEffect, useRef, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import logo from '../../assets/images/logo.png';
import { SOCIAL_URLS, WHATSAPP_NUMBER } from '../../utils/constants';
import './Navbar.css';

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about', hasDropdown: true },
  { label: 'Services', to: '/services' },
  { label: 'Projects', to: '/projects' },
  { label: 'Contact', to: '/contact' },
];

const ABOUT_STUDIO_LINKS = [
  { label: 'Things you should know about us', to: '/about' },
  { label: 'Who we are', to: '/about#pillars' },
  { label: 'Team', to: '/#team' },
];

const ABOUT_CONNECT_LINKS = [
  WHATSAPP_NUMBER
    ? { label: 'WhatsApp', href: `https://wa.me/${WHATSAPP_NUMBER}`, external: true }
    : { label: 'WhatsApp', to: '/contact' },
  { label: 'Instagram', href: SOCIAL_URLS.instagram, external: true },
  { label: 'Facebook', href: SOCIAL_URLS.facebook, external: true },
  { label: 'LinkedIn', href: SOCIAL_URLS.linkedin, external: true },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [aboutOpen, setAboutOpen] = useState(false);
  const closeTimerRef = useRef(null);

  const openAboutMenu = () => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    setAboutOpen(true);
  };

  const scheduleCloseAbout = () => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
    }
    closeTimerRef.current = setTimeout(() => {
      setAboutOpen(false);
      closeTimerRef.current = null;
    }, 140);
  };

  const closeAboutImmediate = () => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    setAboutOpen(false);
  };

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        setAboutOpen(false);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('keydown', handleKeyDown);
      if (closeTimerRef.current) {
        clearTimeout(closeTimerRef.current);
      }
    };
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header
      className={`saren-navbar${scrolled ? ' is-scrolled' : ''}${
        menuOpen ? ' menu-is-open' : ''
      }${aboutOpen ? ' about-is-open' : ''}`}
    >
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
            {NAV_LINKS.map((item) => {
              if (item.hasDropdown) {
                return (
                  <li
                    key={item.to}
                    className="saren-nav-item-dropdown"
                    onMouseEnter={openAboutMenu}
                    onMouseLeave={scheduleCloseAbout}
                    onFocus={openAboutMenu}
                    onBlur={(event) => {
                      if (!event.currentTarget.contains(event.relatedTarget)) {
                        closeAboutImmediate();
                      }
                    }}
                  >
                    <NavLink
                      to={item.to}
                      onClick={closeAboutImmediate}
                      aria-expanded={aboutOpen}
                      className={({ isActive }) =>
                        `saren-nav-link${isActive ? ' active' : ''}${
                          aboutOpen ? ' is-open' : ''
                        }`
                      }
                    >
                      {item.label}
                    </NavLink>
                  </li>
                );
              }

              return (
                <li key={item.to}>
                  <NavLink
                    to={item.to}
                    end={item.to === '/'}
                    onMouseEnter={closeAboutImmediate}
                    className={({ isActive }) =>
                      `saren-nav-link${isActive ? ' active' : ''}`
                    }
                  >
                    {item.label}
                  </NavLink>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Right: Let's Talk CTA */}
        <div className="saren-nav-actions">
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

      {/* Desktop About Hover Mega-Dropdown */}
      <div
        className={`saren-about-dropdown${aboutOpen ? ' is-open' : ''}`}
        onMouseEnter={openAboutMenu}
        onMouseLeave={scheduleCloseAbout}
        aria-hidden={!aboutOpen}
      >
        <div className="saren-about-dropdown-inner">
          <div className="saren-about-column">
            <p className="saren-about-heading">STUDIO</p>
            <ul className="saren-about-list">
              {ABOUT_STUDIO_LINKS.map((subLink) => (
                <li key={subLink.label}>
                  <Link
                    to={subLink.to}
                    onClick={closeAboutImmediate}
                    tabIndex={aboutOpen ? 0 : -1}
                    className="saren-about-item-link"
                  >
                    {subLink.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="saren-about-column">
            <p className="saren-about-heading">CONNECT</p>
            <ul className="saren-about-list">
              {ABOUT_CONNECT_LINKS.map((subLink) => (
                <li key={subLink.label}>
                  {subLink.external ? (
                    <a
                      href={subLink.href}
                      target="_blank"
                      rel="noreferrer"
                      onClick={closeAboutImmediate}
                      tabIndex={aboutOpen ? 0 : -1}
                      className="saren-about-item-link"
                    >
                      {subLink.label}
                    </a>
                  ) : (
                    <Link
                      to={subLink.to}
                      onClick={closeAboutImmediate}
                      tabIndex={aboutOpen ? 0 : -1}
                      className="saren-about-item-link"
                    >
                      {subLink.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>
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
          <Link to="/contact" onClick={closeMenu} className="saren-cta-btn saren-mobile-cta">
            Let&apos;s Talk
          </Link>
        </div>
      </div>
    </header>
  );
}

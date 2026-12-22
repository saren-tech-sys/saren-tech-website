import { useEffect, useRef, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import logo from '../../assets/images/logo.png';
import { CONTACT_EMAIL, SOCIAL_URLS } from '../../utils/constants';
import { fetchSiteSettingsWithFallback } from '../../utils/siteContent';
import './Navbar.css';

const ABOUT_DROPDOWN_LINKS = [
  { label: 'Our Story', to: '/about' },
  { label: 'How We Think', to: '/about#pillars' },
  { label: 'The Team', to: '/about#team' },
];

const SERVICES_DROPDOWN_LINKS = [
  { label: 'Website Development', to: '/services#service-website-development' },
  { label: 'Mobile App Development', to: '/services#service-mobile-app-development' },
  { label: 'Custom Software', to: '/services#service-custom-software-development' },
  { label: 'Video & Content', to: '/services#service-video-editing-content' },
  { label: 'Digital Marketing', to: '/services#service-digital-marketing' },
];

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about', dropdownKey: 'about', items: ABOUT_DROPDOWN_LINKS },
  { label: 'Services', to: '/services', dropdownKey: 'services', items: SERVICES_DROPDOWN_LINKS },
  { label: 'Projects', to: '/projects' },
  { label: 'Contact', to: '/contact' },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  const [siteInfo, setSiteInfo] = useState({
    email: CONTACT_EMAIL,
    socials: SOCIAL_URLS,
  });
  const closeTimerRef = useRef(null);

  useEffect(() => {
    let active = true;
    fetchSiteSettingsWithFallback().then((info) => {
      if (active) setSiteInfo(info);
    });
    return () => {
      active = false;
    };
  }, []);

  const openMenu = (key) => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    setOpenDropdown(key);
  };

  const scheduleCloseDropdown = () => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
    }
    closeTimerRef.current = setTimeout(() => {
      setOpenDropdown(null);
      closeTimerRef.current = null;
    }, 120);
  };

  const closeDropdownImmediate = () => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    setOpenDropdown(null);
  };

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        setOpenDropdown(null);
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
      }`}
    >
      {/* Top Utility Bar: Email & Social Media Icons */}
      <div className="saren-topbar">
        <div className="saren-topbar-inner">
          <a
            href={`mailto:${siteInfo.email}`}
            className="saren-topbar-email"
          >
            <svg
              className="saren-topbar-mail-icon"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <rect x="2" y="4" width="20" height="16" rx="2" />
              <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
            </svg>
            <span>{siteInfo.email}</span>
          </a>

          <div className="saren-topbar-socials" aria-label="Social Media">
            <a
              href={siteInfo.socials.instagram}
              target="_blank"
              rel="noreferrer"
              className="saren-topbar-social-link"
              aria-label="Instagram"
              title="Instagram"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <rect x="2" y="2" width="20" height="20" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
              </svg>
            </a>
            <a
              href={siteInfo.socials.linkedin}
              target="_blank"
              rel="noreferrer"
              className="saren-topbar-social-link"
              aria-label="LinkedIn"
              title="LinkedIn"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                <rect x="2" y="9" width="4" height="12" />
                <circle cx="4" cy="4" r="2" />
              </svg>
            </a>
            <a
              href={siteInfo.socials.x}
              target="_blank"
              rel="noreferrer"
              className="saren-topbar-social-link"
              aria-label="X"
              title="X"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M4 4l16 16" />
                <path d="M20 4 4 20" />
              </svg>
            </a>
            <a
              href={siteInfo.socials.youtube}
              target="_blank"
              rel="noreferrer"
              className="saren-topbar-social-link"
              aria-label="YouTube"
              title="YouTube"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <rect x="2" y="5" width="20" height="14" rx="4" />
                <polygon points="10 9 16 12 10 15 10 9" fill="currentColor" stroke="none" />
              </svg>
            </a>
            <a
              href={siteInfo.socials.facebook}
              target="_blank"
              rel="noreferrer"
              className="saren-topbar-social-link"
              aria-label="Facebook"
              title="Facebook"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
              </svg>
            </a>
          </div>
        </div>
      </div>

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
              if (item.dropdownKey) {
                const isOpen = openDropdown === item.dropdownKey;
                return (
                  <li
                    key={item.to}
                    className="saren-nav-item-dropdown"
                    onMouseEnter={() => openMenu(item.dropdownKey)}
                    onMouseLeave={scheduleCloseDropdown}
                    onFocus={() => openMenu(item.dropdownKey)}
                    onBlur={(event) => {
                      if (!event.currentTarget.contains(event.relatedTarget)) {
                        closeDropdownImmediate();
                      }
                    }}
                  >
                    <NavLink
                      to={item.to}
                      onClick={closeDropdownImmediate}
                      aria-expanded={isOpen}
                      className={({ isActive }) =>
                        `saren-nav-link saren-nav-link-dropdown${
                          isActive ? ' active' : ''
                        }${isOpen ? ' is-open' : ''}`
                      }
                    >
                      <span>{item.label}</span>
                      <span className="saren-nav-chevron" aria-hidden="true">
                        &#9662;
                      </span>
                    </NavLink>

                    {/* Compact Clean Popover Dropdown */}
                    <div
                      className={`saren-dropdown-menu${
                        isOpen ? ' is-open' : ''
                      }`}
                      aria-hidden={!isOpen}
                    >
                      <ul className="saren-dropdown-list">
                        {item.items.map((subLink) => (
                          <li key={subLink.label}>
                            <Link
                              to={subLink.to}
                              onClick={closeDropdownImmediate}
                              tabIndex={isOpen ? 0 : -1}
                              className="saren-dropdown-link"
                            >
                              <span>{subLink.label}</span>
                              <span
                                className="saren-dropdown-arrow"
                                aria-hidden="true"
                              >
                                &rarr;
                              </span>
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </li>
                );
              }

              return (
                <li key={item.to}>
                  <NavLink
                    to={item.to}
                    end={item.to === '/'}
                    onMouseEnter={closeDropdownImmediate}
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
            <span>Let&apos;s Talk</span>
            <span className="saren-cta-arrow" aria-hidden="true">
              &rarr;
            </span>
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
          <Link to="/contact" onClick={closeMenu} className="saren-cta-btn saren-mobile-cta">
            Let&apos;s Talk &rarr;
          </Link>
        </div>
      </div>
    </header>
  );
}

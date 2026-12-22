import { useEffect, useState } from 'react';
import Navbar from '../components/Navbar/Navbar';
import HalftoneWordmarkFooter from '../components/Footer/HalftoneWordmarkFooter';
import api from '../services/api';
import { SERVICES_DATA } from '../data/servicesData';
import { CONTACT_EMAIL, SOCIAL_URLS, WHATSAPP_NUMBER } from '../utils/constants';
import { fetchSiteSettingsWithFallback } from '../utils/siteContent';
import instagramQr from '../assets/images/instagram-qr.jpg';
import './ContactPage.css';

const SOCIAL_ITEMS = [
  {
    id: 'instagram',
    label: 'Instagram',
    href: SOCIAL_URLS.instagram,
    icon: (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <rect
          x="2.5"
          y="2.5"
          width="19"
          height="19"
          rx="5.5"
          stroke="currentColor"
          strokeWidth="1.9"
        />
        <circle cx="12" cy="12" r="4.2" stroke="currentColor" strokeWidth="1.9" />
        <circle cx="17.4" cy="6.6" r="1.2" fill="currentColor" />
      </svg>
    ),
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    href: SOCIAL_URLS.linkedin,
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5C4.14 3.5 3.25 4.39 3.25 5.5C3.25 6.6 4.14 7.5 5.25 7.5C6.35 7.5 7.25 6.6 7.25 5.5C7.25 4.39 6.35 3.5 5.25 3.5ZM20.44 13.02C20.44 9.88 18.76 8.22 16.16 8.22C14.37 8.22 13.48 9.2 13.02 9.93V8.5H9.65C9.7 9.48 9.65 19.5 9.65 19.5H13.02V13.36C13.02 13.02 13.05 12.69 13.15 12.45C13.42 11.78 14.03 11.09 15.07 11.09C16.41 11.09 17.06 12.11 17.06 13.6V19.5H20.44V13.02Z" />
      </svg>
    ),
  },
  {
    id: 'x',
    label: 'X',
    href: SOCIAL_URLS.x,
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M18.244 2.25H21.552L14.325 10.51L22.827 21.75H16.17L10.956 14.933L4.99 21.75H1.68L9.41 12.915L1.254 2.25H8.08L12.793 8.481L18.244 2.25ZM17.083 19.77H18.916L7.084 4.126H5.117L17.083 19.77Z" />
      </svg>
    ),
  },
  {
    id: 'youtube',
    label: 'YouTube',
    href: SOCIAL_URLS.youtube,
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814ZM9.545 15.568V8.432L15.818 12l-6.273 3.568Z" />
      </svg>
    ),
  },
];

function WhatsAppIcon() {
  return (
    <svg
      className="contact-wa-icon"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.49 0 .14 5.35.14 11.92c0 2.1.55 4.15 1.59 5.96L0 24l6.29-1.65a11.86 11.86 0 0 0 5.76 1.47h.01c6.57 0 11.92-5.35 11.92-11.92 0-3.18-1.24-6.17-3.46-8.42Zm-8.46 18.32h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.73.98 1-3.64-.24-.37a9.85 9.85 0 0 1-1.52-5.26c0-5.45 4.44-9.89 9.9-9.89 2.64 0 5.13 1.03 7 2.9a9.83 9.83 0 0 1 2.89 7c0 5.45-4.44 9.87-9.9 9.87Zm5.43-7.41c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.22 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35Z" />
    </svg>
  );
}

const SERVICE_OPTIONS = [...SERVICES_DATA.map((s) => s.title), 'Something Else'];

const INITIAL_FORM = {
  name: '',
  email: '',
  phone: '',
  service_interest: SERVICE_OPTIONS[0],
  message: '',
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const NEXT_STEPS = [
  {
    num: '01',
    badge: 'BRIEF',
    title: 'Share Your Brief',
    description:
      'Select your service interest and outline what you want to build.',
  },
  {
    num: '02',
    badge: 'ALIGNMENT',
    title: 'Discovery Discussion',
    description:
      'We align on scope, features, timeline, and technical approach.',
  },
  {
    num: '03',
    badge: 'EXECUTION',
    title: 'Roadmap & Kickoff',
    description:
      'Receive a clear execution plan and start building with weekly milestones.',
  },
];

export default function ContactPage() {
  const [siteInfo, setSiteInfo] = useState({
    email: CONTACT_EMAIL,
    whatsappNumber: WHATSAPP_NUMBER,
    socials: SOCIAL_URLS,
  });
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [fieldErrors, setFieldErrors] = useState({});
  const [activeStep, setActiveStep] = useState(0);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    window.scrollTo(0, 0);
    let active = true;
    fetchSiteSettingsWithFallback().then((info) => {
      if (active) setSiteInfo(info);
    });
    return () => {
      active = false;
    };
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (fieldErrors[name]) {
      setFieldErrors((prev) => ({ ...prev, [name]: '' }));
    }
    if (errorMsg) setErrorMsg('');
  };

  const validateForm = () => {
    const errors = {};
    if (formData.name.trim().length < 2) {
      errors.name = 'Please enter your full name.';
    }
    if (!EMAIL_PATTERN.test(formData.email.trim())) {
      errors.email = 'Please enter a valid email address.';
    }
    if (formData.message.trim().length < 10) {
      errors.message =
        'Please share a few details about your project (at least 10 characters).';
    }
    return errors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');

    const errors = validateForm();
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      return;
    }

    setSubmitting(true);
    try {
      await api.post('/inquiries/', {
        name: formData.name.trim(),
        email: formData.email.trim(),
        phone: formData.phone.trim(),
        service_interest: formData.service_interest,
        message: formData.message.trim(),
      });
      setSubmitted(true);
      setFormData(INITIAL_FORM);
      setFieldErrors({});
    } catch (err) {
      const serverMessage =
        err.response?.data?.detail ||
        err.response?.data?.email?.[0] ||
        'Unable to send your inquiry right now. Please try again shortly.';
      setErrorMsg(serverMessage);
    } finally {
      setSubmitting(false);
    }
  };

  const whatsappText = [
    `Hi SAREN TECH, I'd like to discuss: ${formData.service_interest}.`,
    formData.name.trim() ? `Name: ${formData.name.trim()}` : '',
    formData.message.trim() ? `Details: ${formData.message.trim()}` : '',
  ]
    .filter(Boolean)
    .join('\n');

  const whatsappHref = siteInfo.whatsappNumber
    ? `https://wa.me/${siteInfo.whatsappNumber}?text=${encodeURIComponent(whatsappText)}`
    : `https://wa.me/?text=${encodeURIComponent(whatsappText)}`;

  return (
    <div className="contact-page">
      <Navbar />

      <main>
        {/* 2. Contact Workspace */}
        <section
          className="contact-page-main"
          id="inquiry-form"
          aria-label="Project Inquiry Form"
        >
          <div className="contact-page-container contact-page-grid">
            {/* Left Column: Studio Info & Next Steps */}
            <aside className="contact-info-stack">
              <div className="contact-studio-card">
                <span className="contact-studio-watermark" aria-hidden="true">
                  ST
                </span>

                <div className="contact-studio-top">
                  <span className="contact-studio-pill">SAREN TECH STUDIO</span>
                </div>

                <h2 className="contact-studio-heading">
                  Your Vision. Our Mission.
                </h2>

                {/* Structured QR + Socials Panel */}
                <div className="contact-studio-connect-box">
                  <a
                    href={siteInfo.socials.instagram}
                    target="_blank"
                    rel="noreferrer"
                    className="contact-studio-qr-wrap"
                    aria-label="Scan or open @SAREN_TECH on Instagram"
                  >
                    <span className="contact-studio-qr-clip">
                      <img
                        src={instagramQr}
                        alt="@SAREN_TECH Instagram QR Code"
                        className="contact-studio-qr-img"
                      />
                    </span>
                  </a>

                  <div className="contact-studio-connect-info">
                    <span className="contact-studio-connect-kicker">
                      SCAN OR FOLLOW
                    </span>
                    <p className="contact-studio-handle">@SAREN_TECH</p>
                    <div
                      className="contact-studio-socials"
                      aria-label="SAREN TECH Social Media"
                    >
                      {SOCIAL_ITEMS.map((item) => (
                        <a
                          key={item.id}
                          href={siteInfo.socials[item.id] || item.href}
                          target="_blank"
                          rel="noreferrer"
                          className="contact-studio-social-btn"
                          aria-label={item.label}
                          title={item.label}
                        >
                          {item.icon}
                        </a>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Full-Width Direct Email Bar */}
                <a
                  href={`mailto:${siteInfo.email}`}
                  className="contact-studio-email"
                >
                  <span className="contact-studio-email-left">
                    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                      <rect
                        x="3"
                        y="5"
                        width="18"
                        height="14"
                        rx="3"
                        stroke="currentColor"
                        strokeWidth="1.9"
                      />
                      <path
                        d="M4 7L12 13L20 7"
                        stroke="currentColor"
                        strokeWidth="1.9"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                    <span>{siteInfo.email}</span>
                  </span>
                  <span className="contact-studio-email-arrow" aria-hidden="true">
                    &#8599;
                  </span>
                </a>

                <div className="contact-studio-footer">
                  <span className="contact-studio-tagline">
                    BUILD. CREATE. GROW.
                  </span>
                  <span className="contact-studio-dot" aria-hidden="true" />
                </div>
              </div>

              <div className="contact-info-card contact-stepper-card">
                <div className="contact-stepper-header">
                  <span className="contact-info-kicker">WHAT HAPPENS NEXT</span>
                  <span className="contact-stepper-pill">3-STEP FLOW</span>
                </div>

                <div className="contact-stepper-list">
                  <span className="contact-stepper-rail" aria-hidden="true" />
                  {NEXT_STEPS.map((step, index) => {
                    const isActive = activeStep === index;
                    return (
                      <button
                        key={step.num}
                        type="button"
                        className={`contact-stepper-item ${
                          isActive ? 'is-active' : ''
                        }`}
                        onMouseEnter={() => setActiveStep(index)}
                        onClick={() => setActiveStep(index)}
                      >
                        <span className="contact-stepper-node" aria-hidden="true">
                          {step.num}
                        </span>
                        <div className="contact-stepper-body">
                          <div className="contact-stepper-top">
                            <p className="contact-next-title">{step.title}</p>
                            <span className="contact-stepper-tag">
                              {step.badge}
                            </span>
                          </div>
                          <p className="contact-next-desc">{step.description}</p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </aside>

            {/* Right Column: Interactive Inquiry Form */}
            <div className="contact-form-card">
              {submitted ? (
                <div className="contact-success-box">
                  <div className="contact-success-badge" aria-hidden="true">
                    &#10003;
                  </div>
                  <h2 className="contact-success-title">
                    Inquiry Received!
                  </h2>
                  <p className="contact-success-text">
                    Thank you for reaching out to SAREN TECH. Your message has
                    been saved and our team will get back to you soon.
                  </p>
                  <button
                    type="button"
                    className="contact-submit-btn"
                    onClick={() => setSubmitted(false)}
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <>
                  <div className="contact-form-head">
                    <span className="contact-form-kicker">PROJECT BRIEF</span>
                    <h2 className="contact-form-title">Start a Conversation</h2>
                    <p className="contact-form-sub">
                      Share your contact details and what you&apos;d like to
                      build.
                    </p>
                  </div>

                  <form className="contact-form" onSubmit={handleSubmit} noValidate>
                    <div className="contact-form-row">
                      <div className="contact-field">
                        <label htmlFor="contact-name" className="contact-label">
                          Full Name <span className="contact-required">*</span>
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          placeholder="Enter your full name"
                          className={`contact-input ${fieldErrors.name ? 'has-error' : ''
                            }`}
                          required
                        />
                        {fieldErrors.name && (
                          <span className="contact-field-error">
                            {fieldErrors.name}
                          </span>
                        )}
                      </div>

                      <div className="contact-field">
                        <label htmlFor="contact-email" className="contact-label">
                          Email Address{' '}
                          <span className="contact-required">*</span>
                        </label>
                        <input
                          id="contact-email"
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          placeholder="your.email@example.com"
                          className={`contact-input ${fieldErrors.email ? 'has-error' : ''
                            }`}
                          required
                        />
                        {fieldErrors.email && (
                          <span className="contact-field-error">
                            {fieldErrors.email}
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="contact-form-row">
                      <div className="contact-field">
                        <label htmlFor="contact-phone" className="contact-label">
                          Phone / WhatsApp{' '}
                          <span className="contact-optional">(Optional)</span>
                        </label>
                        <input
                          id="contact-phone"
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={handleChange}
                          placeholder="Enter your phone or WhatsApp number"
                          className="contact-input"
                        />
                      </div>

                      <div className="contact-field">
                        <label
                          htmlFor="contact-service"
                          className="contact-label"
                        >
                          What Are We Building?
                        </label>
                        <select
                          id="contact-service"
                          name="service_interest"
                          value={formData.service_interest}
                          onChange={handleChange}
                          className="contact-select"
                        >
                          {SERVICE_OPTIONS.map((service) => (
                            <option key={service} value={service}>
                              {service}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div className="contact-field contact-field-grow">
                      <div className="contact-label-row">
                        <label
                          htmlFor="contact-message"
                          className="contact-label"
                        >
                          Project Details{' '}
                          <span className="contact-required">*</span>
                        </label>
                        <span className="contact-char-count">
                          {formData.message.length} / 1000
                        </span>
                      </div>
                      <textarea
                        id="contact-message"
                        name="message"
                        maxLength={1000}
                        value={formData.message}
                        onChange={handleChange}
                        placeholder="Tell us what you're building, target timeline, and key requirements..."
                        className={`contact-textarea ${fieldErrors.message ? 'has-error' : ''
                          }`}
                        required
                      />
                      {fieldErrors.message && (
                        <span className="contact-field-error">
                          {fieldErrors.message}
                        </span>
                      )}
                    </div>

                    {errorMsg && (
                      <div className="contact-error-banner" role="alert">
                        {errorMsg}
                      </div>
                    )}

                    <div className="contact-submit-row">
                      <div className="contact-submit-actions">
                        <button
                          type="submit"
                          className="contact-submit-btn"
                          disabled={submitting}
                        >
                          {submitting ? 'Sending...' : 'Send Message \u2192'}
                        </button>
                        <a
                          href={whatsappHref}
                          target="_blank"
                          rel="noreferrer"
                          className="contact-wa-btn"
                        >
                          <WhatsAppIcon />
                          <span>Direct Talk on WhatsApp</span>
                        </a>
                      </div>
                      <span className="contact-required-note">
                        Fields marked <span className="contact-required">*</span>{' '}
                        are required.
                      </span>
                    </div>
                  </form>
                </>
              )}
            </div>
          </div>
        </section>
      </main>

      <HalftoneWordmarkFooter />
    </div>
  );
}

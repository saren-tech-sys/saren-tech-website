import { useEffect, useState } from 'react';
import Navbar from '../components/Navbar/Navbar';
import HalftoneWordmarkFooter from '../components/Footer/HalftoneWordmarkFooter';
import api from '../services/api';
import { SERVICES_DATA } from '../data/servicesData';
import './ContactPage.css';

const SERVICE_OPTIONS = SERVICES_DATA.map((s) => s.title);

const INITIAL_FORM = {
  name: '',
  email: '',
  phone: '',
  service_interest: SERVICE_OPTIONS[0],
  message: '',
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function ContactPage() {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [fieldErrors, setFieldErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    window.scrollTo(0, 0);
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

  return (
    <div className="contact-page">
      <Navbar />

      <main>
        {/* 1. Light Editorial Header */}
        <section className="contact-page-hero" aria-label="Contact SAREN TECH">
          <div className="contact-page-container">
            <div className="contact-page-header-split">
              <div>
                <span className="contact-page-eyebrow">GET IN TOUCH</span>
                <h1 className="contact-page-title">
                  Let&apos;s Build Something{' '}
                  <span className="contact-page-accent">Great Together.</span>
                </h1>
              </div>

              <p className="contact-page-lead">
                Tell us about your website, mobile app, custom software, or
                digital marketing goals. Our team will review your requirements
                and reach out with a clear next step.
              </p>
            </div>
          </div>
        </section>

        {/* 2. Contact Workspace */}
        <section className="contact-page-main" aria-label="Project Inquiry Form">
          <div className="contact-page-container contact-page-grid">
            {/* Left Column: Studio Info & Next Steps */}
            <aside className="contact-info-stack">
              <div className="contact-info-card contact-info-card--dark">
                <span className="contact-info-kicker">SAREN TECH STUDIO</span>
                <h2 className="contact-info-heading">
                  Your Vision. Our Mission.
                </h2>
                <p className="contact-info-copy">
                  Whether you are launching a new product from scratch or
                  upgrading an existing platform, we work directly with you from
                  planning through deployment.
                </p>
              </div>

              <div className="contact-info-card">
                <span className="contact-info-kicker">WHAT HAPPENS NEXT</span>
                <div className="contact-next-list">
                  <div className="contact-next-item">
                    <span className="contact-next-num">01</span>
                    <div>
                      <p className="contact-next-title">Share Your Brief</p>
                      <p className="contact-next-desc">
                        Select your service interest and outline what you want
                        to build.
                      </p>
                    </div>
                  </div>

                  <div className="contact-next-item">
                    <span className="contact-next-num">02</span>
                    <div>
                      <p className="contact-next-title">Discovery Discussion</p>
                      <p className="contact-next-desc">
                        We align on scope, features, timeline, and technical
                        approach.
                      </p>
                    </div>
                  </div>

                  <div className="contact-next-item">
                    <span className="contact-next-num">03</span>
                    <div>
                      <p className="contact-next-title">Roadmap &amp; Kickoff</p>
                      <p className="contact-next-desc">
                        Receive a clear execution plan and start building with
                        weekly milestones.
                      </p>
                    </div>
                  </div>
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
                    {/* Step 1: Contact Details */}
                    <div className="contact-form-section">
                      <p className="contact-section-label">
                        1. Your Contact Details
                      </p>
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
                            placeholder="John Doe"
                            className={`contact-input ${
                              fieldErrors.name ? 'has-error' : ''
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
                            placeholder="you@company.com"
                            className={`contact-input ${
                              fieldErrors.email ? 'has-error' : ''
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
                          placeholder="+91 98765 43210"
                          className="contact-input"
                        />
                      </div>
                    </div>

                    {/* Step 2: Service Selection */}
                    <div className="contact-form-section">
                      <p className="contact-section-label">
                        2. What Are We Building?
                      </p>
                      <div
                        className="contact-service-chips"
                        role="group"
                        aria-label="Service Interest"
                      >
                        {SERVICE_OPTIONS.map((service) => {
                          const isSelected =
                            formData.service_interest === service;
                          return (
                            <button
                              key={service}
                              type="button"
                              aria-pressed={isSelected}
                              className={`contact-service-chip ${
                                isSelected ? 'is-selected' : ''
                              }`}
                              onClick={() =>
                                setFormData((prev) => ({
                                  ...prev,
                                  service_interest: service,
                                }))
                              }
                            >
                              <span
                                className="contact-chip-dot"
                                aria-hidden="true"
                              />
                              <span>{service}</span>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Step 3: Project Details */}
                    <div className="contact-form-section">
                      <div className="contact-label-row">
                        <label
                          htmlFor="contact-message"
                          className="contact-section-label"
                        >
                          3. Project Scope &amp; Details{' '}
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
                        placeholder="Describe your idea, key features, or goals..."
                        className={`contact-textarea ${
                          fieldErrors.message ? 'has-error' : ''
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
                      <button
                        type="submit"
                        className="contact-submit-btn"
                        disabled={submitting}
                      >
                        {submitting ? 'Sending...' : 'Send Message \u2192'}
                      </button>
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

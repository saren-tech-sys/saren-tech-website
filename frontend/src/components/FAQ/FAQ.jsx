import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { cachedApiGet, getCachedEndpointData } from '../../utils/siteContent';
import { FAQ_DATA } from './faqData';
import './FAQ.css';

export function BlurredStagger({ text }) {
  return (
    <p className="faq-blurred-text">
      {text.split('').map((char, index) => (
        <span
          key={index}
          className="faq-blur-char"
          style={{ animationDelay: `${index * 0.012}s` }}
        >
          {char === ' ' ? '\u00A0' : char}
        </span>
      ))}
    </p>
  );
}

function mapFaqs(list) {
  return list.map((item) => ({
    id: `api-faq-${item.id}`,
    question: item.question,
    answer: item.answer,
  }));
}

export default function FAQ() {
  const [faqs, setFaqs] = useState(() => {
    const cached = getCachedEndpointData('/faqs/');
    const list = Array.isArray(cached) ? cached : cached?.results || [];
    return list.length > 0 ? mapFaqs(list) : FAQ_DATA;
  });
  const [openId, setOpenId] = useState(null);

  useEffect(() => {
    let active = true;
    cachedApiGet('/faqs/')
      .then((data) => {
        const list = Array.isArray(data) ? data : data?.results || [];
        if (active && list.length > 0) {
          setFaqs(mapFaqs(list));
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  const toggleItem = (id) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      className="saren-faq-section"
      id="faq"
      aria-label="Frequently Asked Questions"
    >
      <div className="saren-faq-container">
        <div className="saren-faq-grid">
          {/* Left Column */}
          <div className="saren-faq-left">
            <h2 className="saren-faq-heading">FAQs</h2>
            <p className="saren-faq-subtitle">
              Everything you need to know about SAREN TECH
            </p>
            <p className="saren-faq-support saren-faq-support-desktop">
              Can&apos;t find what you&apos;re looking for? Reach out to our{' '}
              <Link to="/contact" className="saren-faq-support-link">
                SAREN TECH support team
              </Link>{' '}
              for assistance.
            </p>
          </div>

          {/* Right Column: Minimal Line Accordion with Text Reveal */}
          <div className="saren-faq-right">
            {faqs.map((item) => {
              const isOpen = openId === item.id;
              return (
                <div
                  key={item.id}
                  className={`saren-faq-item${isOpen ? ' is-open' : ''}`}
                >
                  <button
                    type="button"
                    className="saren-faq-trigger"
                    onClick={() => toggleItem(item.id)}
                    aria-expanded={isOpen}
                  >
                    <span className="saren-faq-question">{item.question}</span>
                    <svg
                      className="saren-faq-chevron"
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="m6 9 6 6 6-6" />
                    </svg>
                  </button>

                  {isOpen && (
                    <div className="saren-faq-content">
                      <BlurredStagger text={item.answer} />
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Mobile Support Link */}
          <p className="saren-faq-support saren-faq-support-mobile">
            Can&apos;t find what you&apos;re looking for? Contact our{' '}
            <Link to="/contact" className="saren-faq-support-link">
              SAREN TECH support team
            </Link>
            .
          </p>
        </div>
      </div>
    </section>
  );
}

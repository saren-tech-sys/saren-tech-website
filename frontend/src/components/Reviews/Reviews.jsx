import { useEffect, useRef, useState } from 'react';
import CardSwap, { Card } from './CardSwap';
import { REVIEWS_DATA } from './reviewsData';
import './Reviews.css';

export default function Reviews() {
  const cardSwapRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(max-width: 639px)').matches
      : false
  );

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 639px)');
    const onChange = (e) => setIsMobile(e.matches);
    setIsMobile(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  return (
    <section
      className="saren-reviews-section"
      id="reviews"
      aria-label="Client Reviews"
    >
      <div className="saren-reviews-separator" aria-hidden="true">
        <svg
          className="saren-reviews-wave"
          viewBox="0 0 1440 72"
          preserveAspectRatio="none"
        >
          <path
            d="M0,0 L1440,0 L1440,26 C1120,70 480,-6 0,54 Z"
            fill="#edf1f5"
          />
          <path
            d="M0,54 C480,-6 1120,70 1440,26"
            fill="none"
            stroke="#ff5a00"
            strokeWidth="2"
            strokeOpacity="0.45"
          />
        </svg>
      </div>
      <div className="saren-reviews-container">
        {/* Left: Editorial Heading & Controls */}
        <div className="saren-reviews-left">
          <p className="saren-reviews-eyebrow">CLIENT REVIEWS</p>
          <h2 className="saren-reviews-heading">
            Trusted by Businesses Who Build With Us
            <span className="saren-reviews-dot">.</span>
          </h2>
          <p className="saren-reviews-subtitle">
            Drag, click, or cycle through the cards to read what partners say
            about working with SAREN TECH.
          </p>

          <div className="saren-reviews-controls">
            <button
              type="button"
              className="saren-review-nav-btn"
              onClick={() => cardSwapRef.current?.prev()}
              aria-label="Previous review"
            >
              &larr;
            </button>
            <button
              type="button"
              className="saren-review-nav-btn"
              onClick={() => cardSwapRef.current?.next()}
              aria-label="Next review"
            >
              &rarr;
            </button>
            <span className="saren-review-counter">
              {String(activeIndex + 1).padStart(2, '0')} /{' '}
              {String(REVIEWS_DATA.length).padStart(2, '0')}
            </span>
          </div>
        </div>

        {/* Right: Interactive 3D CardSwap Stack */}
        <div className="saren-reviews-right">
          <div className="saren-reviews-stage">
            <CardSwap
              ref={cardSwapRef}
              theme="light"
              width={isMobile ? 286 : 440}
              height={isMobile ? 236 : 300}
              cardDistance={isMobile ? 18 : 50}
              verticalDistance={isMobile ? 22 : 56}
              depth={isMobile ? 42 : 80}
              skewAmount={isMobile ? 3 : 5}
              visibleCards={isMobile ? 3 : 4}
              cardRadius={isMobile ? 18 : 22}
              delay={2800}
              speed={1}
              bounce={0.35}
              parallax={0}
              hoverSpread={0}
              dim={0.45}
              autoplay
              pauseOnHover
              draggable
              onChange={setActiveIndex}
            >
              {REVIEWS_DATA.map((review) => (
                <Card key={review.id} customClass="saren-review-card">
                  <div className="saren-review-card-inner">
                    <span className="saren-review-top-bar" aria-hidden="true" />
                    <span className="saren-review-quote-mark" aria-hidden="true">
                      &ldquo;
                    </span>

                    <div className="saren-review-card-top">
                      <span className="saren-review-badge">
                        <span className="saren-review-badge-dot" aria-hidden="true" />
                        {review.role}
                      </span>
                      <span
                        className="saren-review-stars"
                        aria-label={`${review.rating} out of 5 stars`}
                      >
                        {'★'.repeat(review.rating)}
                      </span>
                    </div>

                    <p className="saren-review-quote">
                      {review.quote}
                    </p>

                    <div className="saren-review-author">
                      <span className="saren-review-avatar" aria-hidden="true">
                        {review.number}
                      </span>
                      <div className="saren-review-author-info">
                        <p className="saren-review-name">{review.clientName}</p>
                        <p className="saren-review-meta">Verified Client</p>
                      </div>
                      <span className="saren-review-verified" aria-hidden="true">
                        &#10003;
                      </span>
                    </div>
                  </div>
                </Card>
              ))}
            </CardSwap>
          </div>
        </div>
      </div>
    </section>
  );
}

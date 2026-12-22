import { useEffect, useRef, useState } from 'react';
import CardSwap, { Card } from './CardSwap';
import { cachedApiGet, getCachedEndpointData } from '../../utils/siteContent';
import { REVIEWS_DATA } from './reviewsData';
import './Reviews.css';

function mapReviews(list) {
  return list.map((item, idx) => ({
    id: `api-review-${item.id}`,
    number: String(idx + 1).padStart(2, '0'),
    clientName: item.client_name,
    role: item.role,
    rating: Math.min(5, Math.max(1, Number(item.rating) || 5)),
    quote: item.quote,
  }));
}

export default function Reviews() {
  const cardSwapRef = useRef(null);
  const [reviews, setReviews] = useState(() => {
    const cached = getCachedEndpointData('/reviews/');
    const list = Array.isArray(cached) ? cached : cached?.results || [];
    return list.length > 0 ? mapReviews(list) : REVIEWS_DATA;
  });
  const [activeIndex, setActiveIndex] = useState(0);
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(max-width: 639px)').matches
      : false
  );

  useEffect(() => {
    let active = true;
    cachedApiGet('/reviews/')
      .then((data) => {
        const list = Array.isArray(data) ? data : data?.results || [];
        if (active && list.length > 0) {
          setReviews(mapReviews(list));
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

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
              {String(reviews.length).padStart(2, '0')}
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
              {reviews.map((review) => (
                <Card key={review.id} customClass="saren-review-card">
                  <div className="saren-review-card-inner">
                    <div className="saren-review-card-top">
                      <span
                        className="saren-review-stars"
                        aria-label={`${review.rating} out of 5 stars`}
                      >
                        {'★'.repeat(review.rating)}
                      </span>
                      <span className="saren-review-project-tag">
                        {review.role}
                      </span>
                    </div>

                    <p className="saren-review-quote">
                      &ldquo;{review.quote}&rdquo;
                    </p>

                    <div className="saren-review-author">
                      <span className="saren-review-avatar" aria-hidden="true">
                        {review.number}
                      </span>
                      <div className="saren-review-author-info">
                        <p className="saren-review-name">{review.clientName}</p>
                        <p className="saren-review-meta">Verified Client</p>
                      </div>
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

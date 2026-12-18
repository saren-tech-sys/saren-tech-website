import { useRef, useState } from 'react';
import CardSwap, { Card } from './CardSwap';
import { REVIEWS_DATA } from './reviewsData';
import './Reviews.css';

export default function Reviews() {
  const cardSwapRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section
      className="saren-reviews-section"
      id="reviews"
      aria-label="Client Reviews"
    >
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
              width={440}
              height={300}
              cardDistance={50}
              verticalDistance={56}
              depth={80}
              skewAmount={5}
              visibleCards={4}
              cardRadius={22}
              delay={2800}
              speed={1}
              bounce={0.35}
              parallax={0.45}
              hoverSpread={0.12}
              dim={0.45}
              autoplay
              pauseOnHover={false}
              draggable
              onChange={setActiveIndex}
            >
              {REVIEWS_DATA.map((review) => (
                <Card key={review.id} customClass="saren-review-card">
                  <div className="saren-review-card-inner">
                    <div className="saren-review-card-top">
                      <span className="saren-review-badge">{review.role}</span>
                      <span
                        className="saren-review-stars"
                        aria-label={`${review.rating} out of 5 stars`}
                      >
                        {'★'.repeat(review.rating)}
                      </span>
                    </div>

                    <p className="saren-review-quote">
                      &ldquo;{review.quote}&rdquo;
                    </p>

                    <div className="saren-review-author">
                      <span className="saren-review-avatar" aria-hidden="true">
                        {review.number}
                      </span>
                      <div>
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

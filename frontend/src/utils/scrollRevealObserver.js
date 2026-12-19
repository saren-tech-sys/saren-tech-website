const REVEAL_RULES = [
  {
    selector:
      '.saren-why-header, .saren-team-header, .saren-reviews-header, .saren-faq-header, .about-section-head, .about-pillars-head, .services-process-header, .services-page-models-header, .contact-form-head, .contact-next-header, .about-closing-inner, .services-page-cta-inner, .projects-page-cta-inner',
    effect: 'clip-up',
    stagger: false,
  },
  {
    selector:
      '.saren-faq-item, .about-bento-card, .about-pillar-col, .services-process-card, .services-page-card, .services-engage-row, .contact-next-step, .saren-service-card',
    effect: 'tilt-up',
    stagger: true,
  },
  {
    selector: '.saren-why-card',
    effect: (idx) => (idx % 2 === 0 ? 'slide-left' : 'slide-right'),
    stagger: true,
  },
  {
    selector: '.about-directory-list, .contact-form-card',
    effect: 'slide-left',
    stagger: false,
  },
  {
    selector: '.about-directory-spotlight, .contact-brand-card, .saren-reviews-stage',
    effect: 'zoom-pop',
    stagger: false,
  },
  {
    selector: '.services-hero-visual',
    effect: 'slide-right',
    stagger: false,
  },
];

export function initGlobalScrollReveal() {
  if (typeof window === 'undefined') return () => {};

  const prefersReducedMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  ).matches;

  const observed = new WeakSet();

  const revealElement = (el, delayMs = 0) => {
    requestAnimationFrame(() => {
      el.classList.add('is-revealed');
    });

    const cleanupDelay = delayMs + 1080;
    window.setTimeout(() => {
      el.classList.remove('sr-item', 'is-revealed');
      el.removeAttribute('data-sr');
      el.style.removeProperty('--sr-delay');
    }, cleanupDelay);
  };

  const intersectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        intersectionObserver.unobserve(el);
        const delayMs = parseInt(el.style.getPropertyValue('--sr-delay') || '0', 10) || 0;
        revealElement(el, delayMs);
      });
    },
    {
      threshold: 0.14,
      rootMargin: '0px 0px -10% 0px',
    }
  );

  const scanAndBind = () => {
    REVEAL_RULES.forEach(({ selector, effect, stagger }) => {
      const nodes = document.querySelectorAll(selector);
      nodes.forEach((el, idx) => {
        if (observed.has(el)) return;
        observed.add(el);

        if (prefersReducedMotion) return;

        const delay = stagger ? (idx % 4) * 110 : 0;

        el.classList.add('sr-item');
        el.setAttribute(
          'data-sr',
          typeof effect === 'function' ? effect(idx) : effect
        );

        if (stagger) {
          el.style.setProperty('--sr-delay', `${delay}ms`);
        }

        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.9 && rect.bottom > 0) {
          // Wait one frame so initial opacity: 0 is painted before smoothly revealing
          requestAnimationFrame(() => revealElement(el, delay));
        } else {
          intersectionObserver.observe(el);
        }
      });
    });
  };

  scanAndBind();

  let rafPending = false;
  const mutationObserver = new MutationObserver(() => {
    if (rafPending) return;
    rafPending = true;
    requestAnimationFrame(() => {
      rafPending = false;
      scanAndBind();
    });
  });

  mutationObserver.observe(document.body, {
    childList: true,
    subtree: true,
  });

  return () => {
    mutationObserver.disconnect();
    intersectionObserver.disconnect();
  };
}

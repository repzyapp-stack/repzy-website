import React from 'react';

const HERO_PHONES = [
  {
    src: 'screens/green-grid.webp',
    alt: 'Repzy workout activity heatmap and volume stats',
    slotClass: 'hero-phone-slot--left',
  },
  {
    src: 'screens/green-main-on.webp',
    alt: 'Repzy active workout session and weekly activity rings',
    slotClass: 'hero-phone-slot--center',
  },
  {
    src: 'screens/lockscreen.webp',
    alt: 'Repzy Live Activity lockscreen workout logging',
    slotClass: 'hero-phone-slot--right',
  },
];

const Hero = ({ onNavigate }) => {
  return (
    <section className="hero-section" id="home">
      <div className="container hero-container">
        <div className="hero-content">
          <h1 className="hero-title animate-fade-in-up delay-100">
            <span>Actionable Insights.</span>
            <span className="hero-title-muted">Effortless Logging.</span>
            <span>
              Seamless{' '}
              <span className="hero-highlight">
                Progress.
                <svg
                  className="hero-underline-svg"
                  viewBox="0 0 240 16"
                  fill="none"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  <path
                    d="M3 11.5C68 3.5 162 2.5 237 9.5"
                    stroke="currentColor"
                    strokeWidth="4.5"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </span>
          </h1>

          <p className="hero-description animate-fade-in-up delay-200">
            REPZY is the AI-powered workout tracker built for distraction-free training — seamless logging, meaningful insights, and complete clarity on your performance.
          </p>

          <div className="hero-actions animate-fade-in-up delay-200">
            <button
              className="btn btn-primary hero-cta-btn"
              onClick={() => onNavigate('waitlist')}
            >
              Join Waitlist
            </button>
          </div>
        </div>

        <div className="hero-trio-stage animate-fade-in-up delay-300">
          <div className="hero-stage-glow" aria-hidden="true" />
          <div className="hero-trio-row">
            {HERO_PHONES.map((phone) => (
              <div key={phone.slotClass} className={`hero-phone-slot ${phone.slotClass}`}>
                <div className="image-based-mockup hero-phone-mockup">
                  <img
                    src={`${import.meta.env.BASE_URL}iphone-frame.webp`}
                    alt=""
                    aria-hidden="true"
                    className="mockup-frame"
                    decoding="async"
                    onContextMenu={(e) => e.preventDefault()}
                    onDragStart={(e) => e.preventDefault()}
                  />
                  <img
                    src={`${import.meta.env.BASE_URL}${phone.src}`}
                    alt={phone.alt}
                    className="mockup-screen"
                    decoding="async"
                    onContextMenu={(e) => e.preventDefault()}
                    onDragStart={(e) => e.preventDefault()}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;

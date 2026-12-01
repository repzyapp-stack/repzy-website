import React from 'react';

const WaitlistBanner = ({ onNavigate }) => {
  return (
    <section className="cta-banner-section" aria-labelledby="waitlist-banner-title">
      <div className="container">
        <div className="cta-banner-card">
          <div className="cta-banner-left">
            <img
              src={`${import.meta.env.BASE_URL}favicon.png`}
              alt="Repzy iOS App Icon"
              className="cta-banner-icon"
              loading="lazy"
              decoding="async"
            />
            <div className="cta-banner-copy">
              <span className="section-label">BECOME FOUNDING MEMBER</span>
              <h2 id="waitlist-banner-title">Join the Repzy Waitlist.</h2>
              <p>
                Be the first to know when we launch and secure early-bird access.
              </p>
            </div>
          </div>
          <div className="cta-banner-actions">
            <button
              type="button"
              className="btn btn-primary cta-banner-btn"
              onClick={() => onNavigate('waitlist')}
            >
              Join Waitlist
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WaitlistBanner;

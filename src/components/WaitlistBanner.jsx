import React from 'react';
import AppStoreBadge from './AppStoreBadge';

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
              <span className="section-label">NOW AVAILABLE ON IOS</span>
              <h2 id="waitlist-banner-title">Download Repzy on the App Store.</h2>
              <p>
                Track your workouts smarter with the fastest, cleanest gym log built for serious lifters.
              </p>
            </div>
          </div>
          <div className="cta-banner-actions">
            <AppStoreBadge className="banner-app-store-badge" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default WaitlistBanner;

import React from 'react';

export const APP_STORE_URL =
  'https://apps.apple.com/us/app/repzy-gym-log-workout-tracker/id6813625743?itscg=30200&itsct=apps_box_badge&mttnsubad=6813625743';

const APP_STORE_BADGE_SRC =
  'https://toolbox.marketingtools.apple.com/api/v2/badges/download-on-the-app-store/black/en-us?releaseDate=1796860800';

const AppStoreBadge = ({ width, height, className = '', style = {} }) => {
  const imgStyle = {
    verticalAlign: 'middle',
    objectFit: 'contain',
    ...(width ? { width: `${width}px` } : {}),
    ...(height ? { height: `${height}px` } : {}),
  };

  return (
    <a
      href={APP_STORE_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
      style={{ display: 'inline-block', ...style }}
      aria-label="Download Repzy on the App Store"
    >
      <img
        src={APP_STORE_BADGE_SRC}
        alt="Download on the App Store"
        className="app-store-badge-img"
        style={imgStyle}
      />
    </a>
  );
};

export default AppStoreBadge;

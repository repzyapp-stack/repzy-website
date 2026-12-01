import React, { useState, useEffect, useRef } from 'react';

const FEATURE_SECTIONS = [
  {
    id: 'logging-flow',
    reversed: false,
    eyebrow: '01 · ZERO FRICTION',
    titleLead: 'Fast & Frictionless',
    titleAccent: 'Logging',
    lead: 'Effortless set tracking, automatic rest timers, and built-in exercise guides to keep your gym flow uninterrupted.',
    items: [
      {
        id: 'lockscreen-logging',
        num: '01',
        tag: 'LOCKSCREEN & IN-APP',
        icon: 'bolt',
        title: 'Lockscreen & in-app logging',
        description:
          'Log sets cleanly inside the app or directly from your lock screen with Live Activity quick-set controls.',
        image: 'screens/green-exdetails-fixed.webp',
        hoverImage: 'screens/lockscreen.webp',
        hoverHint: 'Hover or tap phone to view lockscreen',
        alt: 'Repzy in-app exercise logging screen',
        hoverAlt: 'Repzy Live Activity lockscreen workout logging screen',
      },
      {
        id: 'animated-exercises',
        num: '02',
        tag: '1,000+ EXERCISES',
        icon: 'dumbbell',
        title: '1,000+ animated exercises',
        description:
          'Browse a built-in library of 1,000+ exercises with clear visual demonstrations, or add custom movements in seconds.',
        image: 'screens/exerciselist.webp',
        hoverImage: 'screens/workoutvideos.webp',
        hoverHint: 'Hover or tap phone to view exercise guide',
        alt: 'Repzy 1,000+ exercise library with visual movement guides',
        hoverAlt: 'Repzy animated exercise instructions and demonstration view',
      },
      {
        id: 'minimalist-design',
        num: '03',
        tag: 'MINIMALIST INTERFACE',
        icon: 'layout',
        title: 'Sleek minimalist design',
        description:
          'Focus cleanly on your lifts with a distraction-free logging interface, automatic rest timers, and instant set controls.',
        image: 'screens/green-main.webp',
        alt: 'Repzy main workout dashboard interface screen',
      },
    ],
  },
  {
    id: 'training-recovery',
    reversed: true,
    eyebrow: '02 · ACTIONABLE INSIGHTS',
    titleLead: 'Clear & Actionable',
    titleAccent: 'Insights',
    lead: 'From AI performance scores to recovery analytics, get visual clarity on when to push and when to recover.',
    items: [
      {
        id: 'muscle-recovery',
        num: '01',
        tag: 'MUSCLE RECOVERY',
        icon: 'recovery',
        title: 'Muscle recovery',
        description:
          'Monitor fatigue levels in real time alongside consistency, volume, and intensity to prevent overtraining.',
        image: 'screens/musclerecovery.webp',
        alt: 'Repzy muscle recovery breakdown screen',
      },
      {
        id: 'progression-tracking',
        num: '02',
        tag: 'PROGRESSION TRACKING',
        icon: 'chart',
        title: 'Progression tracking',
        description:
          'Watch your working weights, total lifted volume, and personal records climb session by session.',
        image: 'screens/feature-3.webp',
        alt: 'Repzy session volume and personal record analytics screen',
      },
      {
        id: 'muscle-heatmap',
        num: '03',
        tag: 'MUSCLE HEATMAP',
        icon: 'radar',
        title: 'Muscle heatmap',
        description:
          'Instantly visualize training balance and engagement across every muscle group with Front & Back heat maps.',
        image: 'screens/muscleheatmap.webp',
        alt: 'Repzy anatomical muscle balance heatmap screen',
      },
      {
        id: 'body-metrics-tools',
        num: '04',
        tag: 'METRICS & TOOLS',
        icon: 'calculator',
        title: 'Body metrics & complete fitness tools',
        description:
          'Track bodyweight and measurements alongside built-in BMR, Macro, Body Fat, and 1RM calculators plus a workout stopwatch.',
        image: 'screens/fitnesstools.webp',
        alt: 'Repzy body metrics and complete fitness calculators screen',
      },
    ],
  },
  {
    id: 'built-for-you',
    reversed: false,
    eyebrow: '03 · BUILT FOR YOU',
    titleLead: 'Built for',
    titleAccent: 'your needs.',
    lead: 'From color customization to routine suggestions, everything is designed to give you a personalized experience.',
    items: [
      {
        id: 'theme-colors',
        num: '01',
        tag: 'THEME COLORS',
        icon: 'palette',
        title: 'Theme colors',
        description:
          'Personalize the interface with signature accent themes including Repzy Lime, Cherry Pink, Classic Orange, and Purplish Blue.',
        image: 'screens/themecolors.webp',
        alt: 'Repzy appearance and custom accent theme color selector screen',
      },
      {
        id: 'personalized-splits',
        num: '02',
        tag: 'PERSONALIZED SPLITS',
        icon: 'sliders',
        title: 'Personalized splits',
        description:
          'Follow science-based splits like Push Pull Legs and Upper/Lower, or tailor routines to your schedule and goals.',
        image: 'screens/splitsandroutines.webp',
        alt: 'Repzy science-based splits and personalized routines screen',
      },
      {
        id: 'privacy-first',
        num: '03',
        tag: 'PRIVACY-FIRST',
        icon: 'shield',
        title: 'Privacy-first experience',
        description:
          'Review your entire yearly training consistency grid while your workout data stays private and on-device.',
        image: 'screens/green-grid.webp',
        alt: 'Repzy privacy-first yearly workout consistency grid screen',
      },
    ],
  },
];

const useInView = (threshold = 0.04) => {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    if (typeof IntersectionObserver === 'undefined') {
      setIsVisible(true);
      return undefined;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(el);
        }
      },
      { threshold, rootMargin: '80px 0px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);

  return [ref, isVisible];
};

const FadeIn = ({ children, className = '', style = {} }) => {
  const [ref, isVisible] = useInView(0.04);
  return (
    <div
      ref={ref}
      className={`scroll-fade ${isVisible ? 'is-visible' : ''} ${className}`}
      style={style}
    >
      {children}
    </div>
  );
};

const PhoneBezel = ({ slides, activeId, prevId, shouldAnimate, className = '' }) => {
  const [isHoverPreview, setIsHoverPreview] = useState(false);
  const activeSlide = slides.find((slide) => slide.id === activeId) || slides[0];
  const prevSlide = prevId && prevId !== activeId
    ? slides.find((slide) => slide.id === prevId)
    : null;
  const hasHoverPreview = Boolean(activeSlide.hoverImage);

  useEffect(() => {
    setIsHoverPreview(false);
  }, [activeId]);

  return (
    <div
      className={`image-based-mockup ${hasHoverPreview ? 'is-interactive' : ''} ${className}`}
      role={hasHoverPreview ? 'button' : undefined}
      tabIndex={hasHoverPreview ? 0 : undefined}
      aria-pressed={hasHoverPreview ? isHoverPreview : undefined}
      aria-label={hasHoverPreview ? activeSlide.hoverHint || 'Toggle phone screen preview' : undefined}
      onPointerEnter={(e) => {
        if (hasHoverPreview && e.pointerType === 'mouse') setIsHoverPreview(true);
      }}
      onPointerLeave={(e) => {
        if (hasHoverPreview && e.pointerType === 'mouse') setIsHoverPreview(false);
      }}
      onClick={() => hasHoverPreview && setIsHoverPreview((prev) => !prev)}
      onKeyDown={(e) => {
        if (hasHoverPreview && (e.key === 'Enter' || e.key === ' ')) {
          e.preventDefault();
          setIsHoverPreview((prev) => !prev);
        }
      }}
    >
      <img
        src={`${import.meta.env.BASE_URL}iphone-frame.webp`}
        alt=""
        aria-hidden="true"
        className="mockup-frame"
        loading="lazy"
        decoding="async"
        onContextMenu={(e) => e.preventDefault()}
        onDragStart={(e) => e.preventDefault()}
      />
      <div className="mockup-screen mockup-screen-stack">
        {prevSlide && (
          <img
            key={`prev-${prevSlide.id}`}
            src={`${import.meta.env.BASE_URL}${prevSlide.image}`}
            alt=""
            aria-hidden="true"
            className="switcher-slide-img switcher-slide-img--underlay"
            decoding="async"
            onContextMenu={(e) => e.preventDefault()}
            onDragStart={(e) => e.preventDefault()}
          />
        )}
        <img
          key={activeSlide.id}
          src={`${import.meta.env.BASE_URL}${activeSlide.image}`}
          alt={activeSlide.alt}
          className={`switcher-slide-img is-active${shouldAnimate ? ' switcher-slide-img--entering' : ''}`}
          loading="lazy"
          decoding="async"
          onContextMenu={(e) => e.preventDefault()}
          onDragStart={(e) => e.preventDefault()}
        />
        {hasHoverPreview && (
          <img
            key={`hover-${activeSlide.id}`}
            src={`${import.meta.env.BASE_URL}${activeSlide.hoverImage}`}
            alt={activeSlide.hoverAlt || activeSlide.alt}
            aria-hidden={!isHoverPreview}
            className={`switcher-slide-img switcher-slide-hover${isHoverPreview ? ' is-visible' : ''}`}
            loading="lazy"
            decoding="async"
            onContextMenu={(e) => e.preventDefault()}
            onDragStart={(e) => e.preventDefault()}
          />
        )}
      </div>
    </div>
  );
};

const TabIcon = ({ name }) => {
  const props = {
    width: 17,
    height: 17,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 2,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
  };

  if (name === 'bolt') {
    return (
      <svg {...props}>
        <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
      </svg>
    );
  }
  if (name === 'timer') {
    return (
      <svg {...props}>
        <circle cx="12" cy="13" r="8" />
        <path d="M12 9v4l2.5 1.5" />
        <path d="M9 2h6" />
      </svg>
    );
  }
  if (name === 'dumbbell') {
    return (
      <svg {...props}>
        <path d="M14.4 14.4 9.6 9.6" />
        <path d="M18.657 21.485a2 2 0 1 1-2.829-2.828l1.767-1.768a2 2 0 1 1 2.829 2.829z" />
        <path d="m21.5 21.5-1.4-1.4" />
        <path d="M3.9 3.9 2.5 2.5" />
        <path d="M6.404 12.768a2 2 0 1 1-2.829-2.829l1.768-1.767a2 2 0 1 1-2.828-2.829l2.828-2.828a2 2 0 1 1 2.829 2.828l1.767-1.768a2 2 0 1 1 2.829 2.829z" />
      </svg>
    );
  }
  if (name === 'play') {
    return (
      <svg {...props}>
        <circle cx="12" cy="12" r="10" />
        <polygon points="10 8 16 12 10 16 10 8" />
      </svg>
    );
  }
  if (name === 'recovery') {
    return (
      <svg {...props}>
        <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
      </svg>
    );
  }
  if (name === 'flask') {
    return (
      <svg {...props}>
        <path d="M10 2v7.31" />
        <path d="M14 9.3V1.99" />
        <path d="M8.5 2h7" />
        <path d="M14 9.3a6.5 6.5 0 1 1-4 0" />
        <path d="M5.52 16h12.96" />
      </svg>
    );
  }
  if (name === 'sliders') {
    return (
      <svg {...props}>
        <line x1="4" y1="21" x2="4" y2="14" />
        <line x1="4" y1="10" x2="4" y2="3" />
        <line x1="12" y1="21" x2="12" y2="12" />
        <line x1="12" y1="8" x2="12" y2="3" />
        <line x1="20" y1="21" x2="20" y2="16" />
        <line x1="20" y1="12" x2="20" y2="3" />
        <line x1="1" y1="14" x2="7" y2="14" />
        <line x1="9" y1="8" x2="15" y2="8" />
        <line x1="17" y1="16" x2="23" y2="16" />
      </svg>
    );
  }
  if (name === 'chart') {
    return (
      <svg {...props}>
        <path d="M3 3v18h18" />
        <path d="m19 9-5 5-4-4-3 3" />
      </svg>
    );
  }
  if (name === 'metrics') {
    return (
      <svg {...props}>
        <path d="M21 6H3" />
        <path d="M10 12H3" />
        <path d="M10 18H3" />
        <circle cx="17" cy="15" r="4" />
        <path d="M17 13v2l1.5 1" />
      </svg>
    );
  }
  if (name === 'radar') {
    return (
      <svg {...props}>
        <polygon points="12 2 20 7 20 17 12 22 4 17 4 7 12 2" />
        <polygon points="12 7 16 9.5 16 14.5 12 17 8 14.5 8 9.5 12 7" />
      </svg>
    );
  }
  if (name === 'calculator') {
    return (
      <svg {...props}>
        <rect x="4" y="2" width="16" height="20" rx="2" />
        <line x1="8" y1="6" x2="16" y2="6" />
        <line x1="8" y1="10" x2="8" y2="10.01" />
        <line x1="12" y1="10" x2="12" y2="10.01" />
        <line x1="16" y1="10" x2="16" y2="10.01" />
        <line x1="8" y1="14" x2="8" y2="14.01" />
        <line x1="12" y1="14" x2="12" y2="14.01" />
        <line x1="16" y1="14" x2="16" y2="14.01" />
        <line x1="8" y1="18" x2="16" y2="18" />
      </svg>
    );
  }
  if (name === 'layout') {
    return (
      <svg {...props}>
        <rect x="3" y="3" width="18" height="18" rx="4" />
        <line x1="3" y1="9" x2="21" y2="9" />
      </svg>
    );
  }
  if (name === 'palette') {
    return (
      <svg {...props}>
        <circle cx="13.5" cy="6.5" r=".5" fill="currentColor" />
        <circle cx="17.5" cy="10.5" r=".5" fill="currentColor" />
        <circle cx="8.5" cy="7.5" r=".5" fill="currentColor" />
        <circle cx="6.5" cy="12.5" r=".5" fill="currentColor" />
        <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z" />
      </svg>
    );
  }
  return (
    <svg {...props}>
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    </svg>
  );
};

const FeatureSwitcherSection = ({ section }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [prevId, setPrevId] = useState(null);
  const [hasSwitched, setHasSwitched] = useState(false);
  const switchTimerRef = useRef(null);
  const preloadedRef = useRef(false);
  const activeItem = section.items[activeIndex];

  useEffect(() => () => {
    if (switchTimerRef.current) clearTimeout(switchTimerRef.current);
  }, []);

  const preloadSiblings = () => {
    if (preloadedRef.current || typeof Image === 'undefined') return;
    preloadedRef.current = true;
    section.items.forEach((item, idx) => {
      if (idx !== activeIndex) {
        const img = new Image();
        img.src = `${import.meta.env.BASE_URL}${item.image}`;
      }
      if (item.hoverImage) {
        const hoverImg = new Image();
        hoverImg.src = `${import.meta.env.BASE_URL}${item.hoverImage}`;
      }
    });
  };

  const handleSelect = (idx) => {
    if (idx === activeIndex) return;
    if (switchTimerRef.current) clearTimeout(switchTimerRef.current);
    setPrevId(activeItem.id);
    setHasSwitched(true);
    setActiveIndex(idx);
    switchTimerRef.current = setTimeout(() => {
      setPrevId(null);
      switchTimerRef.current = null;
    }, 380);
  };

  return (
    <FadeIn className={`feature-switcher ${section.reversed ? 'feature-switcher--reversed' : ''}`}>
      <div className="switcher-left">
        <span className="section-label">{section.eyebrow}</span>
        <h3 className="switcher-title">
          <span>{section.titleLead}</span>{' '}
          <span className="switcher-title-muted">{section.titleAccent}</span>
        </h3>
        <p className="switcher-lead">{section.lead}</p>

        <div
          className="switcher-accordion"
          role="tablist"
          aria-label={section.eyebrow}
          onMouseEnter={preloadSiblings}
          onFocus={preloadSiblings}
        >
          {section.items.map((item, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={`switcher-row ${isActive ? 'is-active' : ''}`}
                onClick={() => handleSelect(idx)}
              >
                <div className="switcher-row-head">
                  <span className="switcher-row-left">
                    <span className="switcher-row-icon" aria-hidden="true">
                      <TabIcon name={item.icon} />
                    </span>
                    <span className="switcher-row-title">{item.title}</span>
                  </span>
                  <span className="switcher-row-arrow" aria-hidden="true">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="5" y1="12" x2="19" y2="12" />
                      <polyline points="12 5 19 12 12 19" />
                    </svg>
                  </span>
                </div>

                <div className="switcher-row-collapse" aria-hidden={!isActive}>
                  <div className="switcher-row-collapse-inner">
                    <p className="switcher-row-desc">{item.description}</p>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      <div className="switcher-right">
        <PhoneBezel
          slides={section.items}
          activeId={activeItem.id}
          prevId={prevId}
          shouldAnimate={hasSwitched}
          className="switcher-phone"
        />
        <div className="switcher-counter">
          <span className="switcher-counter-current">{activeItem.num}</span>
          <span className="switcher-counter-divider">
            / {String(section.items.length).padStart(2, '0')}
          </span>
          <span className="switcher-counter-tag">{activeItem.tag}</span>
        </div>
        {activeItem.hoverImage && (
          <p className="switcher-hover-hint">
            {activeItem.hoverHint || 'Hover phone to preview'}
          </p>
        )}
      </div>
    </FadeIn>
  );
};

const TAPE_ITEMS = Array.from({ length: 28 }, (_, idx) => idx);

const TapeTrack = ({ logoSrc, reverse = false }) => (
  <div className={`tape-track ${reverse ? 'tape-track--reverse' : ''}`}>
    {[0, 1].map((group) => (
      <div key={group} className="tape-group">
        {TAPE_ITEMS.map((item) => (
          <span key={item} className="tape-logo-item">
            <img
              src={`${import.meta.env.BASE_URL}${logoSrc}`}
              alt=""
              aria-hidden="true"
              className="tape-logo-img"
              decoding="async"
            />
          </span>
        ))}
      </div>
    ))}
  </div>
);

const Features = () => {
  return (
    <section className="features-section" id="features">
      <div className="container">
        <FadeIn className="features-header">
          <span className="section-label">BUILT FOR TRAINING</span>
          <h2>
            <span>Packed with features to</span>
            <span className="features-header-accent">level up your training</span>
          </h2>
          <p>
            Everything you need to track your performance, understand your progress, and improve consistently, so every workout moves you closer to your goals.
          </p>
        </FadeIn>
      </div>

      <div className="tape-divider" aria-hidden="true">
        <div className="tape-band tape-band--back">
          <TapeTrack logoSrc="tape-logo.png" reverse />
        </div>
        <div className="tape-band tape-band--front">
          <TapeTrack logoSrc="tape-logo-dark.png" />
        </div>
      </div>

      <div className="container">
        <div className="switchers-stack">
          {FEATURE_SECTIONS.map((section) => (
            <FeatureSwitcherSection key={section.id} section={section} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;

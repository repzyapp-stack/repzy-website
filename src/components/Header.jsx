import React, { useState, useEffect } from 'react';
import AppStoreBadge, { APP_STORE_URL } from './AppStoreBadge';

const Header = ({ currentPage, onNavigate }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e, targetId) => {
    if (e) e.preventDefault();
    setMenuOpen(false);
    
    if (targetId === 'waitlist') {
      onNavigate('waitlist');
      return;
    }

    if (currentPage !== 'home') {
      onNavigate('home');
      setTimeout(() => {
        const target = document.getElementById(targetId);
        if (target) {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 100);
    } else {
      const target = document.getElementById(targetId);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  };

  return (
    <div className="site-header-slot">
      <header className={`glass-nav${isScrolled ? ' glass-nav--scrolled' : ''}`}>
      <div className="container header-container">
        <a 
          href="/" 
          className="logo header-logo" 
          onClick={(e) => { e.preventDefault(); onNavigate('home'); }}
        >
          <img src={`${import.meta.env.BASE_URL}favicon.png`} alt="Repzy App Icon" className="header-logo-img" />
          <div className="header-logo-text">REPZY</div>
        </a>
        
        <nav className="nav-links" aria-label="Primary">
          <a href="#home" onClick={(e) => handleNavClick(e, 'home')}>Home</a>
          <a href="#features" onClick={(e) => handleNavClick(e, 'features')}>Features</a>
          <a href={APP_STORE_URL} target="_blank" rel="noopener noreferrer">Download</a>
        </nav>
        
        <div className="header-actions">
           <AppStoreBadge
             width={114}
             height={38}
             className="desktop-waitlist-btn"
             style={{ padding: 0, background: 'transparent', border: 'none', lineHeight: 0 }}
           />
           
           <button 
             className="mobile-menu-toggle" 
             onClick={() => setMenuOpen(!menuOpen)}
             aria-label="Toggle Menu"
             aria-expanded={menuOpen}
           >
             <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
               {menuOpen ? (
                 <>
                   <line x1="18" y1="6" x2="6" y2="18"></line>
                   <line x1="6" y1="6" x2="18" y2="18"></line>
                 </>
               ) : (
                 <>
                   <line x1="3" y1="12" x2="21" y2="12"></line>
                   <line x1="3" y1="6" x2="21" y2="6"></line>
                   <line x1="3" y1="18" x2="21" y2="18"></line>
                 </>
               )}
             </svg>
           </button>
        </div>
      </div>

      {menuOpen && (
        <div className="mobile-dropdown-menu animate-fade-in">
          <a href="#home" onClick={(e) => handleNavClick(e, 'home')}>Home</a>
          <a href="#features" onClick={(e) => handleNavClick(e, 'features')}>Features</a>
          <a href={APP_STORE_URL} target="_blank" rel="noopener noreferrer" onClick={() => setMenuOpen(false)}>Download</a>
        </div>
      )}
      </header>
    </div>
  );
};

export default Header;

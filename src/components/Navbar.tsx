import React, { useState } from 'react';
import { PageRoute, PUBLIC_NAV_ITEMS } from '../data/portfolioData';

interface NavbarProps {
  currentRoute: PageRoute;
  onNavigate: (path: PageRoute) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentRoute, onNavigate }) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = (path: PageRoute) => {
    setMobileOpen(false);
    onNavigate(path);
  };

  return (
    <header className="site-header">
      <div className="top-rule-bar site-navbar">
        <button type="button" className="brand-home-btn" onClick={() => handleLinkClick('/')}>
          LEVEL21 <span className="brand-sub">AGENCY</span>
        </button>

        <nav className="desktop-nav" aria-label="Primary navigation">
          {PUBLIC_NAV_ITEMS.map((item) => (
            <button
              key={item.path}
              type="button"
              className={`nav-link-btn ${currentRoute === item.path ? 'is-active' : ''}`}
              onClick={() => handleLinkClick(item.path)}
            >
              {item.label}
            </button>
          ))}
        </nav>

        <div className="navbar-actions">
          <button
            type="button"
            className="mobile-menu-btn"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label="Toggle navigation menu"
          >
            {mobileOpen ? 'CLOSE' : 'MENU'}
          </button>
          <button
            type="button"
            className="brief-trigger-btn"
            onClick={() => handleLinkClick('/contact')}
          >
            START A PROJECT →
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav className="mobile-nav-drawer" aria-label="Mobile navigation">
          {PUBLIC_NAV_ITEMS.map((item) => (
            <button
              key={item.path}
              type="button"
              className={`mobile-nav-link ${currentRoute === item.path ? 'is-active' : ''}`}
              onClick={() => handleLinkClick(item.path)}
            >
              <span>{item.label}</span>
              <span>→</span>
            </button>
          ))}
        </nav>
      )}
    </header>
  );
};

import React, { useCallback, useEffect, useState } from 'react';
import { PageRoute, PUBLIC_NAV_ITEMS } from './data/portfolioData';
import { Navbar } from './components/Navbar';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ServicesPage } from './pages/ServicesPage';
import { PortfolioPage } from './pages/PortfolioPage';
import { ContactPage } from './pages/ContactPage';
import { EventsPage } from './pages/EventsPage';
import { useScrollReveal } from './hooks/useScrollReveal';
import { CursorFollower, ScrollProgressBar } from './components/InteractiveEffects';

function normalizePath(pathname: string): PageRoute {
  const clean = pathname.replace(/\/+$/, '') || '/';
  if (
    clean === '/' ||
    clean === '/about' ||
    clean === '/services' ||
    clean === '/portfolio' ||
    clean === '/contact' ||
    clean === '/events'
  ) {
    return clean;
  }
  return '/';
}

export const App: React.FC = () => {
  const [currentRoute, setCurrentRoute] = useState<PageRoute>(() =>
    normalizePath(window.location.pathname)
  );
  const [contactPillar, setContactPillar] = useState<string | undefined>(undefined);
  const [transitionKey, setTransitionKey] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);

  useScrollReveal(`${currentRoute}-${transitionKey}`);

  const navigate = useCallback((path: PageRoute) => {
    const normalized = normalizePath(path);
    if (normalized === currentRoute) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    setIsTransitioning(true);
    window.setTimeout(() => {
      if (window.location.pathname !== normalized) {
        window.history.pushState({}, '', normalized);
      }
      setCurrentRoute(normalized);
      setTransitionKey((k) => k + 1);
      window.scrollTo({ top: 0 });
      window.setTimeout(() => setIsTransitioning(false), 320);
    }, 180);
  }, [currentRoute]);

  const requestService = useCallback(
    (pillar: string) => {
      setContactPillar(pillar);
      navigate('/contact');
    },
    [navigate]
  );

  useEffect(() => {
    const onPopState = () => {
      setCurrentRoute(normalizePath(window.location.pathname));
      setTransitionKey((k) => k + 1);
      window.scrollTo({ top: 0 });
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const renderPage = () => {
    switch (currentRoute) {
      case '/about':
        return <AboutPage onNavigate={navigate} />;
      case '/services':
        return <ServicesPage onNavigate={navigate} onRequestService={requestService} />;
      case '/portfolio':
        return <PortfolioPage onRequestSimilar={requestService} />;
      case '/contact':
        return <ContactPage preselectedPillar={contactPillar} />;
      case '/events':
        return <EventsPage onNavigate={navigate} />;
      case '/':
      default:
        return <HomePage onNavigate={navigate} />;
    }
  };

  return (
    <div className="l21-app">
      <ScrollProgressBar />
      <CursorFollower />
      <Navbar currentRoute={currentRoute} onNavigate={navigate} />

      {/* Editorial Page Transition Curtain */}
      <div
        className={`route-curtain ${isTransitioning ? 'is-active' : ''}`}
        aria-hidden="true"
      >
        <span className="curtain-mark">LEVEL21</span>
      </div>

      <main className="l21-main">
        <div key={transitionKey} className="page-transition-stage">
          {renderPage()}
        </div>

        <footer className="l21-footer">
          <div className="footer-brand">
            <strong>LEVEL21 AGENCY</strong> — [ MANIFESTO V.21 ] INTEGRATED BY DESIGN
          </div>
          <div className="footer-links">
            {PUBLIC_NAV_ITEMS.map((item) => (
              <button
                key={item.path}
                type="button"
                className={`footer-nav-link ${currentRoute === item.path ? 'is-active' : ''}`}
                onClick={() => navigate(item.path)}
              >
                {item.label}
              </button>
            ))}
          </div>
          <button
            type="button"
            className="footer-link-btn"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          >
            TOP ↑
          </button>
        </footer>
      </main>
    </div>
  );
};

export default App;

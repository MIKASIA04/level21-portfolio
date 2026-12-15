import React, { useState } from 'react';
import {
  PORTFOLIO_PROJECTS,
  PortfolioProject,
} from '../data/portfolioData';
import { ReachPuzzleIllustration, WebLabIllustration } from '../components/Illustrations';
import { TiltCard } from '../components/InteractiveEffects';

interface PortfolioPageProps {
  onRequestSimilar: (category: string) => void;
}

const CATEGORIES: Array<'ALL' | PortfolioProject['category']> = [
  'ALL',
  'BRAND',
  'WEB LAB',
  'CONTENT',
  'REACH',
  'AUTOMATION',
];

export const PortfolioPage: React.FC<PortfolioPageProps> = ({ onRequestSimilar }) => {
  const [filter, setFilter] = useState<'ALL' | PortfolioProject['category']>('ALL');
  const [activeProject, setActiveProject] = useState<PortfolioProject | null>(null);

  const visibleProjects =
    filter === 'ALL'
      ? PORTFOLIO_PROJECTS
      : PORTFOLIO_PROJECTS.filter((p) => p.category === filter);

  const mapCategoryToPillar = (cat: PortfolioProject['category']) => {
    if (cat === 'WEB LAB') return 'DIGITAL';
    return cat;
  };

  return (
    <div className="page-view page-portfolio">
      {/* PORTFOLIO HERO */}
      <section className="page-header-band">
        <div className="section-eyebrow">
          <span>PORTFOLIO</span>
          <span>SELECTED WORK &amp; SYSTEM BUILDS</span>
        </div>

        <div className="portfolio-hero-grid">
          <div>
            <h1 className="display-xl">
              WORK BUILT
              <br />
              TO BE
              <br />
              DISCOVERED.
            </h1>
            <p className="body-caps">
              CURATED CASE STUDIES SPANNING IDENTITY SYSTEMS, IN-HOUSE WEB LAB PLATFORMS,
              EDITORIAL PUBLISHING, REACH ENGINES, AND AUTOMATED WHATSAPP CONVERSION FLOWS.
            </p>
          </div>

          <div className="portfolio-hero-art">
            <ReachPuzzleIllustration />
          </div>
        </div>
      </section>

      {/* FILTERABLE CASE STUDIES */}
      <section className="content-band">
        <div className="portfolio-toolbar">
          <div className="filter-pills" role="tablist" aria-label="Filter projects by category">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={filter === cat}
                className={`filter-pill-btn ${filter === cat ? 'is-active' : ''}`}
                onClick={() => setFilter(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
          <span className="micro-label">
            SHOWING {visibleProjects.length} PROJECT{visibleProjects.length === 1 ? '' : 'S'}
          </span>
        </div>

        <div className="portfolio-grid" data-reveal="up">
          {visibleProjects.map((proj, idx) => (
            <TiltCard
              key={proj.id}
              className={`portfolio-card accent-${proj.accent}`}
              style={{ transitionDelay: `${idx * 55}ms` }}
            >
              <div className="portfolio-card-top">
                <span className="micro-chip">{proj.category}</span>
                <span className="micro-label">{proj.year}</span>
              </div>

              <div className="portfolio-card-body">
                <span className="portfolio-client">{proj.client}</span>
                <h2 className="heading-md">{proj.title}</h2>
                <p className="body-caps small">{proj.summary.toUpperCase()}</p>
              </div>

              <div className="portfolio-card-footer">
                <div className="chip-row">
                  {proj.metrics.map((m) => (
                    <span key={m} className="metric-tag">
                      {m.toUpperCase()}
                    </span>
                  ))}
                </div>
                <button
                  type="button"
                  className="inline-action-pill dark"
                  onClick={() => setActiveProject(proj)}
                >
                  OPEN CASE STUDY →
                </button>
              </div>
            </TiltCard>
          ))}
        </div>
      </section>

      {/* WEB LAB CLOSING SHOWCASE */}
      <section className="content-band portfolio-closing-band" data-reveal="up">
        <div className="weblab-hero">
          <span className="micro-label">WEB LAB — BUILT IN-HOUSE</span>
          <h2 className="heading-lg">WANT YOUR BRAND FEATURED NEXT?</h2>
          <p className="body-caps centered-copy">
            EVERY PROJECT STARTS WITH A STRATEGY SESSION AND ENDS WITH A MEASURABLE OPERATING
            SYSTEM.
          </p>
          <button
            type="button"
            className="white-pill-btn"
            onClick={() => onRequestSimilar('BRAND')}
          >
            <span className="pill-arrow">↘</span>
            <span className="pill-label">COMMISSION YOUR BUILD</span>
          </button>
        </div>
        <div className="weblab-art-wrap">
          <WebLabIllustration />
        </div>
      </section>

      {/* CASE STUDY DETAIL MODAL */}
      {activeProject && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-modal-title"
          onClick={() => setActiveProject(null)}
        >
          <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
            <div className="top-rule-bar modal-topbar">
              <span>{activeProject.client}</span>
              <span>{activeProject.category}</span>
              <button
                type="button"
                className="modal-close-btn"
                onClick={() => setActiveProject(null)}
              >
                CLOSE ✕
              </button>
            </div>

            <div className="case-modal-body">
              <h2 id="case-modal-title" className="heading-lg">
                {activeProject.title}
              </h2>
              <p className="body-caps">{activeProject.summary.toUpperCase()}</p>

              <div className="case-detail-grid">
                <div className="case-detail-box">
                  <span className="micro-label">THE CHALLENGE</span>
                  <p className="body-caps small">{activeProject.challenge.toUpperCase()}</p>
                </div>
                <div className="case-detail-box cream">
                  <span className="micro-label">THE LEVEL21 SYSTEM</span>
                  <p className="body-caps small">{activeProject.solution.toUpperCase()}</p>
                </div>
              </div>

              <div className="case-detail-meta">
                <div>
                  <span className="micro-label">DELIVERABLES</span>
                  <div className="chip-row">
                    {activeProject.deliverables.map((d) => (
                      <span key={d} className="micro-chip">
                        {d.toUpperCase()}
                      </span>
                    ))}
                  </div>
                </div>
                <div>
                  <span className="micro-label">OUTCOMES</span>
                  <div className="chip-row">
                    {activeProject.metrics.map((m) => (
                      <span key={m} className="metric-tag">
                        {m.toUpperCase()}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="modal-actions">
                <button
                  type="button"
                  className="pill-cta"
                  onClick={() => setActiveProject(null)}
                >
                  BACK TO PORTFOLIO
                </button>
                <button
                  type="button"
                  className="pill-cta solid"
                  onClick={() => {
                    const pillar = mapCategoryToPillar(activeProject.category);
                    setActiveProject(null);
                    onRequestSimilar(pillar);
                  }}
                >
                  BUILD SOMETHING SIMILAR →
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

import React, { useState } from 'react';
import {
  AUTOMATION_NODES,
  PageRoute,
  PUBLISHING_MODES,
  SEARCH_NODES,
  SERVICE_CATALOG,
} from '../data/portfolioData';
import {
  ArchitectureIllustration,
  AutomationIllustration,
  BrandJugglingIllustration,
  PaperAirplaneIllustration,
  SearchClockIllustration,
} from '../components/Illustrations';
import { TiltCard } from '../components/InteractiveEffects';

interface ServicesPageProps {
  onNavigate: (path: PageRoute) => void;
  onRequestService: (serviceKey: string) => void;
}

export const ServicesPage: React.FC<ServicesPageProps> = ({ onNavigate, onRequestService }) => {
  const [selectedServiceIdx, setSelectedServiceIdx] = useState(0);
  const [activePubModeIdx, setActivePubModeIdx] = useState(0);
  const [activeSearchIdx, setActiveSearchIdx] = useState(0);
  const [activeAutoIdx, setActiveAutoIdx] = useState(1);

  const currentService = SERVICE_CATALOG[selectedServiceIdx];

  return (
    <div className="page-view page-services">
      {/* SERVICES HERO */}
      <section className="page-header-band">
        <div className="section-eyebrow">
          <span>SERVICES</span>
          <span>WHAT LEVEL21 PROVIDES</span>
        </div>

        <div className="services-hero-grid">
          <div>
            <h1 className="display-xl">
              WHAT WE
              <br />
              BUILD &amp;
              <br />
              PROVIDE.
            </h1>
            <p className="body-caps">
              SIX INTEGRATED CAPABILITIES UNDER ONE ROOF — ENGINEERED TO POSITION YOUR BRAND,
              PUBLISH WITH AUTHORITY, CAPTURE SEARCH &amp; AI DISCOVERY, AUTOMATE CONVERSIONS, AND
              SHIP CUSTOM WEB PRODUCTS.
            </p>
            <div className="hero-cta-pair">
              <button
                type="button"
                className="inline-action-pill dark"
                onClick={() => onRequestService(currentService.key)}
              >
                REQUEST {currentService.key} →
              </button>
              <button
                type="button"
                className="inline-action-pill"
                onClick={() => onNavigate('/portfolio')}
              >
                SEE CASE STUDIES
              </button>
            </div>
          </div>

          <div className="services-hero-art">
            <ArchitectureIllustration
              activeBlock={selectedServiceIdx % 3}
              onSelectBlock={(b) => setSelectedServiceIdx(b)}
            />
          </div>
        </div>
      </section>

      {/* INTERACTIVE SERVICE CATALOG */}
      <section className="content-band">
        <div className="section-eyebrow">
          <span>SERVICE ARCHITECTURE</span>
          <span>SELECT A CAPABILITY TO INSPECT DELIVERABLES</span>
        </div>

        <div className="service-tabs-row" role="tablist" aria-label="Service categories">
          {SERVICE_CATALOG.map((svc, idx) => (
            <button
              key={svc.key}
              type="button"
              role="tab"
              aria-selected={selectedServiceIdx === idx}
              className={`service-tab-btn ${selectedServiceIdx === idx ? 'is-active' : ''}`}
              onClick={() => setSelectedServiceIdx(idx)}
            >
              {svc.key}
            </button>
          ))}
        </div>

        <div className="service-detail-panel" data-reveal="up">
          <div className="service-detail-main">
            <span className="micro-label">{currentService.tag}</span>
            <h2 className="heading-lg">{currentService.title}</h2>
            <p className="body-caps">{currentService.summary.toUpperCase()}</p>

            <div className="outcomes-row">
              {currentService.outcomes.map((out) => (
                <span key={out} className="micro-chip">
                  {out.toUpperCase()}
                </span>
              ))}
            </div>

            <button
              type="button"
              className="white-pill-btn"
              onClick={() => onRequestService(currentService.key)}
            >
              <span className="pill-arrow">↘</span>
              <span className="pill-label">INQUIRE ABOUT {currentService.key}</span>
            </button>
          </div>

          <div className="service-deliverables-card">
            <span className="micro-label">[ INCLUDED DELIVERABLES ]</span>
            <ul className="deliverables-list">
              {currentService.deliverables.map((item) => (
                <li key={item}>{item.toUpperCase()}</li>
              ))}
            </ul>
          </div>
        </div>

        {/* ALL SERVICES OVERVIEW GRID */}
        <div className="all-services-grid" data-reveal="up">
          {SERVICE_CATALOG.map((svc, idx) => (
            <TiltCard
              key={svc.key}
              className={`service-overview-card ${
                selectedServiceIdx === idx ? 'is-selected' : ''
              }`}
            >
              <button
                type="button"
                className="service-overview-btn"
                onClick={() => setSelectedServiceIdx(idx)}
              >
                <span className="micro-label">{svc.tag}</span>
                <h3>{svc.title}</h3>
                <p>{svc.scope}</p>
              </button>
            </TiltCard>
          ))}
        </div>
      </section>

      {/* INTERACTIVE SYSTEM DEMOS */}
      <section className="content-band">
        <div className="section-eyebrow">
          <span>INTERACTIVE SYSTEMS</span>
          <span>HOW OUR ENGINES OPERATE</span>
        </div>

        {/* 1. Content Publishing Switcher */}
        <div className="system-demo-block" data-reveal="up">
          <div className="demo-head-row">
            <div>
              <span className="micro-label">SYSTEM — CONTENT &amp; PUBLISHING</span>
              <h3 className="heading-md">PUBLISHING CADENCE &amp; FORMATS</h3>
            </div>
            <div className="content-pill-switcher" role="tablist" aria-label="Publishing modes">
              {PUBLISHING_MODES.map((m, idx) => (
                <button
                  key={m.id}
                  type="button"
                  role="tab"
                  aria-selected={activePubModeIdx === idx}
                  className={`content-pill-tab ${activePubModeIdx === idx ? 'is-active' : ''}`}
                  onClick={() => setActivePubModeIdx(idx)}
                >
                  <span>{m.label}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="demo-split-grid">
            <div className="publishing-live-card">
              <div className="pub-card-meta">
                <span className="micro-label">
                  MODULE — {PUBLISHING_MODES[activePubModeIdx].label}
                </span>
                <span className="micro-label">
                  {PUBLISHING_MODES[activePubModeIdx].cadence.toUpperCase()}
                </span>
              </div>
              <h3>{PUBLISHING_MODES[activePubModeIdx].headline}</h3>
              <p>{PUBLISHING_MODES[activePubModeIdx].detail.toUpperCase()}</p>
            </div>
            <div className="demo-mini-art">
              <PaperAirplaneIllustration />
            </div>
          </div>
        </div>

        {/* 2. Search & AI Discovery Stepper */}
        <div className="system-demo-block" data-reveal="up">
          <div className="demo-head-row">
            <div>
              <span className="micro-label">SYSTEM — SEARCH &amp; AI DISCOVERY</span>
              <h3 className="heading-md">QUERY TO CONVERSION PIPELINE</h3>
            </div>
          </div>

          <div className="search-stepper-wrap">
            <div className="stepper-track" aria-hidden="true" />
            <div className="search-nodes-grid">
              {SEARCH_NODES.map((node, idx) => {
                const active = activeSearchIdx === idx;
                return (
                  <button
                    key={node.top}
                    type="button"
                    className={`search-node-btn ${active ? 'is-active' : ''}`}
                    onClick={() => setActiveSearchIdx(idx)}
                  >
                    <span className="node-top-label">{node.top}</span>
                    <span className="node-circle">→</span>
                    <span className="node-bottom-label">{node.bottom}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="demo-split-grid">
            <div className="search-insight-card align-left">
              <span className="micro-label">
                {SEARCH_NODES[activeSearchIdx].top} — {SEARCH_NODES[activeSearchIdx].bottom}
              </span>
              <p>{SEARCH_NODES[activeSearchIdx].summary.toUpperCase()}</p>
              <span className="micro-chip">
                {SEARCH_NODES[activeSearchIdx].artifact.toUpperCase()}
              </span>
            </div>
            <div className="demo-mini-art">
              <SearchClockIllustration />
            </div>
          </div>
        </div>

        {/* 3. Automation + WhatsApp Flow Inspector */}
        <div className="system-demo-block" data-reveal="up">
          <div className="demo-head-row">
            <div>
              <span className="micro-label">SYSTEM — AUTOMATION &amp; WHATSAPP</span>
              <h3 className="heading-md">LIVE CONVERSION NODES</h3>
            </div>
            <div className="wa-badge-pill">
              <span className="wa-node-dot" />
              <span className="wa-connector" />
              <span className="wa-green-badge">WA</span>
              <span className="wa-connector" />
              <span>WHATSAPP + CRM SYNC</span>
            </div>
          </div>

          <div className="auto-demo-grid">
            <div className="demo-mini-art">
              <AutomationIllustration />
            </div>
            <div className="ruled-list">
              {AUTOMATION_NODES.map((node, idx) => (
                <button
                  key={node.title}
                  type="button"
                  className={`ruled-list-btn ${activeAutoIdx === idx ? 'is-active' : ''}`}
                  onClick={() => setActiveAutoIdx(idx)}
                >
                  <div className="ruled-row-top">
                    <span>{node.title}</span>
                    <span className="row-indicator">{activeAutoIdx === idx ? '●' : '○'}</span>
                  </div>
                </button>
              ))}
            </div>
            <div className="auto-live-preview">
              <span className="micro-label">{AUTOMATION_NODES[activeAutoIdx].stage}</span>
              <h4>{AUTOMATION_NODES[activeAutoIdx].title}</h4>
              <p>{AUTOMATION_NODES[activeAutoIdx].description.toUpperCase()}</p>
              <div className="flow-trace">
                {AUTOMATION_NODES[activeAutoIdx].flow.toUpperCase()}
              </div>
            </div>
          </div>
        </div>

        {/* Brand Juggling Closing Banner */}
        <div className="services-bottom-cta" data-reveal="up">
          <div className="demo-mini-art">
            <BrandJugglingIllustration />
          </div>
          <div>
            <span className="micro-label">READY TO DEPLOY?</span>
            <h3 className="heading-lg">BUILD YOUR CUSTOM SYSTEM PACKAGE.</h3>
            <p className="body-caps">
              COMBINE BRANDING, CONTENT, SEARCH, WEB LAB, OR AUTOMATION INTO ONE TAILORED ENGAGEMENT.
            </p>
            <button
              type="button"
              className="pill-cta solid"
              onClick={() => onRequestService(currentService.key)}
            >
              START A PROJECT BRIEF →
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

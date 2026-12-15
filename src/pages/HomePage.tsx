import React, { useState } from 'react';
import {
  PageRoute,
  PHILOSOPHY_PILLARS,
  THESIS_PIPELINE,
} from '../data/portfolioData';
import { CoverIllustration, ThesisIllustration } from '../components/Illustrations';
import {
  ConstellationCanvas,
  KineticCycleBadge,
  TiltCard,
} from '../components/InteractiveEffects';

interface HomePageProps {
  onNavigate: (path: PageRoute) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onNavigate }) => {
  const [activeBulb, setActiveBulb] = useState<number | null>(1);
  const [activePipelineIdx, setActivePipelineIdx] = useState(0);
  const [pointerOffset, setPointerOffset] = useState({ x: 0, y: 0, px: 50, py: 50 });

  const bulbModes = [
    { label: '01 / DIRECTION', text: 'CREATIVE DIRECTION — POSITIONING & NARRATIVE CLARITY' },
    { label: '02 / SYSTEMS', text: 'INTEGRATED SYSTEMS — BRAND + MEDIA + TECH + CULTURE' },
    { label: '03 / SCALE', text: 'FEARLESS EXECUTION — MEASURABLE REACH & SCALE' },
  ];

  const handleHeroMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = ((e.clientX - rect.left) / rect.width) * 100;
    const py = ((e.clientY - rect.top) / rect.height) * 100;
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 18;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * 12;
    setPointerOffset({ x, y, px, py });
  };

  return (
    <div className="page-view page-home">
      {/* DISTINCT SPLIT EDITORIAL HERO WITH DARK CONSTELLATION STAGE */}
      <section
        className="hero-band hero-interactive-surface"
        onMouseMove={handleHeroMove}
        onMouseLeave={() => setPointerOffset({ x: 0, y: 0, px: 50, py: 50 })}
        style={
          {
            '--spot-x': `${pointerOffset.px}%`,
            '--spot-y': `${pointerOffset.py}%`,
          } as React.CSSProperties
        }
      >
        <div className="hero-spotlight" aria-hidden="true" />

        <div className="hero-split-grid">
          <div className="hero-split-left">
            <KineticCycleBadge />

            <h1 className="display-xl hero-stagger-title">
              <span className="stagger-line" style={{ animationDelay: '40ms' }}>
                THE AGE
              </span>
              <span className="stagger-line" style={{ animationDelay: '120ms' }}>
                NOBODY WARNS
              </span>
              <span className="stagger-line accent-stroke" style={{ animationDelay: '200ms' }}>
                YOU ABOUT.
              </span>
            </h1>

            <p className="body-caps hero-lead">
              INTEGRATED CREATIVE MARKETING, MULTIMEDIA + TECHNOLOGY. WE REPLACE FRAGMENTED
              AGENCIES WITH ONE CONNECTED GROWTH MANUAL.
            </p>

            <div className="hero-meta-strip">
              <span>BRAND</span>
              <span>/</span>
              <span>MEDIA</span>
              <span>/</span>
              <span>TECHNOLOGY</span>
              <span>/</span>
              <span>CULTURE</span>
            </div>

            <div className="hero-cta-pair">
              <button
                type="button"
                className="white-pill-btn"
                onClick={() => onNavigate('/services')}
              >
                <span className="pill-arrow">→</span>
                <span className="pill-label">EXPLORE SERVICES</span>
              </button>
              <button
                type="button"
                className="inline-action-pill dark"
                onClick={() => onNavigate('/portfolio')}
              >
                VIEW PORTFOLIO
              </button>
            </div>
          </div>

          {/* RIGHT: HIGH-CONTRAST OBSIDIAN STAGE WITH CONSTELLATION MESH + PARALLAX ART */}
          <div className="hero-stage-card">
            <ConstellationCanvas />
            <div className="stage-card-topbar">
              <span>[ LEVEL21 LAB ]</span>
              <span>FEARLESS BY DESIGN</span>
            </div>

            <div
              className="stage-art-frame parallax-layer"
              style={{
                transform: `translate3d(${pointerOffset.x * 0.55}px, ${pointerOffset.y * 0.55}px, 0)`,
              }}
            >
              <CoverIllustration activeBulb={activeBulb} onSelectBulb={setActiveBulb} />
            </div>

            <div className="stage-bulb-controls">
              {bulbModes.map((m, idx) => (
                <button
                  key={m.label}
                  type="button"
                  className={`stage-mode-pill ${activeBulb === idx ? 'is-active' : ''}`}
                  onClick={() => setActiveBulb(idx)}
                >
                  {m.label}
                </button>
              ))}
            </div>
            <p className="stage-focus-caption">{bulbModes[activeBulb ?? 1].text}</p>
          </div>
        </div>
      </section>

      {/* KINETIC EDITORIAL TICKER MARQUEE */}
      <div className="marquee-strip" aria-hidden="true">
        <div className="marquee-track">
          <span>
            BRAND SYSTEMS · CONTENT PUBLISHING · SEARCH &amp; AI DISCOVERY · WHATSAPP AUTOMATION ·
            WEB LAB · EXPERIENCES · THINK · BUILD · DISTRIBUTE · SCALE ·&nbsp;
          </span>
          <span>
            BRAND SYSTEMS · CONTENT PUBLISHING · SEARCH &amp; AI DISCOVERY · WHATSAPP AUTOMATION ·
            WEB LAB · EXPERIENCES · THINK · BUILD · DISTRIBUTE · SCALE ·&nbsp;
          </span>
        </div>
      </div>

      {/* CORE PHILOSOPHY SECTION WITH 3D TILT CARDS */}
      <section className="content-band philosophy-band">
        <div className="section-eyebrow">
          <span>THE LEVEL21 PHILOSOPHY</span>
          <span>[ MANIFESTO V.21 ]</span>
        </div>

        <div className="philosophy-intro-grid" data-reveal="up">
          <div>
            <h2 className="display-lg">
              NOBODY
              <br />
              GAVE US
              <br />
              THE MANUAL.
            </h2>
            <p className="manifesto-tag">[ MANIFESTO V.21 ] — INTEGRATED BY DESIGN</p>
          </div>

          <div className="philosophy-copy-col">
            <h3 className="heading-md">SO WE&apos;RE BUILDING ONE. →</h3>
            <p className="body-caps">
              LEVEL21 WAS FOUNDED ON A SIMPLE CONVICTION: MODERN BRANDS DON&apos;T FAIL FROM A LACK
              OF TALENT — THEY FAIL FROM FRAGMENTED EXECUTION. DESIGN LIVES IN ONE SILO, CONTENT IN
              ANOTHER, SEARCH AND AUTOMATION NOWHERE AT ALL.
            </p>
            <p className="body-caps">
              EVERY BRAND DESERVES A REAL OPERATING MANUAL — WITH RULES, SYSTEMS, TOOLS, AND THE
              PEOPLE TO EXECUTE IT. WE DON&apos;T JUST MARKET BRANDS. WE BUILD THE SYSTEMS THAT
              MAKE THEM DISCOVERABLE.
            </p>
          </div>
        </div>

        <div className="philosophy-pillars-grid">
          {PHILOSOPHY_PILLARS.map((pillar, idx) => (
            <TiltCard
              key={pillar.code}
              className="philosophy-card"
              data-reveal="up"
              style={{ transitionDelay: `${idx * 90}ms` }}
            >
              <span className="pillar-roman">{pillar.code}</span>
              <h3 className="heading-md">{pillar.title}</h3>
              <p className="body-caps small">{pillar.body.toUpperCase()}</p>
            </TiltCard>
          ))}
        </div>
      </section>

      {/* DARK OBSIDIAN OPERATING LOOP BAND */}
      <section className="content-band band-obsidian thesis-loop-band">
        <div className="section-eyebrow">
          <span>THE OPERATING LOOP</span>
          <span>FROM IDEA TO COMPOUNDING GROWTH</span>
        </div>

        <div className="thesis-grid" data-reveal="up">
          <div className="thesis-art-frame">
            <ThesisIllustration />
          </div>

          <div className="thesis-right">
            <h3 className="heading-md">EIGHT CONNECTED STAGES</h3>
            <p className="body-caps">
              CLICK ANY STAGE IN THE LEVEL21 SYSTEM TO INSPECT HOW STRATEGY, IDENTITY, CONTENT,
              SEARCH, AI, AND CONVERSION WORK TOGETHER.
            </p>

            <div className="pipeline-interactive dark-surface" aria-label="Interactive Level21 manual pipeline">
              <div className="pipeline-nodes">
                {THESIS_PIPELINE.map((stage, idx) => (
                  <React.Fragment key={stage.key}>
                    <button
                      type="button"
                      className={`pipeline-node-btn ${activePipelineIdx === idx ? 'is-active' : ''}`}
                      onClick={() => setActivePipelineIdx(idx)}
                    >
                      {stage.title}
                    </button>
                    {idx < THESIS_PIPELINE.length - 1 && <span className="pipeline-arrow">→</span>}
                  </React.Fragment>
                ))}
              </div>
              <div className="pipeline-detail-box">
                <div className="pipeline-detail-head">
                  <span className="micro-label">
                    STAGE — {THESIS_PIPELINE[activePipelineIdx].title}
                  </span>
                  <div className="chip-row">
                    {THESIS_PIPELINE[activePipelineIdx].deliverables.map((d) => (
                      <span key={d} className="micro-chip">
                        {d.toUpperCase()}
                      </span>
                    ))}
                  </div>
                </div>
                <p className="body-caps small">
                  {THESIS_PIPELINE[activePipelineIdx].summary.toUpperCase()}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MULTI-PAGE EXPLORATION PORTAL WITH 3D TILT */}
      <section className="content-band portal-band">
        <div className="section-eyebrow">
          <span>EXPLORE LEVEL21</span>
          <span>PAGES &amp; CAPABILITIES</span>
        </div>

        <div className="portal-grid">
          <TiltCard className="portal-card" data-reveal="up">
            <button type="button" className="portal-card-btn" onClick={() => onNavigate('/about')}>
              <span className="micro-label">STUDIO &amp; ENGINE</span>
              <h3>ABOUT US →</h3>
              <p>OUR FOUR FORCES, OPERATING MODEL, AND WHY WE BUILT LEVEL21 AS A GROWTH ENGINE.</p>
            </button>
          </TiltCard>

          <TiltCard className="portal-card" data-reveal="up" style={{ transitionDelay: '70ms' }}>
            <button type="button" className="portal-card-btn" onClick={() => onNavigate('/services')}>
              <span className="micro-label">FULL CAPABILITY STACK</span>
              <h3>SERVICES →</h3>
              <p>BRANDING, CONTENT PUBLISHING, REACH, SEARCH &amp; AI, WHATSAPP AUTOMATION, AND WEB LAB.</p>
            </button>
          </TiltCard>

          <TiltCard className="portal-card" data-reveal="up" style={{ transitionDelay: '140ms' }}>
            <button type="button" className="portal-card-btn" onClick={() => onNavigate('/portfolio')}>
              <span className="micro-label">SELECTED CASE STUDIES</span>
              <h3>PORTFOLIO →</h3>
              <p>CURATED SYSTEM BUILDS ACROSS IDENTITY, DYNAMIC WEBSITES, MEDIA, AND AUTOMATION.</p>
            </button>
          </TiltCard>

          <TiltCard
            className="portal-card accent-cream"
            data-reveal="up"
            style={{ transitionDelay: '210ms' }}
          >
            <button type="button" className="portal-card-btn" onClick={() => onNavigate('/contact')}>
              <span className="micro-label">START A CONVERSATION</span>
              <h3>CONTACT US →</h3>
              <p>SHARE YOUR PROJECT SCOPE, SELECT YOUR PILLARS, AND BUILD YOUR BRAND MANUAL WITH US.</p>
            </button>
          </TiltCard>
        </div>
      </section>
    </div>
  );
};

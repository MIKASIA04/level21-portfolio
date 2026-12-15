import React, { useState } from 'react';
import { AGENCY_PRINCIPLES, FOUR_FORCES, PageRoute } from '../data/portfolioData';
import { OperatingSystemIllustration } from '../components/Illustrations';
import { TiltCard } from '../components/InteractiveEffects';

interface AboutPageProps {
  onNavigate: (path: PageRoute) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigate }) => {
  const [activeForceIdx, setActiveForceIdx] = useState(0);

  return (
    <div className="page-view page-about">
      <section className="page-header-band">
        <div className="section-eyebrow">
          <span>ABOUT US</span>
          <span>THE LEVEL21 ENGINE</span>
        </div>

        <div className="about-hero-grid">
          <div className="about-hero-copy">
            <h1 className="display-xl">
              BUILT AS A
              <br />
              GROWTH
              <br />
              ENGINE.
            </h1>
            <p className="body-caps">
              LEVEL21 IS AN INTEGRATED CREATIVE MARKETING, MULTIMEDIA, AND TECHNOLOGY AGENCY. WE
              OPERATE NOT AS AN EXTERNAL VENDOR SHIPPING ONE-OFF ASSETS, BUT AS AN INTERNAL GROWTH
              SYSTEM FOR AMBITIOUS FOUNDERS, CREATORS, AND BRANDS.
            </p>
            <p className="body-caps">
              STRATEGY FLOWS INTO CREATIVE. CREATIVE FLOWS INTO DISTRIBUTION. DISTRIBUTION FEEDS
              AUTOMATION AND SCALE. EVERY DISCIPLINE TALKS TO THE NEXT.
            </p>
            <div className="hero-cta-pair">
              <button
                type="button"
                className="inline-action-pill dark"
                onClick={() => onNavigate('/services')}
              >
                EXPLORE WHAT WE PROVIDE →
              </button>
              <button
                type="button"
                className="inline-action-pill"
                onClick={() => onNavigate('/contact')}
              >
                WORK WITH US
              </button>
            </div>
          </div>

          <div className="os-art-col">
            <OperatingSystemIllustration />
          </div>
        </div>
      </section>

      {/* FOUR FORCES INTERACTIVE ENGINE */}
      <section className="content-band">
        <div className="section-eyebrow">
          <span>OPERATING MODEL</span>
          <span>FOUR CONNECTED FORCES</span>
        </div>

        <div className="forces-split" data-reveal="up">
          <div className="forces-headline-col">
            <h2 className="display-lg tight-stack">
              {FOUR_FORCES.map((f, idx) => (
                <span
                  key={f.id}
                  className={`force-word ${activeForceIdx === idx ? 'is-highlighted' : ''}`}
                  onClick={() => setActiveForceIdx(idx)}
                >
                  {f.name}. {idx === 1 && <br />}
                </span>
              ))}
            </h2>
            <p className="body-caps small">
              SELECT ANY FORCE TO INSPECT HOW OUR TEAMS MOVE FROM DIRECTION TO LIVE SCALE.
            </p>
          </div>

          <div className="ruled-list">
            {FOUR_FORCES.map((force, idx) => {
              const open = activeForceIdx === idx;
              return (
                <button
                  key={force.id}
                  type="button"
                  className={`ruled-list-btn ${open ? 'is-active' : ''}`}
                  onClick={() => setActiveForceIdx(idx)}
                >
                  <div className="ruled-row-top">
                    <span>
                      <strong>{force.name}</strong> — {force.subtitle}
                    </span>
                    <span className="row-indicator">{open ? '−' : '+'}</span>
                  </div>
                  {open && (
                    <div className="ruled-row-expand">
                      <p>{force.description.toUpperCase()}</p>
                      <div className="chip-row">
                        {force.outputs.map((o) => (
                          <span key={o} className="micro-chip">
                            {o.toUpperCase()}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* OPERATING PRINCIPLES */}
      <section className="content-band">
        <div className="section-eyebrow">
          <span>HOW WE WORK</span>
          <span>AGENCY PRINCIPLES</span>
        </div>

        <div className="principles-grid" data-reveal="up">
          {AGENCY_PRINCIPLES.map((item, idx) => (
            <TiltCard
              key={item.title}
              className="principle-card"
              style={{ transitionDelay: `${idx * 70}ms` }}
            >
              <h3 className="heading-md">{item.title}</h3>
              <p className="body-caps small">{item.detail.toUpperCase()}</p>
            </TiltCard>
          ))}
        </div>
      </section>
    </div>
  );
};

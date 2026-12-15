import React, { useState } from 'react';
import { CommunityEvent, JAN_EVENTS, PageRoute } from '../data/portfolioData';

interface EventsPageProps {
  onNavigate: (path: PageRoute) => void;
}

export const EventsPage: React.FC<EventsPageProps> = ({ onNavigate }) => {
  const [selectedEvent, setSelectedEvent] = useState<CommunityEvent>(JAN_EVENTS[0]);
  const [rsvpName, setRsvpName] = useState('');
  const [rsvpEmail, setRsvpEmail] = useState('');
  const [rsvpSent, setRsvpSent] = useState(false);

  const handleRsvp = (e: React.FormEvent) => {
    e.preventDefault();
    if (rsvpName.trim().length < 2 || !rsvpEmail.includes('@')) return;
    setRsvpSent(true);
  };

  return (
    <div className="page-view page-events">
      {/* PREVIEW NOTICE BANNER */}
      <div className="preview-notice-bar">
        <span>
          [ INTERNAL PREVIEW — HIDDEN FROM PUBLIC NAVIGATION UNTIL JANUARY LAUNCH ]
        </span>
        <button type="button" className="inline-action-pill" onClick={() => onNavigate('/')}>
          ← RETURN TO PUBLIC SITE
        </button>
      </div>

      {/* EVENTS HERO */}
      <section className="page-header-band">
        <div className="section-eyebrow">
          <span>LEVEL21 COMMUNITY</span>
          <span>JANUARY EDITION · PREVIEW</span>
        </div>

        <div className="events-hero-grid">
          <div>
            <h1 className="display-xl">
              JANUARY
              <br />
              COMMUNITY
              <br />
              SESSIONS.
            </h1>
            <p className="body-caps">
              LIVE MIXERS, HANDS-ON WEB LAB WORKSHOPS, AND PRACTICAL GROWTH BREAKDOWNS FOR
              FOUNDERS, CREATORS, AND STUDIO BUILDERS. LAUNCHING THIS JANUARY.
            </p>
          </div>

          <div className="events-meta-card">
            <span className="micro-label">[ SEASON 01 — JANUARY ]</span>
            <div className="events-stat-row">
              <span>SESSIONS</span>
              <strong>3 CURATED EVENTS</strong>
            </div>
            <div className="events-stat-row">
              <span>FORMAT</span>
              <strong>IN-PERSON + HYBRID</strong>
            </div>
            <div className="events-stat-row">
              <span>STATUS</span>
              <strong>PREVIEW / WAITLIST READY</strong>
            </div>
          </div>
        </div>
      </section>

      {/* EVENT LINEUP + RSVP PREVIEW */}
      <section className="content-band">
        <div className="section-eyebrow">
          <span>JANUARY SCHEDULE</span>
          <span>SELECT AN EVENT TO PREVIEW RSVP</span>
        </div>

        <div className="events-layout-grid">
          <div className="events-list-col">
            {JAN_EVENTS.map((ev) => {
              const active = selectedEvent.id === ev.id;
              return (
                <article
                  key={ev.id}
                  className={`event-card hover-lift ${active ? 'is-selected' : ''}`}
                  onClick={() => {
                    setSelectedEvent(ev);
                    setRsvpSent(false);
                  }}
                >
                  <div className="event-card-top">
                    <span className="micro-chip">{ev.date}</span>
                    <span className="micro-label">{ev.format}</span>
                  </div>
                  <h2 className="heading-md">{ev.title}</h2>
                  <p className="body-caps small">{ev.subtitle.toUpperCase()}</p>
                  <div className="chip-row">
                    {ev.topics.map((t) => (
                      <span key={t} className="metric-tag">
                        {t.toUpperCase()}
                      </span>
                    ))}
                  </div>
                  <div className="event-card-bottom">
                    <span className="micro-label">{ev.time} · {ev.capacity}</span>
                    <span className="micro-label">{ev.status}</span>
                  </div>
                </article>
              );
            })}
          </div>

          <div className="event-rsvp-col">
            {rsvpSent ? (
              <div className="contact-confirmation">
                <span className="micro-label">[ EARLY ACCESS LOGGED — PREVIEW ]</span>
                <h3 className="heading-md">WAITLIST PREVIEW CONFIRMED.</h3>
                <p className="body-caps small">
                  {rsvpName.toUpperCase()} ({rsvpEmail.toUpperCase()}) WOULD RECEIVE EARLY JANUARY
                  INVITE ACCESS FOR <strong>{selectedEvent.title}</strong>.
                </p>
                <button
                  type="button"
                  className="pill-cta solid"
                  onClick={() => setRsvpSent(false)}
                >
                  TEST ANOTHER EVENT →
                </button>
              </div>
            ) : (
              <form className="contact-form-card" onSubmit={handleRsvp}>
                <div className="form-header-row">
                  <span className="micro-label">[ JANUARY WAITLIST PREVIEW ]</span>
                  <span className="micro-label">{selectedEvent.date}</span>
                </div>
                <h3 className="heading-md">{selectedEvent.title}</h3>
                <p className="body-caps small">{selectedEvent.time} · {selectedEvent.capacity}</p>

                <label className="field-block">
                  <span className="micro-label">FULL NAME *</span>
                  <input
                    type="text"
                    required
                    maxLength={100}
                    placeholder="YOUR NAME"
                    value={rsvpName}
                    onChange={(e) => setRsvpName(e.target.value)}
                  />
                </label>

                <label className="field-block">
                  <span className="micro-label">EMAIL ADDRESS *</span>
                  <input
                    type="email"
                    required
                    maxLength={120}
                    placeholder="YOU@DOMAIN.COM"
                    value={rsvpEmail}
                    onChange={(e) => setRsvpEmail(e.target.value)}
                  />
                </label>

                <button type="submit" className="pill-cta solid contact-submit-btn">
                  RESERVE JANUARY SEAT (PREVIEW) →
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};

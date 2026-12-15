import React, { useEffect, useState } from 'react';
import { CONTACT_CHANNELS, SERVICE_CATALOG } from '../data/portfolioData';

interface ContactSectionProps {
  preselectedPillar?: string;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_RE = /^\+?[\d\s\-()]{7,20}$/;

function isValidContactValue(value: string): boolean {
  const trimmed = value.trim();
  if (EMAIL_RE.test(trimmed)) return true;
  if (!PHONE_RE.test(trimmed)) return false;
  const digitsOnly = trimmed.replace(/\D/g, '');
  return digitsOnly.length >= 7 && digitsOnly.length <= 15;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ preselectedPillar }) => {
  const [selectedPillars, setSelectedPillars] = useState<string[]>(['BRAND', 'DIGITAL']);
  const [name, setName] = useState('');
  const [brand, setBrand] = useState('');
  const [contact, setContact] = useState('');
  const [timeline, setTimeline] = useState('4–6 WEEKS');
  const [message, setMessage] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [lastSubmitAt, setLastSubmitAt] = useState<number>(0);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (preselectedPillar) {
      setSelectedPillars((prev) =>
        prev.includes(preselectedPillar) ? prev : [...prev, preselectedPillar]
      );
      setSubmitted(false);
      setErrorMsg(null);
    }
  }, [preselectedPillar]);

  const togglePillar = (key: string) => {
    setSelectedPillars((prev) =>
      prev.includes(key) ? prev.filter((item) => item !== key) : [...prev, key]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    // Silent drop if automated bot fills hidden honeypot field
    if (honeypot.trim().length > 0) {
      return;
    }

    // Cooldown against rapid accidental double-submits
    const now = Date.now();
    if (now - lastSubmitAt < 2000) {
      setErrorMsg('PLEASE WAIT A MOMENT BEFORE RESUBMITTING.');
      return;
    }

    const cleanName = name.trim();
    const cleanBrand = brand.trim();
    const cleanContact = contact.trim();

    if (cleanName.length < 2) {
      setErrorMsg('PLEASE ENTER A VALID NAME (AT LEAST 2 CHARACTERS).');
      return;
    }
    if (cleanBrand.length < 2) {
      setErrorMsg('PLEASE ENTER A VALID BRAND OR COMPANY NAME.');
      return;
    }
    if (!isValidContactValue(cleanContact)) {
      setErrorMsg('ENTER A VALID EMAIL ADDRESS OR WHATSAPP/PHONE NUMBER.');
      return;
    }

    setName(cleanName);
    setBrand(cleanBrand);
    setContact(cleanContact);
    setMessage((prev) => prev.trim());
    setLastSubmitAt(now);
    setSubmitted(true);
  };

  return (
    <section id="contact" className="l21-section section-contact">
      <div className="section-eyebrow">
        <span>CONTACT</span>
        <span>NEW PROJECTS &amp; INQUIRIES</span>
      </div>

      <div className="contact-grid">
        <div className="contact-left">
          <h1 className="display-lg">
            LET&apos;S BUILD
            <br />
            YOUR MANUAL.
          </h1>
          <p className="body-caps">
            READY TO TURN YOUR BRAND INTO AN INTEGRATED GROWTH SYSTEM? TELL US WHAT YOU&apos;RE
            BUILDING — STRATEGY, IDENTITY, CONTENT, DISTRIBUTION, AUTOMATION, OR A CUSTOM WEB LAB
            BUILD.
          </p>

          <div className="contact-channels-list">
            {CONTACT_CHANNELS.map((item) => (
              <div key={item.label} className="contact-channel-row">
                <span className="micro-label">{item.label}</span>
                <div className="contact-channel-value">{item.value}</div>
                <span className="contact-channel-note">{item.note}</span>
              </div>
            ))}
          </div>

          <div className="wa-badge-pill contact-wa-pill">
            <span className="wa-node-dot" />
            <span className="wa-connector" />
            <span className="wa-green-badge">WA</span>
            <span className="wa-connector" />
            <span>WHATSAPP &amp; DIRECT DESK READY</span>
          </div>
        </div>

        <div className="contact-right">
          {submitted ? (
            <div className="contact-confirmation">
              <span className="micro-label">[ INQUIRY PREPARED ]</span>
              <h3 className="heading-lg">MESSAGE RECEIVED.</h3>
              <p className="body-caps">
                THANK YOU{name ? `, ${name.toUpperCase()}` : ''}. YOUR BRIEF FOR{' '}
                <strong>{brand ? brand.toUpperCase() : 'YOUR BRAND'}</strong> HAS BEEN VALIDATED
                FOR FOLLOW-UP VIA <strong>{contact.toUpperCase()}</strong>.
              </p>

              <div className="brief-summary-card">
                <div className="brief-summary-row">
                  <span>SELECTED PILLARS</span>
                  <span>{selectedPillars.length > 0 ? selectedPillars.join(' / ') : 'FULL SYSTEM'}</span>
                </div>
                <div className="brief-summary-row">
                  <span>TIMELINE</span>
                  <span>{timeline}</span>
                </div>
                <div className="brief-summary-row">
                  <span>CONTACT</span>
                  <span>{contact.toUpperCase()}</span>
                </div>
              </div>

              <button
                type="button"
                className="pill-cta solid"
                onClick={() => setSubmitted(false)}
              >
                SEND ANOTHER MESSAGE →
              </button>
            </div>
          ) : (
            <form className="contact-form-card" onSubmit={handleSubmit} noValidate>
              <div className="form-header-row">
                <span className="micro-label">[ PROJECT BRIEF ]</span>
                <span className="micro-label">LEVEL21 INTAKE</span>
              </div>

              {errorMsg && (
                <div className="form-error-banner" role="alert">
                  {errorMsg}
                </div>
              )}

              {/* Anti-bot honeypot field (kept invisible to human users) */}
              <div className="hp-field" aria-hidden="true">
                <label>
                  Company Website
                  <input
                    type="text"
                    name="company_website"
                    tabIndex={-1}
                    autoComplete="off"
                    value={honeypot}
                    onChange={(e) => setHoneypot(e.target.value)}
                  />
                </label>
              </div>

              <div className="form-group">
                <span className="micro-label">WHAT ARE WE BUILDING TOGETHER?</span>
                <div className="pillar-chip-grid">
                  {SERVICE_CATALOG.map((p) => {
                    const active = selectedPillars.includes(p.key);
                    return (
                      <button
                        key={p.key}
                        type="button"
                        onClick={() => togglePillar(p.key)}
                        className={`pillar-chip ${active ? 'is-active' : ''}`}
                      >
                        <span className="pillar-chip-title">{p.key}</span>
                        <span className="pillar-chip-scope">{p.scope}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="brief-grid-2">
                <label className="field-block">
                  <span className="micro-label">YOUR NAME *</span>
                  <input
                    type="text"
                    required
                    maxLength={100}
                    autoComplete="name"
                    placeholder="FOUNDER / CREATOR NAME"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                </label>
                <label className="field-block">
                  <span className="micro-label">BRAND / COMPANY *</span>
                  <input
                    type="text"
                    required
                    maxLength={100}
                    autoComplete="organization"
                    placeholder="STUDIO OR BRAND NAME"
                    value={brand}
                    onChange={(e) => setBrand(e.target.value)}
                  />
                </label>
              </div>

              <div className="brief-grid-2">
                <label className="field-block">
                  <span className="micro-label">EMAIL OR WHATSAPP *</span>
                  <input
                    type="text"
                    required
                    maxLength={120}
                    autoComplete="email"
                    placeholder="YOU@BRAND.COM / +1..."
                    value={contact}
                    onChange={(e) => setContact(e.target.value)}
                  />
                </label>
                <div className="field-block">
                  <span className="micro-label">TARGET TIMELINE</span>
                  <div className="timeline-row">
                    {['2–3 WEEKS', '4–6 WEEKS', 'RETAINER'].map((t) => (
                      <button
                        key={t}
                        type="button"
                        onClick={() => setTimeline(t)}
                        className={`timeline-btn ${timeline === t ? 'is-active' : ''}`}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <label className="field-block">
                <span className="micro-label">PROJECT SCOPE &amp; GOALS</span>
                <textarea
                  rows={4}
                  maxLength={2000}
                  placeholder="SHARE YOUR GOALS, LINKS, OR WHAT YOU WANT LEVEL21 TO ENGINEER..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                />
              </label>

              <button type="submit" className="pill-cta solid contact-submit-btn">
                SEND PROJECT INQUIRY →
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};

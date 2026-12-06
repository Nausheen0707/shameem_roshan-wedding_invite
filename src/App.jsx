
import { useState } from "react";
import "./App.css";

const mapUrl =
  "https://www.google.com/maps/search/?api=1&query=Crown+Pavilion+II+Gate+No+5+Palace+Grounds+Bellary+Road+Jayamahal+Bengaluru";

const events = [
  {
    name: "Haldi Ceremony",
    date: "20 December 2026",
    hijri: "11 Rajab 1448 AH*",
    venue: "Ghataprabha Home",
    theme: "haldi",
    symbol: "✿",
    description: "A day of sunshine, blessings and joyful beginnings.",
  },
  {
    name: "Mehendi Ceremony",
    date: "22–23 December 2026",
    hijri: "13–14 Rajab 1448 AH*",
    venue: "Ghataprabha Home",
    theme: "mehendi",
    symbol: "❋",
    description: "An evening of colour, laughter and beautiful traditions.",
  },
];

function Ornament({ children = "❧" }) {
  return <div className="ornament" aria-hidden="true">{children}</div>;
}

function Envelope({ onOpen, isOpening }) {
  return (
    <main className="envelope-screen">
      <div className="envelope-glow" />
      <div className="envelope-intro">
        <p className="eyebrow">A celebration of love & togetherness</p>
        <div className={`envelope ${isOpening ? "is-opening" : ""}`}
          onClick={onOpen}
          role="button"
          tabIndex={0}
          onKeyDown={(event) => {
            if (event.key === "Enter" || event.key === " ") onOpen();
          }}
          aria-label="Open wedding invitation"
        >
          <div className="envelope-back" />

          <div className="envelope-letter">
            <span className="letter-bismillah">﷽</span>
            <span className="letter-small">Wedding Invitation</span>
            <span className="letter-names">Shameem & Roshan</span>
            <span className="letter-date">26 · 12 · 2026</span>
          </div>

          <div className="envelope-front">
            <div className="envelope-border" />
            <span className="envelope-front-text">With love,</span>
            <span className="envelope-front-names">Shameem & Roshan</span>
          </div>

          <div className="envelope-flap" />

          <div className="wax-seal">S<span>&</span>R</div>
        </div>

        <p className="open-hint">You are cordially invited</p>
        <button className="open-button" onClick={onOpen}>
          <span className="button-sparkle">✧</span>
          Open Invitation
          <span className="button-sparkle">✧</span>
        </button>
        <p className="tiny-note">Tap the seal or button to reveal your invitation</p>
      </div>
      <div className="envelope-corner corner-left">❧</div>
      <div className="envelope-corner corner-right">❧</div>
    </main>
  );
}

function App() {
  const [isOpen, setIsOpen] = useState(false);
  const [isOpening, setIsOpening] = useState(false);
  const [showContent, setShowContent] = useState(false);
  const [expandedEvent, setExpandedEvent] = useState(null);

  const openInvitation = () => {
    if (isOpening || isOpen) return;

    setIsOpening(true);

    window.setTimeout(() => {
      setIsOpen(true);
      window.setTimeout(() => setShowContent(true), 850);
    }, 700);
  };

  if (!isOpen) {
    return <Envelope onOpen={openInvitation} isOpening={isOpening} />;
  }

  if (!isOpen) {
    return <Envelope onOpen={openInvitation} />;
  }

  return (
    <div className="invitation-page">
      <div className="opening-transition" aria-hidden="true">
        <div className="transition-card">
          <span>﷽</span>
          <span>Shameem & Roshan</span>
        </div>
      </div>

      {showContent && (
        <div className="page-content">
          <header className="hero-card">
            <div className="hero-frame">
              <div className="floral floral-top-left">❀</div>
              <div className="floral floral-top-right">✿</div>
              <div className="floral floral-bottom-left">✿</div>
              <div className="floral floral-bottom-right">❀</div>

              <p className="bismillah">﷽</p>
              <Ornament>✧ ❧ ✧</Ornament>

              <p className="invitation-kicker">
                Together with their families
                <br />
                we joyfully invite you to celebrate the wedding of
              </p>

              <h1 className="bride-name">Shameem Ajare</h1>
              <p className="family-line">
                Daughter of Shahanaj & Nasaruddin Ajare
              </p>

              <div className="and-divider">
                <span />
                <b>AND</b>
                <span />
              </div>

              <h2 className="groom-name">Syed Shoaib Roshan</h2>
              <p className="family-line">
                Grandson of Late Syed Yousuf & Humera Banu, Coimbatore
              </p>

              <Ornament>❧ ✧ ❧</Ornament>

              <p className="presence-line">
                Request the honour of your presence
                <br />
                as they begin their journey together
              </p>

              <div className="date-ribbon">
                <span className="date-day">SATURDAY</span>
                <strong>26</strong>
                <span className="date-month">DECEMBER 2026</span>
              </div>

              <p className="hijri-date">17 Rajab 1448 AH*</p>
              <p className="insha">In shaa Allah</p>
            </div>
          </header>

          <section className="wedding-section section-wrap">
            <div className="section-heading">
              <span className="section-kicker">The wedding day</span>
              <h2>Nikah & Valima</h2>
              <Ornament>✧ ❀ ✧</Ornament>
            </div>

            <article className="wedding-card">
              <div className="wedding-date">
                <span>DECEMBER</span>
                <strong>26</strong>
                <span>2026 · SATURDAY</span>
              </div>

              <div className="wedding-timings">
                <div className="timing-row">
                  <span className="timing-icon">☾</span>
                  <div>
                    <p className="timing-label">Nikah Ceremony</p>
                    <p className="timing-time">6:00 PM – 7:00 PM</p>
                  </div>
                </div>
                <div className="timing-row">
                  <span className="timing-icon">✧</span>
                  <div>
                    <p className="timing-label">Valima / Dinner Reception</p>
                    <p className="timing-time">7:30 PM onwards</p>
                  </div>
                </div>
              </div>

              <div className="wedding-venue">
                <span className="venue-icon">⌖</span>
                <p className="venue-name">Crown Pavilions – II</p>
                <p>Gate No. 5, Palace Grounds</p>
                <p>Bellary Road, Jayamahal</p>
                <p>Bengaluru – 560006</p>
                <a className="map-link" href={mapUrl} target="_blank" rel="noreferrer">
                  <span>↗</span> Click here to open map
                </a>
              </div>
            </article>
          </section>

          {/* <section className="events-section section-wrap">
            <div className="section-heading">
              <span className="section-kicker">The celebrations</span>
              <h2>Pre-Wedding Festivities</h2>
              <Ornament>✧ ❀ ✧</Ornament>
            </div>

            <div className="pre-wedding-grid">
              {events.map((event) => {
                const isExpanded = expandedEvent === event.theme;
                const detailsId = `event-details-${event.theme}`;

                return (
                  <article className={`event-card ${event.theme}`} key={event.name}>
                    <button
                      className="event-toggle"
                      type="button"
                      aria-expanded={isExpanded}
                      aria-controls={detailsId}
                      onClick={() => setExpandedEvent(isExpanded ? null : event.theme)}
                    >
                      <span className="event-symbol" aria-hidden="true">{event.symbol}</span>
                      <span className="event-title">{event.name}</span>
                      <span className="event-toggle-icon" aria-hidden="true">
                        {isExpanded ? "−" : "+"}
                      </span>
                    </button>
                    <div
                      className={`event-details${isExpanded ? " is-expanded" : ""}`}
                      id={detailsId}
                      aria-hidden={!isExpanded}
                    >
                      <p className="event-date">{event.date}</p>
                      <p className="event-hijri">{event.hijri}</p>
                      <p className="event-venue">{event.venue}</p>
                      <p className="event-description">{event.description}</p>
                    </div>
                  </article>
                );
              })}
            </div>
          </section> */}

          <section className="family-section section-wrap">
            <div className="section-heading">
              <span className="section-kicker">With love and duas</span>
              <h2>From Our Families</h2>
              <Ornament>✧ ❀ ✧</Ornament>
            </div>

            <div className="family-card">
              <p className="family-intro">With warm regards from</p>
              <div className="family-names">
                <p>Ajare Family</p>
                <p>Ammanagi Family</p>
              </div>
              <div className="minna">And our furry family member <span>♥</span></div>
              <p className="minna-name">Minna 🐾</p>
              <Ornament>❧ ✧ ❧</Ornament>
              <p className="dua">
                May Allah bless this union with endless love,
                mercy, happiness and barakah. Ameen.
              </p>
            </div>
          </section>

          <footer className="page-footer">
            <p>بَارَكَ اللَّهُ لَكُمَا</p>
            <span>With duas & love</span>
            <span className="footer-heart">✧</span>
          </footer>

          <button
            className="back-to-top"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            aria-label="Back to top"
          >
            ↑
          </button>
        </div>
      )}
    </div>
  );
}

export default App;
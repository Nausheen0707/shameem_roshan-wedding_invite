
import { useEffect, useRef, useState } from "react";
import "./App.css";

const mapUrl =
  "https://www.google.com/maps/search/?api=1&query=Crown+Pavilion+II+Gate+No+5+Palace+Grounds+Bellary+Road+Jayamahal+Bengaluru";

const translations = {
  en: {
    brideName: "Shameem Ajare",
    groomName: "Syed Shoaib Roshan",
    coupleNames: "Shameem & Roshan",
    sealBrideInitial: "S",
    sealGroomInitial: "R",
    pageTitle: "Shameem Ajare & Syed Shoaib Roshan | Wedding Invitation",
    switchLanguage: "ಕನ್ನಡ",
    switchLanguageLabel: "Switch language to Kannada",
    envelopeEyebrow: "A celebration of love & togetherness",
    envelopeTitle: "Wedding Invitation",
    withLove: "With love,",
    invitationOpenLabel: "Open wedding invitation",
    invitationHint: "You are cordially invited",
    openInvitation: "Open Invitation",
    envelopeTapHint: "Tap the seal or button to reveal your invitation",
    invitationKicker: [
      "Together with our family",
      "we joyfully invite you to celebrate the wedding of",
    ],
    brideFamily: "D/o Shahanaj & Nasaruddin Ajare",
    and: "AND",
    groomFamily: "S/o Zakiya & Syed Hafiz",
    presence: [
      "We would be honoured by your presence",
      "as we celebrate the beginning of our Lifetime Love and togetherness.",
    ],
    weekday: "SATURDAY",
    month: "DECEMBER",
    hijriDate: "17 Rajab 1448 Hijri",
    inshaAllah: "إن شاء الله",
    dateRevealHint: "Tap Here to Reveal Wedding Date",
    dateRevealLabel: "Tap Here to Reveal Wedding Date",
    dateRevealedLabel: "Wedding date revealed: Saturday, December 26, 2026",
    venueRevealHint: "Tap Here to Reveal Place",
    venueRevealLabel: "Tap Here to Reveal Place",
    venueRevealedLabel:
      "Venue revealed: Crown Pavilions – II, Gate No. 5, Palace Grounds, Bellary Road, Jayamahal, Bengaluru – 560006",
    weddingDay: "The wedding day",
    nikahValima: "Nikah & Valima",
    nikah: "Nikah Ceremony",
    valima: "Valima / Dinner Reception",
    nikahTime: "6:00 PM – 7:00 PM",
    valimaTime: "7:30 PM onwards",
    venue: "Crown Pavilions – II",
    gate: "Gate No. 5, Palace Grounds",
    road: "Bellary Road, Jayamahal",
    city: "Bengaluru – 560006",
    mapLink: "View Location",
    preWeddingTitle: "Pre-Wedding Celebrations",
    preWeddingDescriptionLead:
      "With our loved ones by our side, We gather at our home in ",
    preWeddingLocation: "Ghataprabha",
    preWeddingDescriptionTail: " to celebrate the beautiful traditions of,",
    haldi: "Haldi",
    haldiDate: "22/12/2026",
    mehendi: "Mehndi",
    ceremony: "CEREMONY",
    familyKicker: "With Dua & Love",
    familyNames: "Ajare & Ammanagi Family",
    dua: "May Allah bless this union with endless love and happiness",
    ameen: "Ameen",
    backToTop: "Back to top",
    playMusic: "Play background music",
    pauseMusic: "Pause background music",
    musicLabel: "Music",
  },
  kn: {
    brideName: "ಶಮೀಮ್ ಆಜರೆ",
    groomName: "ಸಯ್ಯದ್ ಶೋಯೆಬ್ ರೋಷನ್",
    coupleNames: "ಶಮೀಮ್ ಮತ್ತು ರೋಷನ್",
    sealBrideInitial: "ಶ",
    sealGroomInitial: "ರ",
    pageTitle: "ಶಮೀಮ್ ಅಜರೆ ಮತ್ತು ಸಯ್ಯದ್ ಶೋಯೆಬ್ ರೋಷನ್ | ವಿವಾಹ ಆಮಂತ್ರಣ",
    switchLanguage: "EN",
    switchLanguageLabel: "ಭಾಷೆಯನ್ನು ಇಂಗ್ಲಿಷ್‌ಗೆ ಬದಲಾಯಿಸಿ",
    envelopeEyebrow: "ಪ್ರೀತಿ ಮತ್ತು ಒಗ್ಗಟ್ಟಿನ ಸಂಭ್ರಮ",
    envelopeTitle: "ವಿವಾಹ ಆಮಂತ್ರಣ",
    withLove: "ಪ್ರೀತಿಯಿಂದ,",
    invitationOpenLabel: "ವಿವಾಹ ಆಮಂತ್ರಣವನ್ನು ತೆರೆಯಿರಿ",
    invitationHint: "ನಿಮಗೆ ಹೃತ್ಪೂರ್ವಕ ಆಹ್ವಾನ",
    openInvitation: "ಆಮಂತ್ರಣ ತೆರೆಯಿರಿ",
    envelopeTapHint: "ಆಮಂತ್ರಣವನ್ನು ತೆರೆಯಲು ಸೀಲ್ ಅಥವಾ ಬಟನ್ ಒತ್ತಿರಿ",
    invitationKicker: [
      "ಸಹ-ಪರಿವಾರದೊಂದಿಗೆ ನಮ್ಮ ವಿವಾಹ ಸಮಾರಂಭಕ್ಕೆ",
      "ತಮ್ಮನ್ನು ಆತ್ಮೀಯವಾಗಿ ಸ್ವಾಗತಿಸುತ್ತೇವೆ",
    ],
    brideFamily: "ಶಹನಾಜ್ ಮತ್ತು ನಸರುದ್ದೀನ್ ಆಜರೆ ಅವರ ಸುಪುತ್ರಿ",
    and: "ಮತ್ತು",
    groomFamily: "ಝಾಕಿಯಾ ಮತ್ತು ಸಯ್ಯದ್ ಹಫೀಜ್ ಅವರ ಸುಪುತ್ರ",
    presence: [
      "ನಮ್ಮ ವಿವಾಹದ ಶುಭ ಸಂದರ್ಭದಲ್ಲಿ,",
      "ಜೀವನ ಪರ್ಯಂತ ಪ್ರೀತಿಯ ಶುಭಾರಂಭ ಹಾಗೂ ಒಟ್ಟಾಗಿ ಬಾಳುವ ಹಾರೈಕೆಯೊಂದಿಗೆ",
    ],
    weekday: "ಶನಿವಾರ",
    month: "ಡಿಸೆಂಬರ್",
    hijriDate: "17 ರಜಬ್ 1448 ಹಿಜರಿ",
    inshaAllah: "إن شاء الله",
    dateRevealHint: "ವಿವಾಹದ ದಿನಾಂಕವನ್ನು ತಿಳಿಯಲು ಇಲ್ಲಿ ಸ್ಪರ್ಶಿಸಿ",
    dateRevealLabel: "ವಿವಾಹದ ದಿನಾಂಕವನ್ನು ತಿಳಿಯಲು ಇಲ್ಲಿ ಸ್ಪರ್ಶಿಸಿ",
    dateRevealedLabel: "ವಿವಾಹದ ದಿನಾಂಕ: ಶನಿವಾರ, ಡಿಸೆಂಬರ್ 26, 2026",
    venueRevealHint: "ಸ್ಥಳವನ್ನು ತಿಳಿಯಲು ಇಲ್ಲಿ ಸ್ಪರ್ಶಿಸಿ",
    venueRevealLabel: "ಸ್ಥಳವನ್ನು ತಿಳಿಯಲು ಇಲ್ಲಿ ಸ್ಪರ್ಶಿಸಿ",
    venueRevealedLabel:
      "ಸ್ಥಳದ ವಿವರಗಳು: ಕ್ರೌನ್ ಪೆವಿಲಿಯನ್ಸ್ – II, ಗೇಟ್ ಸಂಖ್ಯೆ 5, ಪ್ಯಾಲೇಸ್ ಗ್ರೌಂಡ್ಸ್, ಬಳ್ಳಾರಿ ರಸ್ತೆ, ಜಯಮಹಲ್, ಬೆಂಗಳೂರು – 560006",
    weddingDay: "ವಿವಾಹದ ದಿನ",
    nikahValima: "ನಿಕಾಹ್ ಮತ್ತು ವಲೀಮಾ",
    nikah: "ನಿಕಾಹ್ ಸಮಾರಂಭ",
    valima: "ವಲೀಮಾ / ಔತಣಕೂಟ",
    nikahTime: "6:00 PM – 7:00 PM",
    valimaTime: "7:30 PM ನಂತರ",
    venue: "ಕ್ರೌನ್ ಪೆವಿಲಿಯನ್ಸ್ – II",
    gate: "ಗೇಟ್ ಸಂಖ್ಯೆ 5, ಪ್ಯಾಲೇಸ್ ಗ್ರೌಂಡ್ಸ್",
    road: "ಬಳ್ಳಾರಿ ರಸ್ತೆ, ಜಯಮಹಲ್",
    city: "ಬೆಂಗಳೂರು – 560006",
    mapLink: "ನಕ್ಷೆ ತೆರೆಯಲು ಇಲ್ಲಿ ಒತ್ತಿರಿ",
    preWeddingTitle: "ವಿವಾಹ ಪೂರ್ವ ಸಂಭ್ರಮ",
    preWeddingDescriptionLead:
      "ನಮ್ಮ ಆತ್ಮೀಯರೊಂದಿಗೆ ಮದುವೆಯ ಸುಂದರ ಸಂಪ್ರದಾಯಗಳನ್ನು ಸಂಭ್ರಮದಿಂದ ಆಚರಿಸಲು",
    preWeddingLocation: "ಘಟಪ್ರಭಾ",
    preWeddingDescriptionTail: "ದ ನಮ್ಮ ಸ್ವಗೃಹದಲ್ಲಿ ಸೇರುತ್ತೇವೆ.",
    haldi: "ಅರಿಷಿಣ",
    haldiDate: "22/12/2026",
    mehendi: "ಮೆಹಂದಿ",
    ceremony: "ಸಮಾರಂಭ",
    familyKicker: "ದುಆ ಮತ್ತು ಪ್ರೀತಿಯೊಂದಿಗೆ",
    familyNames: "ಆಜರೆ & ಅಮ್ಮಣಗಿ ಕುಟುಂಬ",
    dua: "ಈ ದಾಂಪತ್ಯ ಜೀವನಕ್ಕೆ ಅಪಾರ ಪ್ರೀತಿ ಮತ್ತು ಸಂತೋಷವನ್ನು ಅಲ್ಲಾಹನು ಕರುಣಿಸಲಿ.",
    ameen: "ಆಮೀನ್",
    backToTop: "ಮೇಲಕ್ಕೆ ಹಿಂತಿರುಗಿ",
    playMusic: "ಹಿನ್ನೆಲೆ ಸಂಗೀತವನ್ನು ಪ್ಲೇ ಮಾಡಿ",
    pauseMusic: "ಹಿನ್ನೆಲೆ ಸಂಗೀತವನ್ನು ವಿರಾಮಗೊಳಿಸಿ",
    musicLabel: "ಸಂಗೀತ",
  },
};

function Ornament({ children = "❧" }) {
  return <div className="ornament" aria-hidden="true">{children}</div>;
}

function Envelope({ onOpen, isOpening, language, t, onToggleLanguage }) {
  return (
    <main className={`envelope-screen language-${language}`} lang={language}>
      <div className="envelope-glow" />
      <div className={`envelope-intro ${isOpening ? "is-opening" : ""}`}>
        <button
          className="language-toggle envelope-language-toggle"
          type="button"
          onClick={onToggleLanguage}
          aria-label={t.switchLanguageLabel}
        >
          {t.switchLanguage}
        </button>
        <p className="eyebrow">{t.envelopeEyebrow}</p>
        <div className={`envelope ${isOpening ? "is-opening" : ""}`}
          onClick={onOpen}
          role="button"
          tabIndex={0}
          onKeyDown={(event) => {
            if (event.key === "Enter" || event.key === " ") {
              event.preventDefault();
              onOpen();
            }
          }}
          aria-label={t.invitationOpenLabel}
        >
          <div className="envelope-back" />

          <div className="envelope-letter">
            <span className="letter-bismillah arabic-calligraphy">﷽</span>
            <span className="letter-small">{t.envelopeTitle}</span>
            <span className="letter-names">{t.coupleNames}</span>
          </div>

          <div className="envelope-front">
            <div className="envelope-border" />
            <span className="envelope-front-text">{t.withLove}</span>
            <span className="envelope-front-names">{t.coupleNames}</span>
          </div>

          <div className="envelope-flap" />

          <div className="wax-seal">
            {t.sealBrideInitial}<span>&</span>{t.sealGroomInitial}
          </div>
        </div>

        <p className="open-hint">{t.invitationHint}</p>
        <button className="open-button" onClick={onOpen}>
          <span className="button-sparkle">✧</span>
          {t.openInvitation}
          <span className="button-sparkle">✧</span>
        </button>
        <p className="tiny-note">{t.envelopeTapHint}</p>
      </div>
      <div className="envelope-corner corner-left">❧</div>
      <div className="envelope-corner corner-right">❧</div>
    </main>
  );
}

function App() {
  const [isOpen, setIsOpen] = useState(false);
  const [isOpening, setIsOpening] = useState(false);
  const [isDateRevealed, setIsDateRevealed] = useState(false);
  const [isVenueRevealed, setIsVenueRevealed] = useState(false);
  const [language, setLanguage] = useState("en");
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);
  const audioRef = useRef(null);
  const t = translations[language];

  useEffect(() => {
    document.documentElement.lang = language;
    document.title = t.pageTitle;
  }, [language, t.pageTitle]);

  useEffect(() => {
    if (!isOpen) return undefined;

    const sections = document.querySelectorAll(".reveal-on-scroll");
    if (!("IntersectionObserver" in window)) {
      sections.forEach((section) => section.classList.add("is-visible"));
      return undefined;
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [isOpen]);

  const toggleLanguage = () => {
    setLanguage((current) => (current === "en" ? "kn" : "en"));
  };

  const startMusic = () => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.volume = 0.24;

    try {
      audio.play()
        .catch(() => setIsMusicPlaying(false));
    } catch {
      setIsMusicPlaying(false);
    }
  };

  const toggleMusic = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (audio.paused) {
      startMusic();
    } else {
      audio.pause();
    }
  };

  const handleMusicError = () => {
    setIsMusicPlaying(false);
  };

  const openInvitation = () => {
    if (isOpening || isOpen) return;

    startMusic();
    setIsOpening(true);

    const openingDuration = window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ? 0
      : 1050;
    window.setTimeout(() => {
      setIsOpen(true);
    }, openingDuration);
  };

  return (
    <>
      <audio
        hidden
        ref={audioRef}
        src={`${import.meta.env.BASE_URL}audio/wedding-music.mp3`}
        loop
        preload="none"
        onPlay={() => setIsMusicPlaying(true)}
        onPause={() => setIsMusicPlaying(false)}
        onError={handleMusicError}
      />
      {!isOpen ? (
        <Envelope
          onOpen={openInvitation}
          isOpening={isOpening}
          language={language}
          t={t}
          onToggleLanguage={toggleLanguage}
        />
      ) : (
        <div className={`invitation-page language-${language}`} lang={language}>
          <div className="page-content">
            <div className="utility-controls">
              <button
                className="language-toggle"
                type="button"
                onClick={toggleLanguage}
                aria-label={t.switchLanguageLabel}
              >
                {t.switchLanguage}
              </button>
              <button
                className="music-toggle"
                type="button"
                onClick={toggleMusic}
                aria-label={isMusicPlaying ? t.pauseMusic : t.playMusic}
                aria-pressed={isMusicPlaying}
              >
                <span aria-hidden="true">{isMusicPlaying ? "♫" : "♪"}</span>
                {t.musicLabel}
              </button>
            </div>

            <header className="hero-card">
              <div className="hero-frame">
                <div className="floral floral-top-left">❀</div>
                <div className="floral floral-top-right">✿</div>
                <div className="floral floral-bottom-left">✿</div>
                <div className="floral floral-bottom-right">❀</div>

                <p className="bismillah arabic-calligraphy">﷽</p>
                <Ornament>✧ ❧ ✧</Ornament>

                <p className="invitation-kicker">
                  {t.invitationKicker[0]}
                  <br />
                  {t.invitationKicker[1]}
                </p>

                <h1 className="bride-name">{t.brideName}</h1>
                <p className="family-line">{t.brideFamily}</p>

                <div className="and-divider">
                  <span />
                  <b>{t.and}</b>
                  <span />
                </div>

                <h2 className="groom-name">{t.groomName}</h2>
                <p className="family-line">{t.groomFamily}</p>

                <Ornament>❧ ✧ ❧</Ornament>

                <p className="presence-line">
                  {t.presence[0]}
                  <br />
                  {t.presence[1]}
                </p>

                <button
                  className={`date-reveal ${isDateRevealed ? "is-revealed" : ""}`}
                  type="button"
                  onClick={() => setIsDateRevealed((revealed) => !revealed)}
                  aria-label={isDateRevealed ? t.dateRevealedLabel : t.dateRevealLabel}
                  aria-pressed={isDateRevealed}
                >
                  <span className="date-reveal-inner">
                    <span className="date-reveal-face date-reveal-front">
                      <span className="date-reveal-hint">
                        <span className="date-reveal-copy">{t.dateRevealHint}</span>
                        <span> </span>
                        <span className="date-reveal-hand" aria-hidden="true">👆</span>
                      </span>
                    </span>
                    <span className="date-reveal-face date-reveal-back" aria-hidden="true">
                      <span className="date-day">{t.weekday}</span>
                      <strong>26</strong>
                      <span className="date-month">{t.month} 2026</span>
                    </span>
                  </span>
                </button>

                <p className="hijri-date">{t.hijriDate}</p>
                <p className="bismillah arabic-calligraphy">إن شاء الله</p>
              </div>
            </header>

            <section className="wedding-section section-wrap reveal-on-scroll">
              <div className="section-heading">
                <span className="section-kicker">{t.weddingDay}</span>
                <h2>{t.nikahValima}</h2>
                <Ornament>✧ ❀ ✧</Ornament>
              </div>

              <article className="wedding-card">
                <div className="wedding-timings">
                  <div className="timing-row">
                    <span className="timing-icon" aria-hidden="true">
                      <svg viewBox="0 0 24 24" focusable="false">
                        <path d="M19.2 14.4A8.2 8.2 0 0 1 9.6 4.8a8.6 8.6 0 1 0 9.6 9.6Z" />
                      </svg>
                    </span>
                    <div>
                      <p className="timing-label">{t.nikah}</p>
                      <p className="timing-time">{t.nikahTime}</p>
                    </div>
                  </div>
                  <div className="timing-row">
                    <span className="timing-icon">✧</span>
                    <div>
                      <p className="timing-label">{t.valima}</p>
                      <p className="timing-time">{t.valimaTime}</p>
                    </div>
                  </div>
                </div>

                <div className="wedding-venue">
                  <button
                    className={`date-reveal venue-reveal ${isVenueRevealed ? "is-revealed" : ""}`}
                    type="button"
                    onClick={() => setIsVenueRevealed((revealed) => !revealed)}
                    aria-label={isVenueRevealed ? t.venueRevealedLabel : t.venueRevealLabel}
                    aria-pressed={isVenueRevealed}
                  >
                    <span className="date-reveal-inner">
                      <span
                        className="date-reveal-face date-reveal-front"
                        aria-hidden={isVenueRevealed}
                      >
                        <span className="date-reveal-hint">                          
                          <span className="date-reveal-copy">{t.venueRevealHint}</span>
                          <span> </span>
                          <span className="date-reveal-hand" aria-hidden="true">👆</span>
                        </span>
                      </span>
                      <span
                        className="date-reveal-face date-reveal-back venue-reveal-back"
                        aria-hidden={!isVenueRevealed}
                      >
                        <span className="venue-icon" aria-hidden="true">
                          <svg viewBox="0 0 24 24" focusable="false">
                            <path d="M12 21s7-6.1 7-12a7 7 0 1 0-14 0c0 5.9 7 12 7 12Z" />
                            <circle cx="12" cy="9" r="2.3" />
                          </svg>
                        </span>
                        <span className="venue-name">{t.venue}</span>
                        <span className="venue-details-line">{t.gate}</span>
                        <span className="venue-details-line">{t.road}</span>
                        <span className="venue-details-line">{t.city}</span>
                      </span>
                    </span>
                  </button>
                  {isVenueRevealed && (
                    <a className="map-link" href={mapUrl} target="_blank" rel="noreferrer">
                      <span>↗</span> {t.mapLink}
                    </a>
                  )}
                </div>
              </article>
            </section>

            <section className="events-section section-wrap reveal-on-scroll">
              <div className="section-heading">
                <h2>{t.preWeddingTitle}</h2>
                <Ornament>✧ ❀ ✧</Ornament>
              </div>

              <div className="celebration-card">
                <div className="celebration-ornament" aria-hidden="true">
                  <span className="celebration-yellow">✿</span>
                  <span className="celebration-divider">❧</span>
                  <span className="celebration-green">❋</span>
                </div>

                <p className="celebration-description">
                  {t.preWeddingDescriptionLead}
                  <span className="location-highlight">{t.preWeddingLocation}</span>
                  {t.preWeddingDescriptionTail}
                </p>

                <div className="celebration-names">
                  <div className="celebration-name haldi-name">
                    <span aria-hidden="true">✿</span>
                    <p>{t.haldi}</p>
                  </div>
                  <span className="celebration-ampersand" aria-hidden="true">&amp;</span>
                  <div className="celebration-name mehendi-name">
                    <span aria-hidden="true">❋</span>
                    <p>{t.mehendi}</p>
                  </div>
                </div>
                <p className="celebration-ceremony">{t.ceremony}</p>
                <p className="celebration-haldi-date">{t.haldiDate}</p>
              </div>
            </section>

            <section className="family-section section-wrap reveal-on-scroll">
              <div className="section-heading">
                <span className="section-kicker">{t.familyKicker}</span>
                <Ornament>✧ ❀ ✧</Ornament>
              </div>
              <div className="family-card blessing-card">
                <p className="family-names">{t.familyNames}</p>
                <Ornament>❧ ✧ ❧</Ornament>
                <p className="dua">{t.dua}</p>
                <p className="blessing-ameen">{t.ameen}</p>
              </div>
            </section>

            <footer className="page-footer">
              <p className="arabic-calligraphy">بَارَكَ اللَّهُ لَكُمَا</p>
              <span className="footer-heart">✧</span>
            </footer>

            <button
              className="back-to-top"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              aria-label={t.backToTop}
            >
              ↑
            </button>
          </div>
        </div>
      )}
    </>
  );
}

export default App;
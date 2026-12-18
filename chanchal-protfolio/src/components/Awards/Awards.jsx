import React, { useState, useEffect, useRef } from "react";
import "./Awards.css";

/* =========================================================
   REAL AWARDS & CERTIFICATES (public/images/awards)
   Factually verified from original certificates and ceremony photos:
   1. Pratibha Khoj Season 2 Trophy & Certificate
   2. Pratibha Khoj Season 2 Certificate of Merit
   3. Mother's Day Painting Competition Certificate (2nd Place)
   4. Felicitation & Award Presentation Ceremony Photo
   5. State Level Recognition Certificate
   ========================================================= */
const AWARDS_DATA = [
  {
    id: "trophy-bikaner-news",
    title: "Pratibha Khoj Trophy & Certificate",
    event: "Pratibha Khoj Season 2 — Painting Competition",
    organization: "The Bikaner News",
    year: "Season 2",
    image: "/images/awards/chanchal-featured-1%20(9).jpeg",
  },
  {
    id: "bikaner-news-cert",
    title: "Certificate of Merit",
    event: "State Level Talent Search Painting Competition",
    organization: "The Bikaner News",
    year: "State Level",
    image: "/images/awards/chanchal-featured-1%20(15).jpeg",
  },
  {
    id: "mothers-day-cert",
    title: "Certificate of Achievement",
    event: "Mother's Day Event Painting Competition",
    organization: "Sayona Sangeet Shikshan Sansthan",
    year: "2nd Place",
    image: "/images/awards/chanchal-featured-1%20(1).jpeg",
  },
  {
    id: "award-ceremony",
    title: "Award Presentation Ceremony",
    event: "Official Felicitation & Trophy Presentation",
    organization: "Sayona Sangeet Shikshan Sansthan, Bikaner",
    year: "Felicitation",
    image: "/images/awards/chanchal-featured-1%20(16).jpeg",
  },
  {
    id: "recognition-cert",
    title: "Certificate of Recognition",
    event: "State Level Art Competition & Exhibition",
    organization: "The Bikaner News & Sayona Sansthan",
    year: "Special Honor",
    image: "/images/awards/chanchal-featured-1%20(15).jpeg",
  },
];

export default function Awards() {
  const [selectedAward, setSelectedAward] = useState(null);
  const [activeHoverIndex, setActiveHoverIndex] = useState(null);
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);
  const scrollTrackRef = useRef(null);

  // Intersection observer for section entrance
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      {
        threshold: 0.15,
        rootMargin: "0px 0px -40px 0px",
      }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  // Smooth horizontal scroll helpers for mobile / tablet
  const handleScrollLeft = () => {
    if (scrollTrackRef.current) {
      scrollTrackRef.current.scrollBy({ left: -260, behavior: "smooth" });
    }
  };

  const handleScrollRight = () => {
    if (scrollTrackRef.current) {
      scrollTrackRef.current.scrollBy({ left: 260, behavior: "smooth" });
    }
  };

  return (
    <section
      ref={sectionRef}
      id="awards"
      className={`awards-gallery-section ${isVisible ? "is-visible" : ""}`}
      aria-label="Awards and Achievements"
    >
      {/* Background ambient lighting vignette */}
      <div className="awards-bg-ambient" />

      {/* Top track light cornice rail with spotlight fixtures */}
      <div className="gallery-ceiling-cornice">
        <div className="ceiling-light-track" />
      </div>

      <div className="awards-gallery-container">
        {/* =========================================================
            LEFT COLUMN: Gold Label & Milestones Heading
            ========================================================= */}
        <div className="awards-hero-sidebar">
          {/* Small Gold Eyebrow Label */}
          <div className="awards-eyebrow-wrap">
            <span className="awards-eyebrow-dot" />
            <span className="awards-eyebrow">AWARDS & ACHIEVEMENTS</span>
          </div>

          {/* Heading matching the reference image */}
          <h2 className="awards-main-heading">
            <span className="heading-text">Milestones of My Journey.</span>
          </h2>
        </div>

        {/* =========================================================
            RIGHT COLUMN: Luxury Horizontal Gallery Shelf with 3D Frames
            ========================================================= */}
        <div className="awards-shelf-stage">
          {/* Subtle scroll arrows for mobile & tablet */}
          <button
            type="button"
            className="shelf-nav-btn shelf-nav-prev"
            onClick={handleScrollLeft}
            aria-label="Scroll awards left"
          >
            ‹
          </button>
          <button
            type="button"
            className="shelf-nav-btn shelf-nav-next"
            onClick={handleScrollRight}
            aria-label="Scroll awards right"
          >
            ›
          </button>

          {/* Scrollable track of frames */}
          <div
            ref={scrollTrackRef}
            className="awards-frames-track"
            role="region"
            aria-label="Framed awards gallery"
          >
            {/* Left botanical accent plant resting on the shelf */}
            <div className="shelf-botanical-accent plant-left" aria-hidden="true">
              <svg
                width="42"
                height="62"
                viewBox="0 0 42 62"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                {/* Ceramic vase */}
                <ellipse cx="21" cy="54" rx="8" ry="4" fill="#18130d" stroke="#dfb26a" strokeWidth="0.8" />
                <path d="M15 54 C15 48 18 44 21 44 C24 44 27 48 27 54 Z" fill="#201a14" />
                {/* Green branches & leaves */}
                <path d="M21 44 Q20 30 14 18" stroke="#486338" strokeWidth="1.5" strokeLinecap="round" />
                <path d="M21 38 Q25 28 32 20" stroke="#3b522d" strokeWidth="1.3" strokeLinecap="round" />
                <path d="M20 28 Q18 16 22 8" stroke="#4e6d3c" strokeWidth="1.2" strokeLinecap="round" />
                <ellipse cx="12" cy="16" rx="4" ry="2.2" transform="rotate(-30 12 16)" fill="#688b48" />
                <ellipse cx="18" cy="24" rx="3.5" ry="2" transform="rotate(-15 18 24)" fill="#7ca056" />
                <ellipse cx="32" cy="18" rx="4.5" ry="2.2" transform="rotate(35 32 18)" fill="#5e8040" />
                <ellipse cx="26" cy="28" rx="3.5" ry="1.8" transform="rotate(20 26 28)" fill="#7ca056" />
                <ellipse cx="22" cy="7" rx="3.5" ry="1.8" transform="rotate(-10 22 7)" fill="#8bb362" />
              </svg>
            </div>

            {/* The 5 Framed Awards under overhead spotlights */}
            {AWARDS_DATA.map((award, index) => {
              const isHovered = activeHoverIndex === index;

              return (
                <div
                  key={award.id}
                  className={`gallery-frame-bay ${isHovered ? "is-hovered" : ""}`}
                  onMouseEnter={() => setActiveHoverIndex(index)}
                  onMouseLeave={() => setActiveHoverIndex(null)}
                  onClick={() => setSelectedAward(award)}
                  role="button"
                  tabIndex={0}
                  aria-label={`View ${award.title} (${award.organization})`}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      setSelectedAward(award);
                    }
                  }}
                >
                  {/* Overhead brass gallery spotlight fixture */}
                  <div className="frame-overhead-spotlight">
                    <div className="spotlight-lamp-fixture" />
                    <div className="spotlight-beam-cone" />
                  </div>

                  {/* Hanging wall wire & loop */}
                  <div className="frame-wall-hanger" aria-hidden="true">
                    <span className="hanger-nail-dot" />
                    <span className="hanger-wire left-wire" />
                    <span className="hanger-wire right-wire" />
                  </div>

                  {/* The Ornate 3D Gold Picture Frame */}
                  <div className="gallery-gold-frame">
                    {/* Outer beveled gold molding */}
                    <div className="frame-outer-molding">
                      {/* Inner gold fillet trim */}
                      <div className="frame-gold-fillet">
                        {/* Museum cream/ivory passe-partout matting */}
                        <div className="frame-museum-mat">
                          {/* Inner bevel bevel shadow */}
                          <div className="frame-art-aperture">
                            <img
                              src={award.image}
                              alt={award.title}
                              className="frame-cert-image"
                              loading="lazy"
                            />
                            {/* Glass glare sheen reflection */}
                            <div className="frame-glass-glare" />
                            {/* Inspection hover badge */}
                            <div className="frame-inspect-badge">
                              <span>Inspect</span>
                              <span className="inspect-arrow">↗</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Subtle reflection on the polished gallery shelf beneath */}
                  <div className="frame-shelf-reflection" aria-hidden="true">
                    <img
                      src={award.image}
                      alt=""
                      className="reflection-thumb-img"
                    />
                    <div className="reflection-fade-overlay" />
                  </div>
                </div>
              );
            })}

            {/* Right botanical accent plant resting on the shelf */}
            <div className="shelf-botanical-accent plant-right" aria-hidden="true">
              <svg
                width="46"
                height="64"
                viewBox="0 0 46 64"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                {/* Ceramic pot */}
                <ellipse cx="23" cy="55" rx="9" ry="4" fill="#16120e" stroke="#dfb26a" strokeWidth="0.8" />
                <path d="M16 55 C16 48 19 43 23 43 C27 43 30 48 30 55 Z" fill="#221b15" />
                {/* Potted plant greenery */}
                <path d="M23 43 Q22 28 16 16" stroke="#486338" strokeWidth="1.5" strokeLinecap="round" />
                <path d="M23 37 Q28 26 36 17" stroke="#3b522d" strokeWidth="1.4" strokeLinecap="round" />
                <path d="M22 26 Q24 14 27 6" stroke="#4e6d3c" strokeWidth="1.2" strokeLinecap="round" />
                <ellipse cx="14" cy="14" rx="4.5" ry="2.2" transform="rotate(-35 14 14)" fill="#688b48" />
                <ellipse cx="19" cy="22" rx="4" ry="2" transform="rotate(-15 19 22)" fill="#7ca056" />
                <ellipse cx="36" cy="16" rx="4.8" ry="2.4" transform="rotate(35 36 16)" fill="#5e8040" />
                <ellipse cx="30" cy="26" rx="3.8" ry="2" transform="rotate(20 30 26)" fill="#7ca056" />
                <ellipse cx="27" cy="5" rx="3.5" ry="1.8" transform="rotate(10 27 5)" fill="#8bb362" />
              </svg>
            </div>
          </div>

          {/* The Museum Gallery Wooden Shelf Ledge */}
          <div className="gallery-shelf-ledge">
            <div className="shelf-top-highlight" />
            <div className="shelf-front-face" />
            <div className="shelf-under-shadow" />
          </div>
        </div>
      </div>

      {/* =========================================================
          HIGH-RESOLUTION CERTIFICATE INSPECTION LIGHTBOX MODAL
          ========================================================= */}
      {selectedAward && (
        <div
          className="awards-modal-overlay"
          onClick={() => setSelectedAward(null)}
          role="dialog"
          aria-modal="true"
        >
          <div
            className="awards-modal-content"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="modal-close-button"
              onClick={() => setSelectedAward(null)}
              aria-label="Close certificate inspector"
            >
              ✕
            </button>

            <div className="modal-cert-viewer">
              <img
                src={selectedAward.image}
                alt={selectedAward.title}
                className="modal-cert-full-image"
              />
            </div>

            <div className="modal-info-stripe">
              <div className="modal-meta-left">
                <span className="modal-org-label">{selectedAward.organization}</span>
                <h3 className="modal-cert-title">{selectedAward.title}</h3>
                <p className="modal-event-name">{selectedAward.event}</p>
              </div>
              <div className="modal-meta-right">
                <span className="modal-honor-tag">{selectedAward.year}</span>
                <span className="modal-artist-sign">Chanchal Swami</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

import React from "react";
import "./Footer.css";

const FOOTER_LINKS = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Artwork", href: "#artwork" },
  { name: "Gallery", href: "#gallery" },
  { name: "Awards", href: "#awards" },
  { name: "Contact", href: "#contact" },
];

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer className="footer-section" aria-label="Site Footer">
      {/* Background ambient lighting vignette */}
      <div className="footer-ambient-glow" />

      <div className="footer-container">
        {/* =========================================================
            TOP ROW: Brand, Location & Navigation Links
            ========================================================= */}
        <div className="footer-top-row">
          {/* Brand & Artist Identity */}
          <div className="footer-brand-col">
            <div className="footer-logo">
              <span className="footer-logo-mark">C</span>
              <span className="footer-logo-text">CHANCHAL</span>
            </div>
            <p className="footer-artist-title">Contemporary Artist</p>
            <div className="footer-location">
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#dfb26a"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                <circle cx="12" cy="10" r="3" />
              </svg>
              <span>Bikaner, Rajasthan, India</span>
            </div>
          </div>

          {/* Quick Navigation Links */}
          <div className="footer-nav-col">
            <span className="footer-nav-heading">NAVIGATION</span>
            <nav className="footer-nav-links" aria-label="Footer Navigation">
              {FOOTER_LINKS.map((link) => (
                <a key={link.name} href={link.href} className="footer-link">
                  <span className="link-text">{link.name}</span>
                  <span className="link-hover-dot">✦</span>
                </a>
              ))}
            </nav>
          </div>

          {/* Back to Top Quick Action */}
          <div className="footer-back-to-top">
            <button
              onClick={scrollToTop}
              className="back-to-top-btn"
              aria-label="Scroll back to top of the page"
            >
              <span>Back to Top</span>
              <span className="top-arrow-icon">
                <svg
                  width="13"
                  height="13"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="m18 15-6-6-6 6" />
                </svg>
              </span>
            </button>
          </div>
        </div>

        {/* =========================================================
            BOTTOM ROW: Copyright & Studio Mark
            ========================================================= */}
        <div className="footer-bottom-row">
          <p className="footer-copyright">
            © 2026 Chanchal Swami. All rights reserved.
          </p>
          <p className="footer-studio-mark">
            Hand-drawn with devotion • Original Artworks
          </p>
        </div>
      </div>
    </footer>
  );
}

import React, { useEffect, useState, useRef } from "react";
import "./Hero.css";

export default function Hero() {
  const [isVisible, setIsVisible] = useState(false);
  const videoRef = useRef(null);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  // Ensure autoplay works even if browser blocks initial play
  useEffect(() => {
    const video = videoRef.current;
    if (video) {
      video.play().catch(() => {});
    }
  }, []);

  return (
    <section className="hero-section" id="home" aria-label="Hero Section">
      {/* ─── Cinematic Video Background ─── */}
      <div className="hero-video-wrap">
        <video
          ref={videoRef}
          className="hero-video"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          aria-hidden="true"
        >
          <source src="/videos/hero-sketch.mp4" type="video/mp4" />
        </video>
      </div>

      {/* ─── Dark gradient overlay for text contrast ─── */}
      <div className="hero-overlay" />

      {/* ─── Cinematic ambient layers ─── */}
      <div className="hero-vignette" />
      <div className="hero-grain" />

      <div className={`hero-container ${isVisible ? "is-visible" : ""}`}>
        {/* =========================================================
            LEFT SIDE: Headline, Script Name, Tagline, CTAs
            ========================================================= */}
        <div className="hero-content">
          {/* Eyebrow accent */}
          <div className="hero-eyebrow">
            <span className="hero-eyebrow-line" />
            <span className="hero-eyebrow-text">THE STUDIO</span>
          </div>

          {/* Main headline */}
          <h1 className="hero-title">
            <span className="hero-title-main">ART IN THE</span>
            <span className="hero-title-accent">MAKING.</span>
          </h1>

          {/* Script artist name */}
          <div className="hero-artist-name">
            <span className="hero-name-script">Chanchal Swami</span>
          </div>

          {/* Tagline */}
          <p className="hero-tagline">
            Where pencil meets emotion — every stroke tells a story, every shadow
            holds a secret. Step into a world drawn by hand, felt by heart.
          </p>

          {/* Action Buttons */}
          <div className="hero-actions">
            <a href="#artwork" className="hero-btn-primary">
              <span className="hero-btn-text">Explore Artwork</span>
              <span className="hero-btn-icon">
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M5 12h14" />
                  <path d="m12 5 7 7-7 7" />
                </svg>
              </span>
            </a>

            <a href="#about" className="hero-btn-secondary">
              <span>About the Artist</span>
            </a>
          </div>

          {/* Scroll Down Indicator */}
          <div className="hero-scroll-wrap">
            <a href="#about" className="hero-scroll-indicator" aria-label="Scroll to discover">
              <span className="hero-scroll-line" />
              <span className="hero-scroll-text">Scroll</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

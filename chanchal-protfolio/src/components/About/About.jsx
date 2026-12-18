import React, { useEffect, useRef, useState } from "react";
import "./About.css";

const SKILL_CARDS = [
  {
    id: "pencil-sketching",
    title: "PENCIL SKETCHING",
    subtitle: "(My primary medium)",
    icon: (
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M17 3a2.828 2.828 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3z" />
        <path d="m15 5 4 4" />
      </svg>
    ),
  },
  {
    id: "portrait-drawing",
    title: "PORTRAIT DRAWING",
    subtitle: "(Emotions in every detail)",
    icon: (
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <circle cx="12" cy="8" r="5" />
        <path d="M20 21a8 8 0 0 0-16 0" />
        <path d="M12 13v3" />
      </svg>
    ),
  },
  {
    id: "colour-painting",
    title: "COLOUR PAINTING",
    subtitle: "(Pigments & chromatic harmony)",
    icon: (
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <circle cx="13.5" cy="6.5" r=".5" fill="currentColor" />
        <circle cx="17.5" cy="10.5" r=".5" fill="currentColor" />
        <circle cx="8.5" cy="7.5" r=".5" fill="currentColor" />
        <circle cx="6.5" cy="12.5" r=".5" fill="currentColor" />
        <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.992 6.012 17.461 2 12 2z" />
      </svg>
    ),
  },
  {
    id: "poster-art",
    title: "POSTER ART",
    subtitle: "(Visual narrative & composition)",
    icon: (
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect width="18" height="18" x="3" y="3" rx="2" />
        <path d="m3 9 18 0" />
        <path d="M9 21V9" />
      </svg>
    ),
  },
];

export default function About() {
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      {
        threshold: 0.12,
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

  return (
    <section
      ref={sectionRef}
      id="about"
      className={`about-section ${isVisible ? "is-visible" : ""}`}
      aria-label="About Chanchal"
    >
      {/* Cinematic Background Video Layer (like Hero section) */}
      <div className="about-video-wrap">
        <video
          className="about-bg-video"
          src="/videos/about-sketchbook.mp4"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          aria-label="About section sketchbook background visual"
        />
        <div className="about-video-overlay" />
        <div className="about-video-vignette" />
      </div>

      {/* Ambient background studio atmosphere */}
      <div className="about-ambient-glow" />

      <div className="about-layout-grid">
        {/* =========================================================
            ZONE 1 (LEFT): Editorial Heading, Bio, Credentials & CTA
            ========================================================= */}
        <div className="about-left-col">
          {/* Eyebrow */}
          <div className="about-eyebrow-box">
            <span className="eyebrow-accent-dot" />
            <span className="eyebrow-text">THE ARTIST</span>
          </div>

          {/* Main Heading with Script Accent matching reference */}
          <h2 className="about-heading">
            <span className="heading-main">About</span>
            <span className="heading-script">Chanchal.</span>
          </h2>

          {/* Supporting Creative Heading */}
          <p className="about-quote">“Turning observation into expression.”</p>

          {/* Factual Artist Introduction */}
          <p className="about-bio">
            Chanchal Swami is an artist from Bikaner, Rajasthan, with a
            Bachelor of Arts from MGSU, Bikaner. Her artistic practice includes
            pencil sketching, portrait drawing, colour painting and poster art.
          </p>

          {/* Education & Location Credentials */}
          <div className="about-credentials">
            <div className="credential-pill">
              <span className="credential-label">EDUCATION</span>
              <span className="credential-value">
                Bachelor of Arts — <em>MGSU, Bikaner</em>
              </span>
            </div>

            <div className="credential-pill">
              <span className="credential-label">LOCATION</span>
              <span className="credential-value">Bikaner, Rajasthan, India</span>
            </div>
          </div>

          {/* Luxury CTA matching reference "My Journey →" button */}
          <div className="about-action-wrap">
            <a href="#artwork" className="about-journey-button">
              <span>Explore Art</span>
              <span className="journey-arrow-circle">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14" />
                  <path d="m12 5 7 7-7 7" />
                </svg>
              </span>
            </a>
          </div>
        </div>

        {/* =========================================================
            ZONE 2 (CENTER): Open visual stage showcasing the background sketchbook video
            ========================================================= */}
        <div className="about-center-col" aria-hidden="true" />

        {/* =========================================================
            ZONE 3 (RIGHT): 4 Stacked Skill Cards matching reference
            ========================================================= */}
        <div className="about-right-col">
          <div className="skills-stack">
            {SKILL_CARDS.map((skill, index) => (
              <div
                key={skill.id}
                className="skill-glass-card"
                style={{ "--card-stagger": `${index * 0.12}s` }}
              >
                <div className="skill-icon-badge">{skill.icon}</div>
                <div className="skill-text-box">
                  <h3 className="skill-card-title">{skill.title}</h3>
                  <span className="skill-card-subtitle">{skill.subtitle}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

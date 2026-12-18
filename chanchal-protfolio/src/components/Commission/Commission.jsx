import React, { useState, useEffect, useRef } from "react";
import "./Commission.css";

/* =========================================================
   COMMISSION PROCESS STEPS
   ========================================================= */
const PROCESS_STEPS = [
  {
    step: "01",
    title: "Send Your Photo",
    desc: "Share your high-resolution reference photo and tell me your thoughts, orientation, and preferences.",
  },
  {
    step: "02",
    title: "Choose Your Style",
    desc: "Select your preferred artistic medium — realistic pencil sketch, detailed portrait, or colour painting.",
  },
  {
    step: "03",
    title: "Artwork Creation",
    desc: "Handcrafted stroke by stroke with patient dedication to facial expression, depth, and fine shading.",
  },
  {
    step: "04",
    title: "Receive Your Artwork",
    desc: "Safely packaged with archival protection to preserve every stroke and delivered directly to your doorstep.",
  },
];

export default function Commission() {
  const [isVisible, setIsVisible] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const sectionRef = useRef(null);
  const visualRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      {
        threshold: 0.1,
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

  const handleMouseMove = (e) => {
    if (!visualRef.current) return;
    const rect = visualRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setMousePos({ x, y });
  };

  const handleMouseLeave = () => {
    setMousePos({ x: 0, y: 0 });
  };

  return (
    <section
      ref={sectionRef}
      id="commission"
      className={`commission-section ${isVisible ? "is-visible" : ""}`}
      aria-label="Commission and Custom Drawing"
    >
      {/* Background ambient lighting vignette */}
      <div className="commission-ambient-glow" />

      <div className="commission-container">
        {/* =========================================================
            LEFT COLUMN: Heading, Process Steps & CTA
            ========================================================= */}
        <div className="commission-text-col">
          {/* Eyebrow */}
          <div className="commission-eyebrow-wrap">
            <span className="commission-eyebrow-dot" />
            <span className="commission-eyebrow">COMMISSION</span>
          </div>

          {/* Heading matching the reference design */}
          <h2 className="commission-heading">
            <span className="commission-heading-line">Have a Portrait</span>
            <span className="commission-heading-line">
              in <span className="commission-script">Mind?</span>
            </span>
          </h2>

          <p className="commission-description">
            Turn your cherished memories, loved ones, or personal vision into a
            timeless hand-drawn artwork. Open for custom portrait commissions
            and original art requests.
          </p>

          {/* 4-Step Process Grid */}
          <div className="commission-process-list">
            {PROCESS_STEPS.map((stepItem, index) => (
              <div
                key={stepItem.step}
                className="process-card"
                style={{ "--step-stagger": `${index * 0.1}s` }}
              >
                <div className="process-header">
                  <span className="process-num">{stepItem.step}</span>
                  <span className="process-dash">—</span>
                  <h3 className="process-title">{stepItem.title}</h3>
                </div>
                <p className="process-desc">{stepItem.desc}</p>
              </div>
            ))}
          </div>

          {/* CTA Button matching reference */}
          <div className="commission-cta-wrap">
            <a href="#contact" className="commission-cta-btn">
              <span>Request a Custom Drawing</span>
              <span className="btn-arrow-circle">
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
                  <path d="M5 12h14" />
                  <path d="m12 5 7 7-7 7" />
                </svg>
              </span>
            </a>
          </div>
        </div>

        {/* =========================================================
            RIGHT COLUMN: Neutral Studio Drawing Board & 3D Materials
            ========================================================= */}
        <div className="commission-visual-col">
          {/* Overhead spotlight beam flare */}
          <div className="studio-spotlight-beam" />

          <div
            ref={visualRef}
            className="studio-stage"
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
          >
            {/* 3D Easel Drawing Board */}
            <div
              className="studio-easel-board"
              style={{
                transform: `perspective(1200px) rotateY(${mousePos.x * 12}deg) rotateX(${
                  -mousePos.y * 10
                }deg) translateY(${mousePos.y * -6}px)`,
              }}
            >
              {/* Outer artisan dark walnut drawing board */}
              <div className="easel-board-wood">
                {/* Brass Paper Clamp at the top */}
                <div className="easel-brass-clamp">
                  <div className="clamp-gold-body">
                    <span className="clamp-screw screw-left" />
                    <span className="clamp-groove" />
                    <span className="clamp-screw screw-right" />
                  </div>
                </div>

                {/* Neutral Textured Archival Drawing Paper */}
                <div className="easel-archival-paper">
                  {/* Subtle graphite grid / guideline watermark */}
                  <div className="paper-texture-overlay" />

                  {/* Minimalist studio paper watermark */}
                  <div className="paper-center-emblem">
                    <div className="emblem-circle">
                      <svg
                        width="38"
                        height="38"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="#dfb26a"
                        strokeWidth="1.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="m18 16 4-4-4-4" />
                        <path d="m6 8-4 4 4 4" />
                        <path d="m14.5 4-5 16" />
                      </svg>
                    </div>
                    <span className="paper-sheet-title">STUDIO ARCHIVAL SHEET</span>
                    <span className="paper-sheet-sub">100% Cotton • Neutral Heavyweight</span>
                  </div>

                  {/* Studio Drafting Pencil Resting Across the Bottom */}
                  <div className="easel-pencil">
                    <div className="pencil-body">
                      <span className="pencil-tip-wood" />
                      <span className="pencil-tip-graphite" />
                      <span className="pencil-shaft" />
                      <span className="pencil-gold-band" />
                      <span className="pencil-eraser" />
                    </div>
                  </div>

                  {/* Pinned Note from Chanchal */}
                  <div className="easel-pinned-note">
                    <span className="note-brass-pin" />
                    <p className="note-text">Handcrafted with devotion ♡</p>
                    <span className="note-signature">Chanchal.</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Floating studio golden dust particles */}
            <div className="studio-sparkle sparkle-1" />
            <div className="studio-sparkle sparkle-2" />
            <div className="studio-sparkle sparkle-3" />
          </div>

          {/* Under-easel studio label */}
          <div className="studio-meta-bar">
            <span className="studio-meta-label">MEDIUMS OFFERED</span>
            <span className="studio-meta-items">
              Pencil Sketch • Portrait Study • Colour Painting
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

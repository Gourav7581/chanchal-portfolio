import React, { useState, useEffect, useRef, useCallback } from "react";
import "./FeaturedArtwork.css";

/* =========================================================
   REAL ARTWORK DATA (public/images/artwork)
   4 curated original drawings by Chanchal Swami:
   - Real pencil sketches & charcoal drawings
   - Clean, verified image paths
   ========================================================= */
const FEATURED_ITEMS = [
  {
    id: "portrait-study",
    title: "Portrait Study",
    medium: "Pencil on Paper",
    image: "/images/artwork/chanchal-featured-1%20(5).jpeg",
    artist: "Chanchal Swami",
  },
  {
    id: "boy-portrait",
    title: "Portrait of a Boy",
    medium: "Pencil Sketch",
    image: "/images/artwork/chanchal-featured-1%20(7).jpeg",
    artist: "Chanchal",
  },
  {
    id: "shiva-sketch",
    title: "Lord Shiva",
    medium: "Charcoal & Pencil",
    image: "/images/artwork/chanchal-featured-1%20(11).jpeg",
    artist: "Chanchal",
  },
  {
    id: "wildlife-study",
    title: "Wildlife Sketch Study",
    medium: "Pencil Sketch",
    image: "/images/artwork/chanchal-featured-3.jpeg",
    artist: "Chanchal",
  },
];

export default function FeaturedArtwork() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const [isPaused, setIsPaused] = useState(false);

  const sectionRef = useRef(null);
  const stageRef = useRef(null);
  const arenaRef = useRef(null);

  // Smooth lerp mouse tilt refs (60fps animation loop)
  const targetTilt = useRef({ x: 0, y: 0 });
  const currentTilt = useRef({ x: 0, y: 0 });
  const animFrameId = useRef(null);
  const autoPlayTimer = useRef(null);
  const touchStartX = useRef(0);

  const currentWork = FEATURED_ITEMS[currentIndex];

  // Check prefers-reduced-motion
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPrefersReducedMotion(mq.matches);
    const onChange = (e) => setPrefersReducedMotion(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  // Section entrance observer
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

  const goToPrev = useCallback(() => {
    setCurrentIndex((prev) => (prev - 1 + FEATURED_ITEMS.length) % FEATURED_ITEMS.length);
  }, []);

  const goToNext = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % FEATURED_ITEMS.length);
  }, []);

  // Auto-scroll every 2.5 seconds (pauses on hover, resets on manual change)
  useEffect(() => {
    if (isPaused || prefersReducedMotion) return;

    autoPlayTimer.current = setInterval(() => {
      goToNext();
    }, 2500);

    return () => {
      if (autoPlayTimer.current) {
        clearInterval(autoPlayTimer.current);
      }
    };
  }, [currentIndex, isPaused, prefersReducedMotion, goToNext]);

  // Pause auto-scroll when tab is hidden, resume when visible
  useEffect(() => {
    const handleVisibility = () => {
      if (document.hidden) {
        setIsPaused(true);
      } else {
        setIsPaused(false);
      }
    };
    document.addEventListener("visibilitychange", handleVisibility);
    return () => document.removeEventListener("visibilitychange", handleVisibility);
  }, []);

  // 60fps Smooth Lerp Mouse Tilt for realistic inertia
  useEffect(() => {
    if (prefersReducedMotion) return;

    let isRunning = true;
    const lerp = (a, b, n) => a + (b - a) * n;

    const animateTilt = () => {
      if (!isRunning) return;

      currentTilt.current.x = lerp(currentTilt.current.x, targetTilt.current.x, 0.08);
      currentTilt.current.y = lerp(currentTilt.current.y, targetTilt.current.y, 0.08);

      if (arenaRef.current) {
        const rx = (-currentTilt.current.y * 7.5).toFixed(2);
        const ry = (currentTilt.current.x * 9.5).toFixed(2);
        const ty = (currentTilt.current.y * -3.5).toFixed(2);
        arenaRef.current.style.transform = `perspective(1400px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(${ty}px)`;
      }

      animFrameId.current = requestAnimationFrame(animateTilt);
    };

    animFrameId.current = requestAnimationFrame(animateTilt);

    return () => {
      isRunning = false;
      if (animFrameId.current) {
        cancelAnimationFrame(animFrameId.current);
      }
    };
  }, [prefersReducedMotion]);

  const handleMouseMove = (e) => {
    if (prefersReducedMotion || !stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    targetTilt.current = { x, y };
  };

  const handleMouseEnter = () => {
    setIsPaused(true);
  };

  const handleMouseLeave = () => {
    targetTilt.current = { x: 0, y: 0 };
    setIsPaused(false);
  };

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "ArrowLeft") {
        goToPrev();
      } else if (e.key === "ArrowRight") {
        goToNext();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [goToPrev, goToNext]);

  // Touch swipe support
  const handleTouchStart = (e) => {
    setIsPaused(true);
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    setIsPaused(false);
    const deltaX = e.changedTouches[0].clientX - touchStartX.current;
    if (deltaX > 40) {
      goToPrev();
    } else if (deltaX < -40) {
      goToNext();
    }
  };

  // Determine 3D carousel slot for each item relative to active index
  const getSlotClass = (idx) => {
    let diff = (idx - currentIndex) % FEATURED_ITEMS.length;
    if (diff < -1) diff += FEATURED_ITEMS.length;
    if (diff > 2) diff -= FEATURED_ITEMS.length;

    if (diff === 0) return "slot-center";
    if (diff === 1) return "slot-right";
    if (diff === -1) return "slot-left";
    return "slot-hidden";
  };

  return (
    <section
      ref={sectionRef}
      id="artwork"
      className={`featured-section ${isVisible ? "is-visible" : ""}`}
      aria-label="Featured Artwork"
    >
      {/* Background ambient lighting vignette */}
      <div className="featured-ambient-vignette" />

      <div className="featured-container">
        {/* =========================================================
            LEFT COLUMN: Editorial Heading, Intro & Navigation CTA
            ========================================================= */}
        <div className="featured-text-col">
          {/* Eyebrow */}
          <div className="featured-eyebrow-wrap">
            <span className="featured-eyebrow-dot" />
            <span className="featured-eyebrow">FEATURED WORK</span>
          </div>

          {/* Heading matching reference design */}
          <h2 className="featured-heading">
            <span className="heading-line-1">One of My</span>
            <span className="heading-line-2">
              Favourite <span className="featured-script">Creations.</span>
            </span>
          </h2>

          {/* Editorial observation text */}
          <p className="featured-description">
            Each piece reflects hours of careful observation, hand-drawn patience,
            and an enduring love for capturing expression and light.
          </p>

          {/* CTA Button matching reference "View All Drawings →" */}
          <div className="featured-cta-wrap">
            <a href="#gallery" className="featured-gallery-btn">
              <span>View All Drawings</span>
              <span className="btn-arrow-circle">
                <svg
                  width="12"
                  height="12"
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

          {/* Medium details badge dynamically reflecting active piece */}
          <div className="featured-meta-pill">
            <span className="meta-tag-label">MEDIUM</span>
            <span className="meta-tag-value">{currentWork.medium}</span>
          </div>
        </div>

        {/* =========================================================
            RIGHT COLUMN: Gallery Installation 3D Carousel Stage
            - One large main artwork in center foreground
            - Two companion artworks behind in 3D perspective
            - Smooth 3D mouse tilt with physics lerp
            - 4-second auto-scroll with hover pause
            - Floor reflection and soft golden lighting
            ========================================================= */}
        <div
          ref={stageRef}
          className="gallery-installation-stage"
          onMouseMove={handleMouseMove}
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          {/* Overhead warm golden spotlight beam */}
          <div className="gallery-overhead-spotlight" />

          {/* Ambient warm golden halo behind the installation */}
          <div className="gallery-ambient-halo" />

          {/* Floating subtle golden sparkles */}
          <div className="gallery-sparkle sparkle-1" />
          <div className="gallery-sparkle sparkle-2" />
          <div className="gallery-sparkle sparkle-3" />

          {/* 3D Depth Arena (Tilts with mouse parallax) */}
          <div ref={arenaRef} className="gallery-depth-arena">
            {FEATURED_ITEMS.map((item, idx) => {
              const slot = getSlotClass(idx);
              const isCenter = slot === "slot-center";
              const isLeft = slot === "slot-left";
              const isRight = slot === "slot-right";

              const handleCardClick = () => {
                if (isLeft) goToPrev();
                else if (isRight) goToNext();
              };

              return (
                <div
                  key={item.id}
                  className={`carousel-artwork-card ${slot}`}
                  onClick={handleCardClick}
                  role={isLeft || isRight ? "button" : undefined}
                  tabIndex={isLeft || isRight ? 0 : undefined}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") handleCardClick();
                  }}
                  title={!isCenter ? `Switch to ${item.title}` : undefined}
                  aria-hidden={slot === "slot-hidden"}
                >
                  {/* Outer Beveled Walnut & Gold Frame Moulding */}
                  <div className="installation-outer-frame">
                    {/* Glowing Top Rim Highlight */}
                    <div className="frame-top-rim-highlight" />

                    {/* Inset Gold Fillet */}
                    <div className="installation-gold-fillet">
                      {/* Museum Archival Matting */}
                      <div className="installation-mat">
                        <img
                          src={item.image}
                          alt={item.title}
                          className="installation-drawing-image"
                          loading={isCenter ? "eager" : "lazy"}
                        />
                        {/* Protective Glass Glare Sheen */}
                        <div className="installation-glass-glare" />

                        {/* Dimming shadow overlay for companion side artworks */}
                        {!isCenter && <div className="companion-dim-overlay" />}
                      </div>
                    </div>

                    {/* Glowing Bottom Rim Highlight */}
                    <div className="frame-bottom-rim-highlight" />
                  </div>

                  {/* Realistic Floor Reflection directly beneath the center frame */}
                  {isCenter && (
                    <div className="installation-floor-reflection" aria-hidden="true">
                      <div className="reflection-mirror-box">
                        <img
                          src={item.image}
                          alt=""
                          className="reflection-image"
                          loading="lazy"
                        />
                        <div className="reflection-fade-mask" />
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Polished gallery floor base & golden floor pool */}
          <div className="gallery-floor-base">
            <div className="floor-golden-spotlight-pool" />
            <div className="floor-circular-gold-ring" />
          </div>

          {/* ─── NAVIGATION CONTROLS ─── */}
          {/* Left Navigation Arrow Button */}
          <button
            type="button"
            className="gallery-nav-arrow nav-arrow-prev"
            onClick={goToPrev}
            aria-label="Previous featured artwork"
          >
            <svg
              width="15"
              height="15"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <polyline points="15 18 9 12 15 6" />
            </svg>
          </button>

          {/* Right Navigation Arrow Button */}
          <button
            type="button"
            className="gallery-nav-arrow nav-arrow-next"
            onClick={goToNext}
            aria-label="Next featured artwork"
          >
            <svg
              width="15"
              height="15"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </button>

          {/* Pagination Dots (Centered on floor line below center frame) */}
          <div className="gallery-pagination-dots" role="tablist">
            {FEATURED_ITEMS.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                className={`gallery-pagination-dot ${idx === currentIndex ? "active" : ""}`}
                onClick={() => setCurrentIndex(idx)}
                aria-label={`Go to artwork ${idx + 1}: ${item.title}`}
                role="tab"
                aria-selected={idx === currentIndex}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

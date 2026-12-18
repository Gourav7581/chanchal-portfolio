import React, { useState, useEffect, useRef } from "react";
import "./Gallery.css";

/* =========================================================
   REAL ARTWORK DATA (public/images/artwork)
   10 curated original drawings and paintings by Chanchal Swami
   matching the reference image 2-row x 5-column layout:
   Row 1: Boy portrait, Woman study, Shiva, Cat sketch, Kitten & butterfly
   Row 2: Little Krishna, Ganesha on leaf, Mother & child, Mother's day, Bhagat Singh
   ========================================================= */
const INITIAL_ARTWORKS = [
  {
    id: "boy-portrait",
    title: "Portrait of a Boy",
    medium: "Pencil Sketch",
    image: "/images/artwork/chanchal-featured-1%20(7).jpeg",
  },
  {
    id: "woman-portrait",
    title: "Portrait Study",
    medium: "Pencil Sketch",
    image: "/images/artwork/chanchal-featured-1%20(5).jpeg",
  },
  {
    id: "shiva-sketch",
    title: "Lord Shiva",
    medium: "Charcoal & Pencil",
    image: "/images/artwork/chanchal-featured-1%20(11).jpeg",
  },
  {
    id: "cat-study",
    title: "Cat Sketch Study",
    medium: "Pencil Sketch",
    image: "/images/artwork/chanchal-featured-3.jpeg",
  },
  {
    id: "kitten-butterfly",
    title: "Kitten & Butterfly",
    medium: "Pencil Sketch",
    image: "/images/artwork/chanchal-featured-1%20(13).jpeg",
  },
  {
    id: "krishna-painting",
    title: "Little Krishna",
    medium: "Colour Painting",
    image: "/images/artwork/chanchal-featured-2.jpeg",
  },
  {
    id: "ganesha-leaf",
    title: "Ganesha on Leaf",
    medium: "Leaf Painting",
    image: "/images/artwork/chanchal-featured-1%20(8).jpeg",
  },
  {
    id: "mother-child",
    title: "Mother & Child",
    medium: "Colour Painting",
    image: "/images/artwork/chanchal-featured-1%20(2).jpeg",
  },
  {
    id: "mothers-day-silhouette",
    title: "Happy Mother's Day",
    medium: "Colour Painting",
    image: "/images/artwork/chanchal-featured-1%20(10).jpeg",
  },
  {
    id: "bhagat-singh",
    title: "Bhagat Singh",
    medium: "Portrait Art",
    image: "/images/artwork/chanchal-featured-1.jpeg",
  },
  // Additional pieces available for expanded view
  {
    id: "baby-ganesha",
    title: "Baby Ganesha",
    medium: "Colour Painting",
    image: "/images/artwork/chanchal-featured-1%20(3).jpeg",
  },
  {
    id: "divine-hands",
    title: "Divine Hands",
    medium: "Colour Painting",
    image: "/images/artwork/chanchal-featured-1%20(12).jpeg",
  },
  {
    id: "lord-hanuman",
    title: "Lord Hanuman",
    medium: "Colour Painting",
    image: "/images/artwork/chanchal-featured-1%20(4).jpeg",
  },
  {
    id: "hanuman-framed",
    title: "Hanuman Framed Art",
    medium: "Colour Painting",
    image: "/images/artwork/chanchal-featured-1%20(6).jpeg",
  },
  {
    id: "frontline-warriors",
    title: "Frontline Warriors",
    medium: "Poster Art",
    image: "/images/artwork/chanchal-featured-1%20(14).jpeg",
  },
];

const STORAGE_KEY = "chanchal_art_collection_order";

// Load custom order from localStorage or use initial order
function getInitialArtworks() {
  if (typeof window === "undefined") return INITIAL_ARTWORKS;
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const savedIds = JSON.parse(saved);
      if (Array.isArray(savedIds)) {
        const map = new Map(INITIAL_ARTWORKS.map((item) => [item.id, item]));
        const ordered = [];
        savedIds.forEach((id) => {
          if (map.has(id)) {
            ordered.push(map.get(id));
            map.delete(id);
          }
        });
        map.forEach((item) => ordered.push(item));
        return ordered;
      }
    }
  } catch (err) {
    console.warn("Could not load artwork order from localStorage:", err);
  }
  return INITIAL_ARTWORKS;
}

export default function Gallery() {
  const [artworks, setArtworks] = useState(getInitialArtworks);
  const [isExpanded, setIsExpanded] = useState(false);
  const [selectedArtwork, setSelectedArtwork] = useState(null);
  const [isVisible, setIsVisible] = useState(false);

  // Drag and drop states
  const [draggedIndex, setDraggedIndex] = useState(null);
  const [dragOverIndex, setDragOverIndex] = useState(null);
  const isDraggingRef = useRef(false);
  const dragNodeRef = useRef(null);

  // Touch drag support
  const touchStartPos = useRef({ x: 0, y: 0 });
  const touchCardIndex = useRef(null);
  const touchMoved = useRef(false);

  const sectionRef = useRef(null);

  // Intersection observer for entrance animations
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

  // Save new order and persist in localStorage
  const handleReorder = (fromIndex, toIndex) => {
    if (fromIndex === null || toIndex === null || fromIndex === toIndex) return;

    setArtworks((prev) => {
      const updated = Array.from(prev);
      const [movedItem] = updated.splice(fromIndex, 1);
      updated.splice(toIndex, 0, movedItem);

      try {
        localStorage.setItem(
          STORAGE_KEY,
          JSON.stringify(updated.map((item) => item.id))
        );
      } catch (err) {
        console.warn("Could not save artwork order:", err);
      }

      return updated;
    });
  };

  // ─── Desktop HTML5 Drag & Drop Handlers ───
  const handleDragStart = (e, index) => {
    setDraggedIndex(index);
    isDraggingRef.current = true;
    dragNodeRef.current = e.currentTarget;

    e.dataTransfer.effectAllowed = "move";
    e.dataTransfer.setData("text/plain", index.toString());

    setTimeout(() => {
      if (dragNodeRef.current) {
        dragNodeRef.current.classList.add("is-dragging");
      }
    }, 0);
  };

  const handleDragEnter = (e, index) => {
    e.preventDefault();
    if (draggedIndex !== null && draggedIndex !== index) {
      setDragOverIndex(index);
    }
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = "move";
  };

  const handleDragLeave = (e, index) => {
    if (e.currentTarget.contains(e.relatedTarget)) return;
    if (dragOverIndex === index) {
      setDragOverIndex(null);
    }
  };

  const handleDrop = (e, targetIndex) => {
    e.preventDefault();
    if (draggedIndex !== null && draggedIndex !== targetIndex) {
      handleReorder(draggedIndex, targetIndex);
    }
    setDraggedIndex(null);
    setDragOverIndex(null);
  };

  const handleDragEnd = () => {
    if (dragNodeRef.current) {
      dragNodeRef.current.classList.remove("is-dragging");
    }
    setDraggedIndex(null);
    setDragOverIndex(null);
    setTimeout(() => {
      isDraggingRef.current = false;
    }, 80);
  };

  // ─── Touch Drag Handlers (Mobile & Tablet) ───
  const handleTouchStart = (e, index) => {
    const touch = e.touches[0];
    touchStartPos.current = { x: touch.clientX, y: touch.clientY };
    touchCardIndex.current = index;
    touchMoved.current = false;
  };

  const handleTouchMove = (e) => {
    if (touchCardIndex.current === null) return;
    const touch = e.touches[0];
    const deltaX = Math.abs(touch.clientX - touchStartPos.current.x);
    const deltaY = Math.abs(touch.clientY - touchStartPos.current.y);

    if (deltaX > 10 || deltaY > 10) {
      touchMoved.current = true;
      isDraggingRef.current = true;
      setDraggedIndex(touchCardIndex.current);

      const element = document.elementFromPoint(touch.clientX, touch.clientY);
      const targetCard = element?.closest("[data-card-index]");
      if (targetCard) {
        const targetIdx = parseInt(targetCard.getAttribute("data-card-index"), 10);
        if (!isNaN(targetIdx) && targetIdx !== touchCardIndex.current) {
          setDragOverIndex(targetIdx);
        }
      }
    }
  };

  const handleTouchEnd = () => {
    if (touchMoved.current && touchCardIndex.current !== null && dragOverIndex !== null) {
      handleReorder(touchCardIndex.current, dragOverIndex);
    }
    touchCardIndex.current = null;
    touchMoved.current = false;
    setDraggedIndex(null);
    setDragOverIndex(null);
    setTimeout(() => {
      isDraggingRef.current = false;
    }, 100);
  };

  // Card click (only opens modal if not dragging)
  const handleCardClick = (artwork) => {
    if (isDraggingRef.current) return;
    setSelectedArtwork(artwork);
  };

  // 10 cards visible together (2 rows x 5 columns) matching the reference image, or all 15 if expanded
  const displayedArtworks = isExpanded ? artworks : artworks.slice(0, 10);

  return (
    <section
      ref={sectionRef}
      id="gallery"
      className={`gallery-section ${isVisible ? "is-visible" : ""}`}
      aria-label="My Art Collection"
    >
      {/* Background ambient lighting vignette */}
      <div className="gallery-ambient-glow" />

      <div className="gallery-container">
        {/* =========================================================
            LEFT COLUMN: Label, Heading, Description, View All CTA & Drag Hint
            ========================================================= */}
        <div className="collection-sidebar">
          {/* Small Gold Label: MY ART COLLECTION */}
          <div className="collection-eyebrow-wrap">
            <span className="collection-eyebrow-dot" />
            <span className="collection-eyebrow">MY ART COLLECTION</span>
          </div>

          {/* Heading: My Art Collection. */}
          <h2 className="collection-heading">
            <span className="heading-part-1">My Art</span>
            <span className="collection-heading-script">Collection.</span>
          </h2>

          {/* Short Description */}
          <p className="collection-description">
            A curated selection of original hand-drawn portraits, detailed
            pencil sketches, and expressive fine artworks capturing light,
            depth, and human emotion.
          </p>

          {/* VIEW ALL CTA Button */}
          <div className="collection-cta-wrap">
            <button
              type="button"
              className="collection-view-all-btn"
              onClick={() => setIsExpanded(!isExpanded)}
              aria-expanded={isExpanded}
            >
              <span className="btn-label-text">
                {isExpanded ? "SHOW LESS" : "VIEW ALL"}
              </span>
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
            </button>

            {/* Drag & Drop Hint */}
            <div className="collection-drag-hint">
              <span className="drag-hint-icon">✥</span>
              <span>Drag cards to reorder</span>
            </div>
          </div>
        </div>

        {/* =========================================================
            RIGHT COLUMN: Clean, Aligned 2-Row x 5-Column Artwork Grid
            All 10 cards visible together matching reference design exactly
            ========================================================= */}
        <div className="collection-grid-stage">
          {/* Subtle golden overhead spotlight illumination */}
          <div className="collection-overhead-glow" />

          {/* 10-Card Grid (2 rows x 5 columns) */}
          <div className="collection-cards-grid">
            {displayedArtworks.map((artwork, index) => {
              const isCurrentlyDragging = draggedIndex === index;
              const isCurrentlyOver = dragOverIndex === index;
              const isFirstCard = index === 0;

              return (
                <div
                  key={artwork.id}
                  data-card-index={index}
                  className={`art-collection-card ${
                    isFirstCard ? "is-featured-first" : ""
                  } ${isCurrentlyDragging ? "is-dragging" : ""} ${
                    isCurrentlyOver ? "is-drag-over" : ""
                  }`}
                  style={{ "--card-idx": index }}
                  draggable={true}
                  onDragStart={(e) => handleDragStart(e, index)}
                  onDragEnter={(e) => handleDragEnter(e, index)}
                  onDragOver={handleDragOver}
                  onDragLeave={(e) => handleDragLeave(e, index)}
                  onDrop={(e) => handleDrop(e, index)}
                  onDragEnd={handleDragEnd}
                  onTouchStart={(e) => handleTouchStart(e, index)}
                  onTouchMove={handleTouchMove}
                  onTouchEnd={handleTouchEnd}
                  onClick={() => handleCardClick(artwork)}
                  tabIndex={0}
                  role="button"
                  aria-label={`View or reorder artwork: ${artwork.title}`}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      setSelectedArtwork(artwork);
                    }
                  }}
                >
                  <div className="card-outer-bezel">
                    {/* Glowing golden rim highlight */}
                    <div className="card-top-rim" />

                    {/* Drag handle badge in top-left corner */}
                    <div className="card-drag-handle" title="Drag to reorder">
                      ✥
                    </div>

                    {/* Artwork image container */}
                    <div className="card-canvas-wrap">
                      <img
                        src={artwork.image}
                        alt={artwork.title}
                        className="card-artwork-image"
                        loading="lazy"
                        draggable={false}
                      />
                      {/* Subtle protective glass glare */}
                      <div className="card-glass-reflection" />
                    </div>

                    {/* Bottom caption pill label */}
                    <div className="card-caption-pill">
                      <span className="caption-title-text">
                        {artwork.title}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Subtle floor reflection beneath the grid on the polished ground */}
          <div className="collection-floor-reflection-zone" aria-hidden="true" />
        </div>
      </div>

      {/* =========================================================
          LIGHTBOX MODAL FOR FULL-RESOLUTION ARTWORK INSPECTION
          ========================================================= */}
      {selectedArtwork && (
        <div
          className="gallery-modal-overlay"
          onClick={() => setSelectedArtwork(null)}
          role="dialog"
          aria-modal="true"
        >
          <div
            className="gallery-modal-content"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="modal-close-btn"
              onClick={() => setSelectedArtwork(null)}
              aria-label="Close artwork viewer"
            >
              ✕
            </button>

            <div className="modal-image-container">
              <img
                src={selectedArtwork.image}
                alt={selectedArtwork.title}
                className="modal-art-image"
              />
            </div>

            <div className="modal-caption-bar">
              <div className="modal-text-stack">
                <h3 className="modal-title">{selectedArtwork.title}</h3>
                <span className="modal-medium">{selectedArtwork.medium}</span>
              </div>
              <span className="modal-artist-signature">Chanchal Swami</span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

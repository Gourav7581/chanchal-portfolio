import React, { useState, useEffect, useRef } from "react";
import "./Contact.css";

export default function Contact() {
  const [isVisible, setIsVisible] = useState(false);

  const sectionRef = useRef(null);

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

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="contact"
      className={`contact-section ${isVisible ? "is-visible" : ""}`}
      aria-label="Contact Section"
    >
      {/* Background ambient lighting vignette */}
      <div className="contact-ambient-glow" />

      <div className="contact-layout-container">
        {/* =========================================================
            LEFT COLUMN: Label, Heading, Description & Contact Details
            ========================================================= */}
        <div className="contact-left-col">
          {/* Eyebrow Label: CONTACT */}
          <span className="contact-eyebrow-label">CONTACT</span>

          {/* Heading: Let's Create Something Beautiful. */}
          <h2 className="contact-heading">
            <span className="heading-row-1">Let's Create</span>
            <span className="heading-row-2">
              Something <span className="heading-gold-accent">Beautiful.</span>
            </span>
          </h2>

          {/* Short Description */}
          <p className="contact-intro-description">
            If you'd like to commission a drawing, ask a question, or just say
            hello — I'd love to hear from you!
          </p>

          {/* Contact Details List */}
          <div className="contact-channel-stack">
            {/* WhatsApp */}
            <a
              href="https://wa.me/917737441012"
              target="_blank"
              rel="noopener noreferrer"
              className="contact-channel-card"
            >
              <div className="channel-icon-ring">
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
                </svg>
              </div>
              <div className="channel-content">
                <span className="channel-title">Chat on WhatsApp</span>
                <span className="channel-val">+91 77374 41012</span>
              </div>
            </a>

            {/* Email */}
            <a
              href="https://mail.google.com/mail/?view=cm&fs=1&to=rankawatchanchal16%40gmail.com"
              target="_blank"
              rel="noopener noreferrer"
              className="contact-channel-card"
            >
              <div className="channel-icon-ring">
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect width="20" height="16" x="2" y="4" rx="2" />
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                </svg>
              </div>
              <div className="channel-content">
                <span className="channel-title">Send an email</span>
                <span className="channel-val">rankawatchanchal16@gmail.com</span>
              </div>
            </a>
          </div>
          {/* Instagram */}
          <a
            href="https://www.instagram.com/arti_st150?cnvx=MWxseWJseG4wMXVtag=="
            target="_blank"
            rel="noopener noreferrer"
            className="contact-instagram"
          >
            <div className="channel-icon-ring">
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
              </svg>
            </div>
            <div className="channel-content">
              <span className="channel-title">Instagram &middot; </span>
              <span className="channel-val">@arti_st150</span>
            </div>
          </a>
        </div>
      </div>
    </section>
  );
}

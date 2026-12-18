import React, { useState, useEffect, useRef } from "react";
import "./Contact.css";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    drawingType: "",
    message: "",
  });
  const [referenceFile, setReferenceFile] = useState(null);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  const fileInputRef = useRef(null);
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

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setReferenceFile(e.target.files[0]);
    }
  };

  const handleRemoveFile = (e) => {
    e.stopPropagation();
    setReferenceFile(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      return;
    }
    // Set client-side submission state
    setIsSubmitted(true);
  };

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
              href="https://wa.me/919876543210"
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
                <span className="channel-title">WhatsApp</span>
                <span className="channel-val">+91 98765 43210</span>
              </div>
            </a>

            {/* Instagram */}
            <a
              href="https://instagram.com/chanchal.art"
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
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
              </div>
              <div className="channel-content">
                <span className="channel-title">Instagram</span>
                <span className="channel-val">@chanchal.art</span>
              </div>
            </a>

            {/* Email */}
            <a
              href="mailto:chanchal.art@gmail.com"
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
                <span className="channel-title">Email</span>
                <span className="channel-val">chanchal.art@gmail.com</span>
              </div>
            </a>
          </div>
        </div>

        {/* =========================================================
            CENTER: Premium Dark Glass Contact Form
            ========================================================= */}
        <div className="contact-form-center-col">
          <div className="contact-glass-form-card">
            {isSubmitted ? (
              <div className="contact-success-state">
                <div className="success-icon-badge">
                  <svg
                    width="28"
                    height="28"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#dfb26a"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                </div>
                <h3 className="success-heading">Message Sent!</h3>
                <p className="success-copy">
                  Thank you for reaching out. Your request has been received with
                  care. I will respond to your inquiry shortly!
                </p>
                <button
                  type="button"
                  className="success-reset-action"
                  onClick={() => {
                    setIsSubmitted(false);
                    setFormData({
                      name: "",
                      email: "",
                      drawingType: "",
                      message: "",
                    });
                    setReferenceFile(null);
                  }}
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="contact-form-elements">
                {/* Row 1: Name and Email side by side */}
                <div className="form-duo-row">
                  <div className="form-input-block">
                    <label className="input-label" htmlFor="client-name">
                      Your Name <span className="asterisk-mark">*</span>
                    </label>
                    <input
                      type="text"
                      id="client-name"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder=""
                      className="text-input-field"
                    />
                  </div>

                  <div className="form-input-block">
                    <label className="input-label" htmlFor="client-email">
                      Your Email <span className="asterisk-mark">*</span>
                    </label>
                    <input
                      type="email"
                      id="client-email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder=""
                      className="text-input-field"
                    />
                  </div>
                </div>

                {/* Row 2: Drawing Type Dropdown */}
                <div className="form-input-block">
                  <label className="input-label" htmlFor="client-drawing-type">
                    Drawing Type <span className="asterisk-mark">*</span>
                  </label>
                  <div className="select-input-container">
                    <select
                      id="client-drawing-type"
                      name="drawingType"
                      required
                      value={formData.drawingType}
                      onChange={handleChange}
                      className="dropdown-select-field"
                    >
                      <option value="">Select type</option>
                      <option value="Pencil Portrait Sketch">
                        Pencil Portrait Sketch
                      </option>
                      <option value="Charcoal Drawing">Charcoal Drawing</option>
                      <option value="Colour Painting">Colour Painting</option>
                      <option value="Leaf Art Painting">Leaf Art Painting</option>
                      <option value="Custom Commission Art">
                        Custom Commission Art
                      </option>
                      <option value="Other Inquiries">Other Inquiries</option>
                    </select>
                    <span className="dropdown-arrow-icon" aria-hidden="true">
                      <svg
                        width="14"
                        height="14"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <polyline points="6 9 12 15 18 9" />
                      </svg>
                    </span>
                  </div>
                </div>

                {/* Row 3: Upload Reference Image */}
                <div className="form-input-block">
                  <label className="input-label" htmlFor="reference-file-picker">
                    Upload Reference Image
                  </label>
                  <div
                    className="file-upload-box"
                    onClick={() =>
                      fileInputRef.current && fileInputRef.current.click()
                    }
                  >
                    <input
                      type="file"
                      id="reference-file-picker"
                      ref={fileInputRef}
                      onChange={handleFileChange}
                      accept="image/*"
                      className="hidden-file-input"
                    />
                    <button
                      type="button"
                      className="choose-file-btn"
                      onClick={(e) => {
                        e.stopPropagation();
                        fileInputRef.current && fileInputRef.current.click();
                      }}
                    >
                      Choose File
                    </button>
                    <span
                      className={`selected-file-label ${
                        referenceFile ? "has-active-file" : ""
                      }`}
                    >
                      {referenceFile ? referenceFile.name : "No file chosen"}
                    </span>
                    {referenceFile && (
                      <button
                        type="button"
                        className="remove-file-button"
                        onClick={handleRemoveFile}
                        title="Remove file"
                        aria-label="Remove chosen file"
                      >
                        ✕
                      </button>
                    )}
                  </div>
                </div>

                {/* Row 4: Message Textarea */}
                <div className="form-input-block">
                  <label className="input-label" htmlFor="client-message">
                    Message <span className="asterisk-mark">*</span>
                  </label>
                  <textarea
                    id="client-message"
                    name="message"
                    required
                    rows="4"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Message"
                    className="textarea-input-field"
                  />
                </div>

                {/* Row 5: Full-width Solid Gold Send Message Button */}
                <button type="submit" className="contact-submit-gold-btn">
                  Send Message
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

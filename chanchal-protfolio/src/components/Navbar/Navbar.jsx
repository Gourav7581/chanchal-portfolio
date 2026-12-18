import React from "react";
import "./Navbar.css";

export default function Navbar() {
  return (
    <header className="navbar">
      <div className="navbar-logo">
        <span className="logo-mark">C</span>
        <span className="logo-text">CHANCHAL</span>
      </div>

      <nav className="navbar-links">
        <a href="#home">Home</a>
        <a href="#about">About</a>
        <a href="#artwork">Artwork</a>
        <a href="#gallery">Gallery</a>
        <a href="#awards">Awards</a>
        <a href="#contact">Contact</a>
      </nav>

      <a href="#contact" className="navbar-cta">
        <span>Get in Touch</span>
        <span className="cta-arrow">↗</span>
      </a>
    </header>
  );
}
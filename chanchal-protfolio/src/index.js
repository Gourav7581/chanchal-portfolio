import React from "react";
import { createRoot } from "react-dom/client";

import Navbar from "./components/Navbar/Navbar";

import Hero from "./components/Hero/Hero";
import About from "./components/About/About";
import FeaturedArtwork from "./components/FeaturedArtwork/FeaturedArtwork";
import Gallery from "./components/Gallery/Gallery";
import Awards from "./components/Awards/Awards";
import Contact from "./components/Contact/Contact";
import Footer from "./components/Footer/Footer";

import "./index.css";

function App() {
  return (
    <main className="app">
      <Navbar />
      <Hero />
      <About />
      <FeaturedArtwork />
      <Gallery />
      <Awards />
      <Contact />
      <Footer />
    </main>
  );
}

const root = createRoot(document.getElementById("root"));

root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
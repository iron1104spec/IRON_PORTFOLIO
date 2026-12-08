
import { useLayoutEffect, useRef } from "react";

import Navbar from "../components/Navbar";
import About from "../components/About";

import Hero from "../sections/Hero";
import Projects from "../sections/Projects";
import LandscapeShowcase from "../sections/LandscapeShowcase";
import PortraitShowcase from "../sections/PortraitShowcase";
import Contact from "../sections/Contact";

import { initPortfolioAnimations } from "../animations/portfolioAnimations";

import "../styles/home-page.css";

function HomePage() {
  const pageRef = useRef(null);

  useLayoutEffect(() => {
    const cleanup = initPortfolioAnimations(pageRef.current);

    return cleanup;
  }, []);

  return (
    <main className="home-page" ref={pageRef}>
      <Navbar />

      <Hero />
      <Projects />
      <About />
      <LandscapeShowcase />
      <PortraitShowcase />
      <Contact />
    </main>
  );
}

export default HomePage;

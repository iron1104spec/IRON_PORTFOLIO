import { useState, useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import "./App.css";
import HomePage from "./pages/HomePage";

function FrontPage({ onEnter }) {
  const frontRef = useRef(null);
  const [isLeaving, setIsLeaving] = useState(false);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // Set initial states para hindi mag-flash
      gsap.set(".enter-button", { clearProps: "all" });

      const tl = gsap.timeline({
        defaults: { ease: "power3.out" },
      });

      // HEADER
      tl.from(".front-logo", { opacity: 0, y: -25, duration: 0.8 })
        .from(".front-label", { opacity: 0, y: -15, duration: 0.7 }, "-=0.5")
        
        // BACKGROUND TYPOGRAPHY
        .from(".background-name", { 
          opacity: 0, 
          scale: 0.85, 
          letterSpacing: "0.1em", 
          duration: 1.3 
        }, "-=0.3")
        
        // PORTRAIT
        .from(".portrait", { 
          opacity: 0, 
          y: 70, 
          scale: 0.94, 
          duration: 1.4 
        }, "-=0.8")
        
        // INTRO TEXT
        .from(".front-intro p", { opacity: 0, x: -25, duration: 0.7 }, "-=0.6")
        .from(".front-intro h2", { opacity: 0, y: 25, duration: 0.9 }, "-=0.4")
        
        // FOOTER (Inayos ang selector para sa front-bottom-left)
        .from(".front-bottom-left", { opacity: 0, y: 15, duration: 0.6 }, "-=0.4")
        
        // ENTER BUTTON (Siguraduhing visible sa dulo)
        .from(".enter-button", { 
          opacity: 0, 
          y: 25, 
          scale: 0.95, 
          duration: 0.8,
          clearProps: "opacity,transform" // 👈 Inaalis ang inline style pagkatapos para laging visible
        }, "-=0.5");

      // SUBTLE CONTINUOUS MOTION
      gsap.to(".portrait img", {
        y: -9, 
        duration: 3.5, 
        ease: "sine.inOut", 
        repeat: -1, 
        yoyo: true,
      });

      gsap.to(".background-name", {
        scale: 1.025, 
        duration: 5, 
        ease: "sine.inOut", 
        repeat: -1, 
        yoyo: true,
      });

      // PARTICLE ENTRANCE
      gsap.from(".particles span", {
        opacity: 0, 
        scale: 0, 
        stagger: 0.2, 
        duration: 1, 
        delay: 0.8,
      });

    }, frontRef);

    return () => ctx.revert();
  }, []);

  // EXIT ANIMATION
  const handleEnter = () => {
    if (isLeaving) return;

    setIsLeaving(true);

    gsap.timeline({
      defaults: { ease: "power3.in" },
      onComplete: onEnter,
    })
    .to(".front-intro, .front-bottom, .front-top", {
      opacity: 0, 
      y: 25, 
      duration: 0.5,
    })
    .to(".background-name", {
      opacity: 0, 
      scale: 1.15, 
      duration: 0.7,
    }, "-=0.3")
    .to(".portrait", {
      opacity: 0, 
      y: 70, 
      scale: 1.04, 
      duration: 0.7,
    }, "-=0.6")
    .to(".front-page", {
      opacity: 0, 
      duration: 0.5,
    }, "-=0.2");
  };

  return (
    <main className="front-page" ref={frontRef}>
      {/* PARTICLES */}
      <div className="particles" aria-hidden="true">
        <span></span>
        <span></span>
        <span></span>
        <span></span>
        <span></span>
      </div>

      {/* HEADER */}
      <header className="front-top">
        <a href="#top" className="front-logo">
          A R R O N E<span>.</span>
        </a>
        <span className="front-label">
          CREATIVE PORTFOLIO — 2026
        </span>
      </header>

      {/* HERO */}
      <section className="front-hero">
        <h1 className="background-name">PORTFOLIO</h1>
        <div className="portrait">
          <img src="/images/arrone.png" alt="Portrait of Arrone Caagbay" />
        </div>
        <div className="front-intro">
          <p>VIDEO EDITOR</p>
          <h2>Every frame tells a story.</h2>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="front-bottom">
        <div className="front-bottom-left">
          <span>BASED IN THE PHILIPPINES</span>
          <span className="indicator">01 / 02</span>
        </div>

        <button className="enter-button" onClick={handleEnter} disabled={isLeaving}>
          ENTER PORTFOLIO <span>↗</span>
        </button>
      </footer>
    </main>
  );
}

function App() {
  const [entered, setEntered] = useState(false);

  return (
    <>
      <video autoPlay loop muted playsInline className="global-bg-video">
        <source src="/videos/15946979857148257.mp4" type="video/mp4" />
      </video>

      <div className={entered ? "page-entered" : "page-opening"}>
        {!entered ? (
          <FrontPage onEnter={() => setEntered(true)} />
        ) : (
          <HomePage />
        )}
      </div>
    </>
  );
}

export default App;
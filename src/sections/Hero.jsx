
import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";

function Hero() {
  const heroRef = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: {
          ease: "power3.out",
        },
      });

      tl.from(".hero-portrait", {
        opacity: 0,
        y: 45,
        scale: 0.96,
        duration: 1.2,
      })
        .from(
          ".hero-label",
          {
            opacity: 0,
            y: 20,
            duration: 0.7,
          },
          "-=0.7"
        )
        .from(".hero-text h1", {
          opacity: 0,
          y: 35,
          duration: 1,
        })
        .from(".hero-description", {
          opacity: 0,
          y: 20,
          duration: 0.7,
        })
        .from(".hero-button", {
          opacity: 0,
          y: 15,
          duration: 0.6,
        })
        .from(
          ".hero-bottom span",
          {
            opacity: 0,
            y: 12,
            stagger: 0.2,
            duration: 0.6,
          },
          "-=0.2"
        );
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="hero-section" id="home" ref={heroRef}>
      <div className="hero-content">
        <div className="hero-portrait">
          <img src="/images/iron.png" alt="Arrone Caagbay" />
        </div>

        <div className="hero-text">
          <p className="hero-label">
            VIDEO EDITOR & DIGITAL CREATIVE
          </p>

          <h1>
            EVERY FRAME
            <br />
            TELLS A STORY<span>.</span>
          </h1>

          <p className="hero-description">
            I love bringing ideas to life through storytelling,
            timing, and creative editing.
          </p>

          <a href="#projects" className="hero-button">
            VIEW MY WORK <span>↗</span>
          </a>
        </div>
      </div>

      <div className="hero-bottom">
        <span>BASED IN THE PHILIPPINES</span>
        <span>SCROLL TO EXPLORE ↓</span>
      </div>
    </section>
  );
}

export default Hero;

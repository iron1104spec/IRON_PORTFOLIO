
import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import PhoneMockup from "./PhoneMockup";

gsap.registerPlugin(ScrollTrigger);

function About() {
  const aboutRef = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: ".about-section",
          start: "top 75%",
          once: true,
        },
        defaults: {
          ease: "power3.out",
        },
      });

      // PHONE ENTRANCE
      tl.from(".about-visual", {
        opacity: 0,
        x: -60,
        scale: 0.96,
        duration: 1.2,
      })

        // ABOUT CONTENT REVEAL
        .from(
          ".about-label",
          {
            opacity: 0,
            y: 20,
            duration: 0.6,
          },
          "-=0.5"
        )
        .from(
          ".about-heading",
          {
            opacity: 0,
            y: 35,
            duration: 0.8,
          },
          "-=0.3"
        )
        .from(
          ".about-name, .about-role",
          {
            opacity: 0,
            y: 20,
            stagger: 0.15,
            duration: 0.6,
          },
          "-=0.3"
        )
        .from(
          ".about-description",
          {
            opacity: 0,
            y: 20,
            stagger: 0.2,
            duration: 0.7,
          },
          "-=0.2"
        )
        .from(
          ".creative-space",
          {
            opacity: 0,
            y: 25,
            duration: 0.8,
          },
          "-=0.2"
        );
    }, aboutRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      className="about-section"
      id="about"
      ref={aboutRef}
    >
      <div className="about-container">

        {/* LEFT: 3D PHONE MOCKUP */}
        <div className="about-visual">
          <PhoneMockup />
        </div>

        {/* RIGHT: ABOUT ARRONE */}
        <div className="about-content">

          <p className="about-label">
            03 / GET TO KNOW ME
          </p>

          <h2 className="about-heading">
            BEHIND THE
            <br />
            <span>CREATIVE.</span>
          </h2>

          <p className="about-name">
            ARRONE B. CAAGBAY
          </p>

          <p className="about-role">
            VIDEO EDITOR & DIGITAL CREATIVE
          </p>

          <p className="about-description">
            I'm a creative individual who enjoys exploring ideas,
            experimenting with visuals, and turning simple concepts
            into meaningful experiences. I'm always curious, always
            learning, and always looking for new ways to express creativity.
          </p>

          <p className="about-description">
            For me, creativity isn't just about making something look
            good. It's about telling stories, expressing ideas, and
            creating something that people can connect with.
          </p>

          {/* CREATIVE SPACE */}
          <div className="creative-space">

            <p className="creative-space-label">
              MY CREATIVE SPACE
            </p>

            <div className="app-icons">

              <div className="app-item">
                <img src="/images/capcut.png" alt="CapCut" />
                <span>CapCut</span>
              </div>

              <div className="app-item">
                <img src="/images/am.png" alt="Alight Motion" />
                <span>Alight Motion</span>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

export default About;

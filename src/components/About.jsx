
import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Phone3D from "./Phone3D";

gsap.registerPlugin(ScrollTrigger);

function About() {
  const aboutRef = useRef(null);

  const apps = [
    { name: "CapCut", icon: "/images/capcut.png" },
    { name: "Alight Motion", icon: "/images/am.png" },
  ];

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

      tl.from(".about-visual", {
        opacity: 0,
        x: -50,
        duration: 1,
      })
        .from(
          ".about-label",
          {
            opacity: 0,
            y: 20,
            duration: 0.6,
          },
          "-=0.4"
        )
        .from(
          ".about-content h2",
          {
            opacity: 0,
            y: 30,
            duration: 0.8,
          },
          "-=0.3"
        )
        .from(
          ".about-role",
          {
            opacity: 0,
            y: 20,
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
            y: 20,
            duration: 0.7,
          },
          "-=0.2"
        )
        .from(
          ".app-item",
          {
            opacity: 0,
            y: 15,
            stagger: 0.15,
            duration: 0.5,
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

        {/* LEFT: INTERACTIVE 3D PHONE */}
        <div className="about-visual">
          <Phone3D />
        </div>

        {/* RIGHT: ABOUT ARRONE */}
        <div className="about-content">
          <p className="about-label">
            03 / GET TO KNOW ME
          </p>

          <h2>
            BEHIND THE
            <br />
            <span>CREATIVE.</span>
          </h2>

          <p className="about-role">
            I'M ARRONE B. CAAGBAY
          </p>

          <p className="about-description">
            I'm a creative individual who enjoys exploring
            ideas, experimenting with visuals, and turning
            simple concepts into meaningful experiences.
            I'm always curious, always learning, and always
            looking for new ways to express creativity.
          </p>

          <p className="about-description">
            For me, creativity isn't just about making
            something look good. It's about telling stories,
            expressing ideas, and creating something that
            people can connect with.
          </p>

          {/* CREATIVE SPACE */}
          <div className="creative-space">
            <p className="creative-space-label">
              MY CREATIVE SPACE
            </p>

            <div className="app-icons">
              {apps.map((app) => (
                <div className="app-item" key={app.name}>
                  <img src={app.icon} alt={app.name} />
                  <span>{app.name}</span>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

export default About;

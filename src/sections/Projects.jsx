import { useState, useRef, useEffect, useLayoutEffect } from "react";
import { createPortal } from "react-dom";

const projects = [
  {
    title: "VLOG",
    file: "/videos/vlog.mp4",
    format: "PORTRAIT",
    className: "project-portrait project-left",
  },
  {
    title: "MULTO",
    file: "/videos/multo.mp4",
    format: "LANDSCAPE",
    className: "project-landscape project-top",
  },
  {
    title: "BIT",
    file: "/videos/bit.mp4",
    format: "LANDSCAPE",
    className: "project-landscape project-bottom",
  },
  {
    title: "TIKTALK",
    file: "/videos/tiktalk.mp4",
    format: "PORTRAIT",
    className: "project-portrait project-right",
  },
];

function Projects() {
  const [activeVideo, setActiveVideo] = useState(null);
  const scrollPosition = useRef(0);

  // BAGONG DAGDAG: Para sa scroll animation
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setIsVisible(true);
          observer.disconnect(); // I-disconnect pag nakita na para isang beses lang mag-animate
        }
      },
      { threshold: 0.2 } // Mag-trigger kapag 20% ng section ay nakikita na
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  // LOCK SCROLL WHEN VIDEO IS OPEN
  useLayoutEffect(() => {
    if (!activeVideo) return;

    const body = document.body;
    const html = document.documentElement;
    const savedPosition = scrollPosition.current;

    const previousStyles = {
      position: body.style.position,
      top: body.style.top,
      left: body.style.left,
      right: body.style.right,
      width: body.style.width,
      overflow: body.style.overflow,
      scrollBehavior: html.style.scrollBehavior,
    };

    body.style.position = "fixed";
    body.style.top = `-${savedPosition}px`;
    body.style.left = "0";
    body.style.right = "0";
    body.style.width = "100%";
    body.style.overflow = "hidden";

    return () => {
      body.style.position = previousStyles.position;
      body.style.top = previousStyles.top;
      body.style.left = previousStyles.left;
      body.style.right = previousStyles.right;
      body.style.width = previousStyles.width;
      body.style.overflow = previousStyles.overflow;

      html.style.scrollBehavior = "auto";
      window.scrollTo(0, savedPosition);

      requestAnimationFrame(() => {
        html.style.scrollBehavior = previousStyles.scrollBehavior;
      });
    };
  }, [activeVideo]);

  // CLOSE VIDEO USING ESCAPE KEY
  useLayoutEffect(() => {
    if (!activeVideo) return;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setActiveVideo(null);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeVideo]);

  // OPEN VIDEO
  const openVideo = (project) => {
    scrollPosition.current = window.scrollY;
    setActiveVideo(project);
  };

  // CLOSE VIDEO
  const closeVideo = () => {
    setActiveVideo(null);
  };

  return (
    // IDINAGDAG: ref={sectionRef} at dynamic class para sa animation
    <section 
      className={`projects-section ${isVisible ? "is-visible" : ""}`} 
      id="projects"
      ref={sectionRef}
    >

      <div className="section-heading">
        <div className="heading-left">
          <p className="section-label">02 / SELECTED WORKS</p>

          <h2>
            MY CREATIVE
            <br />
            <span>PROJECTS.</span>
          </h2>
        </div>

        <div className="heading-right">
          <p className="section-desc">
            A collection of visuals, stories, and ideas
            brought to life through editing.
          </p>
        </div>
      </div>

      <div className="projects-grid">
        {projects.map((project) => (
          <button
            type="button"
            className={`project-card ${project.className}`}
            key={project.title}
            onClick={() => openVideo(project)}
            aria-label={`Preview ${project.title} video`}
          >
            <video
              muted
              autoPlay
              loop
              playsInline
              preload="metadata"
            >
              <source src={project.file} type="video/mp4" />
            </video>

            <div className="project-overlay">
              <span className="project-format">
                {project.format}
              </span>

              <span className="project-title">
                {project.title}
              </span>

              <span className="project-play">↗</span>
            </div>
          </button>
        ))}
      </div>

      {activeVideo &&
        createPortal(
          <div className="video-modal" onClick={closeVideo}>
            <button
              type="button"
              className="video-modal-close"
              onClick={closeVideo}
              aria-label="Close video"
            >
              ×
            </button>

            <div
              className="video-modal-content"
              onClick={(event) => event.stopPropagation()}
            >
              <video
                key={activeVideo.file}
                controls
                autoPlay
                playsInline
              >
                <source src={activeVideo.file} type="video/mp4" />
                Your browser does not support video playback.
              </video>

              <p>{activeVideo.title}</p>
            </div>
          </div>,
          document.body
        )}
    </section>
  );
}

export default Projects;
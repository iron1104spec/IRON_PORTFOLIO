
import { useState, useRef, useEffect, useLayoutEffect } from "react";
import { createPortal } from "react-dom";

const projects = [
  {
    title: "VLOG",
    format: "VLOG",
    file: "/videos/vlog.mp4",
    className: "project-portrait project-left",
  },
  {
    title: "MULTO",
    format: "SHORT FILM",
    file: "/videos/multo.mp4",
    className: "project-landscape project-top",
  },
  {
    title: "BIT King and Queen",
    format: "DOCUMENTARY",
    file: "/videos/bit.mp4",
    className: "project-landscape project-bottom",
  },
  {
    title: "TIKTALK",
    format: "TALK SHOW",
    file: "/videos/tiktalk.mp4",
    className: "project-portrait project-right",
  },
];

/* =========================================
   PROJECT PREVIEW VIDEO
========================================= */

function PreviewVideo({ src }) {
  const videoRef = useRef(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const playVideo = () => {
      video.play().catch(() => {});
    };

    if (video.readyState >= 2) {
      playVideo();
    } else {
      video.addEventListener("loadeddata", playVideo);
    }

    return () => {
      video.removeEventListener("loadeddata", playVideo);
      video.pause();
    };
  }, [src]);

  return (
    <video
      ref={videoRef}
      src={src}
      muted
      loop
      autoPlay
      playsInline
      preload="auto"
      draggable="false"
    />
  );
}

/* =========================================
   MODAL VIDEO PLAYER
========================================= */

function ModalVideoPlayer({ src, videoRef }) {
  const [isPlaying, setIsPlaying] = useState(true);

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;

    if (video.paused) {
      video.play().catch(() => {});
    } else {
      video.pause();
    }
  };

  return (
    <div className="video-wrapper" onClick={togglePlay}>
      <video
        ref={videoRef}
        key={src}
        src={src}
        autoPlay
        playsInline
        muted
        controls
        preload="auto"
        onCanPlay={(event) => {
          event.currentTarget.play().catch(() => {});
        }}
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
      />

      {!isPlaying && (
        <div className="video-play-icon">▶</div>
      )}
    </div>
  );
}

/* =========================================
   PROJECTS SECTION
========================================= */

function Projects() {
  const [activeVideo, setActiveVideo] = useState(null);

  const scrollPosition = useRef(0);
  const modalVideoRef = useRef(null);
  const previewRefs = useRef([]);

  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  // SECTION VISIBILITY
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    if (!("IntersectionObserver" in window)) {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(section);

    return () => observer.disconnect();
  }, []);

  // PAUSE PREVIEWS WHEN MODAL OPENS
  useEffect(() => {
    previewRefs.current.forEach((video) => {
      if (!video) return;

      if (activeVideo) {
        video.pause();
      } else {
        video.play().catch(() => {});
      }
    });
  }, [activeVideo]);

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

    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeVideo]);

  // PAUSE AND RESET MODAL VIDEO WHEN CLOSED
  useEffect(() => {
    if (!activeVideo) return;

    return () => {
      const video = modalVideoRef.current;

      if (video) {
        video.pause();
        video.currentTime = 0;
      }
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
    <section
      className={`projects-section ${isVisible ? "is-visible" : ""}`}
      id="work"
      ref={sectionRef}
    >
      <div className="section-heading">
        <div className="heading-left">
          <p className="section-label">02 / SELECTED WORKS</p>

          <h2>
            MY CREATIVE <span>PROJECTS.</span>
          </h2>
        </div>

        <div className="heading-right">
          <p className="section-desc">
            A collection of visuals, stories, and ideas brought to life
            through editing.
          </p>
        </div>
      </div>

      <div className="projects-grid">
        {projects.map((project, index) => (
          <button
            type="button"
            className={`project-card ${project.className}`}
            key={project.title}
            onClick={() => openVideo(project)}
            aria-label={`Preview ${project.title} video`}
          >
            <video
              ref={(element) => {
                previewRefs.current[index] = element;
              }}
              src={project.file}
              muted
              loop
              autoPlay
              playsInline
              preload="auto"
              draggable="false"
            />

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

      {/* VIDEO MODAL */}
      {activeVideo &&
        createPortal(
          <div
            className="video-modal"
            onClick={closeVideo}
          >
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
              <ModalVideoPlayer
                src={activeVideo.file}
                videoRef={modalVideoRef}
              />

              <p>{activeVideo.title}</p>
            </div>
          </div>,
          document.body
        )}npm run build
    </section>
  );
}

export default Projects;

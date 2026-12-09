
import { useState, useEffect, useRef } from "react";
import { createPortal } from "react-dom";

const projects = Array.from({ length: 17 }, (_, index) => index + 1).map(
  (number) => ({
    id: number,
    title: `PROJECT ${String(number).padStart(2, "0")}`,
    file: `/videos/project-${number}.mp4`,
  })
);

function LandscapeShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [activeVideo, setActiveVideo] = useState(null);

  const stageRef = useRef(null);
  const dragStartX = useRef(null);
  const suppressClick = useRef(false);

  // NAVIGATION
  const nextProject = () => {
    setActiveIndex((current) => (current + 1) % projects.length);
  };

  const previousProject = () => {
    setActiveIndex(
      (current) => (current - 1 + projects.length) % projects.length
    );
  };

  // DRAG AND SWIPE
  const handlePointerDown = (event) => {
    if (event.pointerType === "mouse" && event.button !== 0) return;

    dragStartX.current = event.clientX;
    suppressClick.current = false;

    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const handlePointerUp = (event) => {
    if (dragStartX.current === null) return;

    const distance = dragStartX.current - event.clientX;
    dragStartX.current = null;

    if (Math.abs(distance) > 45) {
      suppressClick.current = true;

      if (distance > 0) {
        nextProject();
      } else {
        previousProject();
      }
    }
  };

  const handlePointerCancel = () => {
    dragStartX.current = null;
  };

  const handleClickCapture = (event) => {
    if (suppressClick.current) {
      event.preventDefault();
      event.stopPropagation();
      suppressClick.current = false;
    }
  };

  // LAZY LOAD AND AUTOPLAY VISIBLE PREVIEWS
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    const videos = stage.querySelectorAll("video[data-src]");

    if (!("IntersectionObserver" in window)) {
      videos.forEach((video) => {
        video.src = video.dataset.src;
        video.load();
        video.play().catch(() => {});
      });

      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const video = entry.target;

          if (entry.isIntersecting) {
            if (!video.src) {
              video.src = video.dataset.src;
              video.load();
            }

            if (!activeVideo) {
              video.play().catch(() => {});
            }
          } else {
            video.pause();
          }
        });
      },
      {
        threshold: 0.15,
        rootMargin: "100px",
      }
    );

    videos.forEach((video) => observer.observe(video));

    return () => observer.disconnect();
  }, [activeIndex, activeVideo]);

  // CLOSE MODAL WITH ESCAPE
  useEffect(() => {
    if (!activeVideo) return;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setActiveVideo(null);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeVideo]);

  // CALCULATE CARD POSITION
  const getOffset = (index) => {
    let offset = index - activeIndex;

    if (offset > projects.length / 2) {
      offset -= projects.length;
    }

    if (offset < -projects.length / 2) {
      offset += projects.length;
    }

    return offset;
  };

  return (
    <section id="landscape" className="landscape-showcase">
      <div className="landscape-heading">
        <p className="landscape-label">03 / THE COLLECTION</p>

        <h2>
          LANDSCAPE
          <br />
          <span>SHOWCASE.</span>
        </h2>
      </div>

      <div className="landscape-carousel">
        <div
          ref={stageRef}
          className="landscape-stage"
          onPointerDown={handlePointerDown}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerCancel}
          onClickCapture={handleClickCapture}
        >
          {projects.map((project, index) => {
            const offset = getOffset(index);

            if (Math.abs(offset) > 3) return null;

            const scale = Math.max(0.65, 1 - Math.abs(offset) * 0.12);
            const isActive = offset === 0;

            return (
              <button
                key={project.id}
                className={`landscape-card ${
                  isActive ? "is-active" : ""
                }`}
                style={{
                  "--translate-x": `${offset * 58}%`,
                  "--card-scale": scale,
                  "--rotate-y":
                    offset === 0
                      ? "0deg"
                      : offset < 0
                      ? "15deg"
                      : "-15deg",
                  zIndex: 10 - Math.abs(offset),
                }}
                onClick={() => {
                  if (isActive) {
                    setActiveVideo(project);
                  } else {
                    setActiveIndex(index);
                  }
                }}
              >
                <video
                  muted
                  loop
                  playsInline
                  preload="none"
                  data-src={project.file}
                  draggable="false"
                />

                <div className="landscape-card-overlay">
                  <span>{project.title}</span>

                  {isActive && (
                    <span className="landscape-play">▶</span>
                  )}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* PREMIUM BOTTOM NAVIGATION */}
      <div className="landscape-controls">
        <button
          className="landscape-nav-button landscape-prev"
          onClick={previousProject}
          aria-label="Previous project"
        >
          <span className="landscape-nav-icon">←</span>
          <span className="landscape-nav-label">PREVIOUS</span>
        </button>

        <div className="landscape-navigation-info">
          <span className="landscape-counter">
            {String(activeIndex + 1).padStart(2, "0")}
            <span className="landscape-count-divider"> / </span>
            {String(projects.length).padStart(2, "0")}
          </span>

          <p>DRAG OR SWIPE TO EXPLORE</p>
        </div>

        <button
          className="landscape-nav-button landscape-next"
          onClick={nextProject}
          aria-label="Next project"
        >
          <span className="landscape-nav-label">NEXT</span>
          <span className="landscape-nav-icon">→</span>
        </button>
      </div>

      {/* VIDEO MODAL */}
      {activeVideo &&
        createPortal(
          <div
            className="landscape-modal"
            onClick={() => setActiveVideo(null)}
          >
            <button
              className="landscape-modal-close"
              onClick={() => setActiveVideo(null)}
              aria-label="Close video"
            >
              ×
            </button>

            <div
              className="landscape-modal-content"
              onClick={(event) => event.stopPropagation()}
            >
              <video
                key={activeVideo.file}
                controls
                autoPlay
                playsInline
                preload="metadata"
              >
                <source src={activeVideo.file} type="video/mp4" />
              </video>

              <p>{activeVideo.title}</p>
            </div>
          </div>,
          document.body
        )}
    </section>
  );
}

export default LandscapeShowcase;

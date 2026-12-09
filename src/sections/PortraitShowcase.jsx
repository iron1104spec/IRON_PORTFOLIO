
import { useState, useEffect, useRef } from "react";
import { createPortal } from "react-dom";

const projects = [1, 2, 3, 4, 6, 7, 5, 8].map((number) => ({
  id: number,
  title: `PORTRAIT ${String(number).padStart(2, "0")}`,
  file: `/videos/p${number}.mp4`,
}));

function PortraitShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [activeVideo, setActiveVideo] = useState(null);
  const [viewportWidth, setViewportWidth] = useState(window.innerWidth);

  const stageRef = useRef(null);
  const dragStartX = useRef(null);
  const suppressClick = useRef(false);

  // RESPONSIVE CARD SPACING
  useEffect(() => {
    const handleResize = () => {
      setViewportWidth(window.innerWidth);
    };

    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const cardSpacing =
    viewportWidth <= 480
      ? 82
      : viewportWidth <= 900
      ? 95
      : 105;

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

  const handleCardClick = (index, project, isActive) => {
    if (isActive) {
      setActiveVideo(project);
    } else {
      setActiveIndex(index);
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
    <section id="portrait" className="portrait-showcase">
      <div className="portrait-heading">
        <p className="portrait-label">04 / THE COLLECTION</p>

        <h2>
          PORTRAIT
          <br />
          <span>SHOWCASE.</span>
        </h2>
      </div>

      <div className="portrait-carousel">
        <div
          ref={stageRef}
          className="portrait-stage"
          onPointerDown={handlePointerDown}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerCancel}
          onClickCapture={handleClickCapture}
        >
          {projects.map((project, index) => {
            const offset = getOffset(index);

            if (Math.abs(offset) > 3) return null;

            const scale = Math.max(
              0.76,
              1 - Math.abs(offset) * 0.08
            );

            const isActive = offset === 0;

            return (
              <button
                key={project.id}
                className={`portrait-card ${
                  isActive ? "is-active" : ""
                }`}
                data-offset={offset}
                style={{
                  "--translate-x": `${offset * cardSpacing}%`,
                  "--card-scale": scale,
                  "--rotate-y":
                    offset === 0
                      ? "0deg"
                      : offset < 0
                      ? "15deg"
                      : "-15deg",
                  zIndex: 10 - Math.abs(offset),
                }}
                onClick={() =>
                  handleCardClick(index, project, isActive)
                }
                aria-label={
                  isActive
                    ? `Play ${project.title}`
                    : `Select ${project.title}`
                }
              >
                <video
                  muted
                  loop
                  playsInline
                  preload="none"
                  data-src={project.file}
                  draggable="false"
                />

                <div className="portrait-card-overlay">
                  <span>{project.title}</span>

                  {isActive && (
                    <span className="portrait-play">▶</span>
                  )}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* PREMIUM BOTTOM NAVIGATION */}
      <div className="portrait-controls">
        <button
          className="portrait-nav-button portrait-prev"
          onClick={previousProject}
          aria-label="Previous project"
        >
          <span className="portrait-nav-icon">←</span>
          <span className="portrait-nav-label">PREVIOUS</span>
        </button>

        <div className="portrait-navigation-info">
          <span className="portrait-counter">
            {String(activeIndex + 1).padStart(2, "0")}
            <span className="portrait-count-divider"> / </span>
            {String(projects.length).padStart(2, "0")}
          </span>

          <p>DRAG OR SWIPE TO EXPLORE</p>
        </div>

        <button
          className="portrait-nav-button portrait-next"
          onClick={nextProject}
          aria-label="Next project"
        >
          <span className="portrait-nav-label">NEXT</span>
          <span className="portrait-nav-icon">→</span>
        </button>
      </div>

      {/* VIDEO MODAL */}
      {activeVideo &&
        createPortal(
          <div
            className="portrait-modal"
            onClick={() => setActiveVideo(null)}
          >
            <button
              className="portrait-modal-close"
              onClick={() => setActiveVideo(null)}
              aria-label="Close video"
            >
              ×
            </button>

            <div
              className="portrait-modal-content"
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

export default PortraitShowcase;

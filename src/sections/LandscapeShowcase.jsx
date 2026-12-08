
import { useState, useEffect, useRef } from "react";
import { createPortal } from "react-dom";

const projects = Array.from({ length: 14 }, (_, index) => index + 1)
  .filter((number) => number !== 8)
  .map((number) => ({
    id: number,
    title: `PROJECT ${String(number).padStart(2, "0")}`,
    file: `/videos/project-${number}.mp4`,
  }));

function LandscapeShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [activeVideo, setActiveVideo] = useState(null);

  const dragStartX = useRef(null);
  const suppressClick = useRef(false);

  const nextProject = () => {
    setActiveIndex((current) => (current + 1) % projects.length);
  };

  const previousProject = () => {
    setActiveIndex(
      (current) => (current - 1 + projects.length) % projects.length
    );
  };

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
          className="landscape-stage"
          onPointerDown={handlePointerDown}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerCancel}
          onClickCapture={handleClickCapture}
        >
          {projects.map((project, index) => {
            const offset = getOffset(index);

            if (Math.abs(offset) > 3) return null;

            const scale = Math.max(
              0.65,
              1 - Math.abs(offset) * 0.12
            );

            return (
              <button
                key={project.id}
                className={`landscape-card ${
                  offset === 0 ? "is-active" : ""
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
                  if (offset === 0) {
                    setActiveVideo(project);
                  } else {
                    setActiveIndex(index);
                  }
                }}
              >
                <video
                  muted
                  loop
                  autoPlay
                  playsInline
                  preload="metadata"
                  draggable="false"
                >
                  <source src={project.file} type="video/mp4" />
                </video>

                <div className="landscape-card-overlay">
                  <span>{project.title}</span>

                  {offset === 0 && (
                    <span className="landscape-play">▶</span>
                  )}
                </div>
              </button>
            );
          })}
        </div>
      </div>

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

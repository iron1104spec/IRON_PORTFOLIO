import { useRef, useState } from "react";
import "./PhoneMockup-style.css";

function PhoneMockup() {
  const dragState = useRef({ isDragging: false, startX: 0, startRotation: 0 });
  const [rotation, setRotation] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  const DRAG_SENSITIVITY = 0.5;

  const handlePointerDown = (e) => {
    dragState.current.isDragging = true;
    dragState.current.startX = e.clientX;
    dragState.current.startRotation = rotation;
    setIsDragging(true);
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e) => {
    if (!dragState.current.isDragging) return;
    const deltaX = e.clientX - dragState.current.startX;
    setRotation(dragState.current.startRotation + deltaX * DRAG_SENSITIVITY);
  };

  const handlePointerUp = (e) => {
    dragState.current.isDragging = false;
    setIsDragging(false);
    e.currentTarget.releasePointerCapture(e.pointerId);
  };

  return (
    <div className="phone-scene">
      <div className="phone-float">
        <div
          className={`phone-3d ${isDragging ? "is-dragging" : ""}`}
          style={{
            transform: isDragging ? `rotateY(${rotation}deg)` : undefined,
          }}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
        >
          <div className="phone-front">
            <div className="phone-screen">
              <video
                src="/videos/iron.mp4"
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
              />
            </div>
            <div className="phone-island"></div>
          </div>

          <div className="phone-back">
            <div className="phone-camera camera-one"></div>
            <div className="phone-camera camera-two"></div>
            <div className="phone-camera camera-three"></div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default PhoneMockup;
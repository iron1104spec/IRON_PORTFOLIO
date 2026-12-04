
import "./PhoneMockup-style.css";

function PhoneMockup() {
  return (
    <div className="phone-scene">
      <div className="phone-float">
        <div className="phone-3d">

          {/* FRONT SCREEN */}
          <div className="phone-front">
            <div className="phone-screen">
              <video
                src="/videos/iron.mp4"
                autoPlay
                muted
                loop
                playsInline
              />
            </div>

            <div className="phone-island"></div>
          </div>

          {/* BACK PANEL */}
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

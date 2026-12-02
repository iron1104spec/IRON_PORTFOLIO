
function Hero() {
  return (
    <section className="hero-section" id="home">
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

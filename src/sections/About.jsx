import React from 'react';

function About() {
  return (
    <section className="about-section" id="about">
      <div className="about-container">

        <div className="about-visual">
          <video autoPlay muted loop playsInline>
            <source src="/videos/iron.mp4" type="video/mp4" />
          </video>
        </div>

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

          <div className="creative-space">
            <p className="creative-space-label">
              MY CREATIVE SPACE
            </p>

            <div className="app-icons">
              
              {/* CapCut Icon */}
              <div className="app-item">
                <img src="/images/capcut.png" alt="CapCut" />
                <span>CapCut</span>
              </div>

              {/* Alight Motion Icon */}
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
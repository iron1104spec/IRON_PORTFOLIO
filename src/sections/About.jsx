
import PhoneMockup from "./PhoneMockup";

function About() {
  return (
    <section className="about-section" id="about">
      <div className="about-container">

        <div className="about-visual">
          <PhoneMockup />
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
            TESTING NEW ABOUT SECTION
          </p>

          <p className="about-role">
            STUDENT & DIGITAL CREATIVE
          </p>

          <p className="about-description">
            I'm a student, video editor, and aspiring digital creative
            from the Philippines, passionate about turning ideas into
            engaging visual stories.
          </p>

          <p className="about-description">
            I enjoy exploring different editing styles, experimenting
            with visuals, and finding creative ways to bring concepts
            to life. Through every project, I aim to create work that
            not only looks good but also communicates a story and
            leaves an impression.
          </p>

          <div className="creative-space">

            <p className="creative-space-label">
              MY CREATIVE SPACE
            </p>

            <div className="app-icons">

              <div className="app-item">
                <img src="/images/capcut.png" alt="CapCut" />
                <span>CapCut</span>
              </div>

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

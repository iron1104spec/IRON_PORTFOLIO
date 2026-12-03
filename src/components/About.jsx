
function About() {
  const apps = [
    { name: "CapCut", icon: "/images/apps/capcut.png" },
    { name: "Canva", icon: "/images/apps/canva.png" },
    { name: "VS Code", icon: "/images/apps/vscode.png" },
    // Add more apps here
  ];

  return (
    <section className="about-section" id="about">
      <div className="about-container">

        {/* LEFT: CREATIVE VISUAL */}
        <div className="about-visual">
          <video autoPlay muted loop playsInline>
            <source src="/videos/iron.mp4" type="video/mp4" />
          </video>
        </div>

        {/* RIGHT: ABOUT ARRONE */}
        <div className="about-content">
          <p className="about-label">
            03 / GET TO KNOW ME
          </p>

          <h2>
            BEHIND THE
            <br />
            <span>CREATIVE.</span>
          </h2>

          <p className="about-role">
            I'M ARRONE B. CAAGBAY
          </p>

          <p className="about-description">
            I'm a creative individual who enjoys exploring
            ideas, experimenting with visuals, and turning
            simple concepts into meaningful experiences.
            I'm always curious, always learning, and always
            looking for new ways to express creativity.
          </p>

          <p className="about-description">
            For me, creativity isn't just about making
            something look good. It's about telling stories,
            expressing ideas, and creating something that
            people can connect with.
          </p>

          {/* CREATIVE SPACE */}
          <div className="creative-space">
            <p className="creative-space-label">
              MY CREATIVE SPACE
            </p>

            <div className="app-icons">
              {apps.map((app) => (
                <div className="app-item" key={app.name}>
                  <img src={app.icon} alt={app.name} />
                  <span>{app.name}</span>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

export default About;
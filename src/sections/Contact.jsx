
function Contact() {
  return (
    <section className="contact-section" id="contact">
      <div className="contact-inner">

        {/* TOP BAR */}
        <div className="contact-top">
          <p className="section-label">05 / GET IN TOUCH</p>

          <span className="contact-status">
            <span className="status-dot"></span>
            OPEN TO OPPORTUNITIES
          </span>
        </div>

        {/* EDITORIAL HEADLINE */}
        <div className="contact-main">

          <p className="contact-intro">
            HAVE AN IDEA? LET'S BRING IT TO LIFE.
          </p>

          <h2>
            LET'S CREATE
            <br />
            SOMETHING <span>GREAT.</span>
          </h2>

          <div className="contact-main-bottom">
            <p className="contact-description">
              Whether you have a project, a collaboration,
              or an opportunity in mind, I'd love to hear from you.
            </p>

            <a
              href="mailto:caagbayarrone11@gmail.com"
              className="contact-button"
            >
              LET'S TALK <span>↗</span>
            </a>
          </div>

        </div>

        {/* CONTACT INFORMATION */}
        <div className="contact-links">

          <a
            href="mailto:caagbayarrone11@gmail.com"
            className="contact-link"
          >
            <span className="contact-link-number">01 / EMAIL</span>
            <span className="contact-link-label">EMAIL ADDRESS</span>
            <span className="contact-link-value">
              caagbayarrone11@gmail.com ↗
            </span>
          </a>

          <a
            href="tel:09128698225"
            className="contact-link"
          >
            <span className="contact-link-number">02 / PHONE</span>
            <span className="contact-link-label">PHONE NUMBER</span>
            <span className="contact-link-value">
              0912 869 8225 ↗
            </span>
          </a>

          <a
            href="https://www.facebook.com/arrone11"
            target="_blank"
            rel="noopener noreferrer"
            className="contact-link"
          >
            <span className="contact-link-number">03 / SOCIAL</span>
            <span className="contact-link-label">FACEBOOK</span>
            <span className="contact-link-value">
              ARRONE CAAGBAY ↗
            </span>
          </a>

        </div>

        {/* FOOTER */}
        <div className="contact-bottom">
          <span>BASED IN THE PHILIPPINES</span>
          <span>ARRONE — VIDEO EDITOR & DIGITAL CREATIVE</span>
        </div>

      </div>
    </section>
  );
}

export default Contact;

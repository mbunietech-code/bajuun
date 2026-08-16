import "../assets/css/footer.css";

import bwmhsLogo from "../assets/image/bwmhs-logo.png";
import mbunietechLogo from "../assets/image/mbunietech-logo.png";

function Footer() {
  const clients = [
    {
      logo: bwmhsLogo,
      name: "BWMHS",
      fullName: "Benjamin William Mkapa High School",
    },
    {
      logo: mbunietechLogo,
      name: "MBUNIETECH",
      fullName: "MBUNIETECH",
    },
  ];

  const links = [
    {
      name: "Services",
      href: "#services",
    },
    {
      name: "Skills",
      href: "#skills",
    },
    {
      name: "Projects",
      href: "#projects",
    },
    {
      name: "About",
      href: "#about",
    },
    {
      name: "Contact",
      href: "#contact",
    },
  ];

  return (
    <footer className="footer">

      {/* ==================================================
          CLIENT MARQUEE
      ================================================== */}

      <section className="client-marquee">
{/* Background lines */}
            <div className="hero-lines"></div>
              {/*Background word? */}
                <div className="hero-bg-text">BAJUUN</div> {/*Background word? */}
               

        <div className="client-track">

          {/* FIRST SET */}
          {clients.map((client, index) => (
            <div
              className="client-item"
              key={`client-first-${index}`}
              title={client.fullName}
            >
              <div className="client-logo-box">
                <img
                  src={client.logo}
                  alt={client.fullName}
                />
              </div>

              <span>{client.name}</span>
            </div>
          ))}

          {/* SECOND SET */}
          {clients.map((client, index) => (
            <div
              className="client-item"
              key={`client-second-${index}`}
              title={client.fullName}
            >
              <div className="client-logo-box">
                <img
                  src={client.logo}
                  alt={client.fullName}
                />
              </div>

              <span>{client.name}</span>
            </div>
          ))}

          {/* THIRD SET */}
          {clients.map((client, index) => (
            <div
              className="client-item"
              key={`client-third-${index}`}
              title={client.fullName}
            >
              <div className="client-logo-box">
                <img
                  src={client.logo}
                  alt={client.fullName}
                />
              </div>

              <span>{client.name}</span>
            </div>
          ))}

          {/* FOURTH SET */}
          {clients.map((client, index) => (
            <div
              className="client-item"
              key={`client-fourth-${index}`}
              title={client.fullName}
            >
              <div className="client-logo-box">
                <img
                  src={client.logo}
                  alt={client.fullName}
                />
              </div>

              <span>{client.name}</span>
            </div>
          ))}

        </div>

      </section>


      {/* ==================================================
          MAIN FOOTER
      ================================================== */}

      <section className="footer-main">
     

  {/*Background word? */}
                <div className="hero-bg-text">BAJUUN</div> {/*Background word? */}
               
        {/* BRAND */}
        <div className="footer-brand">
               {/* Background lines */}
            <div className="hero-lines"></div>

          <a href="#home" className="footer-logo">
            <span className="logo-symbol">✱</span>
            <span>Amiri</span>
          </a>

          <p>
            Full Stack Developer building modern,
            scalable and user-friendly digital solutions.
          </p>

        </div>


        {/* QUICK LINKS */}
        <div className="footer-links">

          <h3>Quick Link</h3>

          <div className="footer-nav">

            {links.map((link, index) => (
              <a
                href={link.href}
                key={index}
              >
                {link.name}
              </a>
            ))}

          </div>


          {/* NEWSLETTER */}

          <div className="newsletter">

            <div className="email-input">

              <span className="email-icon">
                ✉
              </span>

              <input
                type="email"
                placeholder="Email Address"
              />

            </div>

            <button type="button">
              Sign Up
              <span>›</span>
            </button>

          </div>

        </div>


        {/* CONTACT */}

        <div className="footer-contact">

          <h3>Contact</h3>

          <div className="contact-item">

            <span className="contact-icon">
              ⌖
            </span>

            <p>
              Dar es Salaam,
              <br />
              Tanzania
            </p>

          </div>


          <div className="contact-item">

            <span className="contact-icon">
              ✉
            </span>

            <p>
              amiri@example.com
            </p>

          </div>


          <div className="contact-item">

            <span className="contact-icon">
              ☎
            </span>

            <p>
              +255 700 000 000
            </p>

          </div>

        </div>

      </section>


      {/* ==================================================
          FOOTER BOTTOM
      ================================================== */}

      <section className="footer-bottom">

        <p className="copyright">
          Copyright ©2026,
          <span> Amiri </span>
          All Rights Reserved
        </p>


        {/* BACK TO TOP */}

        <button
          className="back-top"
          type="button"
          aria-label="Back to top"
          onClick={() => {
            window.scrollTo({
              top: 0,
              behavior: "smooth",
            });
          }}
        >
          ↑
        </button>


        {/* SOCIAL LINKS */}

        <div className="social-links">

          <a
            href="#"
            aria-label="Facebook"
          >
            Facebook
          </a>

          <a
            href="#"
            aria-label="Twitter"
          >
            Twitter
          </a>

          <a
            href="#"
            aria-label="Instagram"
          >
            Instagram
          </a>

          <a
            href="#"
            aria-label="LinkedIn"
          >
            LinkedIn
          </a>

        </div>

      </section>

    </footer>
  );
}

export default Footer;
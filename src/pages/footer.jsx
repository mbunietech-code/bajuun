import "../assets/css/footer.css";


function Footer() {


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
      href: "/contact",
    },
  ];

  return (
    <footer className="footer">

      <div className="hero-lines"></div>
      <div className="hero-bg-text">BAJUUN</div>



      {/* MAIN FOOTER */}
      <section className="footer-main">
        {/* BRAND */}
        <div className="footer-brand">
          <a href="#home" className="footer-logo">
            <img src="/logo.jpeg" alt="logo" className="logo-symbol" />
            <span>Amiri</span>
          </a>
          <p>
            Full Stack Developer building modern, scalable and user-friendly digital solutions.
          </p>
        </div>

        {/* QUICK LINKS & NEWSLETTER */}
        <div className="footer-links">
          <h3>Quick Link</h3>
          <div className="footer-nav">
            {links.map((link, index) => (
              <a href={link.href} key={index}>{link.name}</a>
            ))}
          </div>

          <div className="newsletter">
            <div className="email-input">
              <span className="email-icon">✉</span>
              <input type="email" placeholder="Email Address" />
            </div>
            <button type="button">
              Sign Up <span>›</span>
            </button>
          </div>
        </div>

        {/* CONTACT */}
        <div className="footer-contact">
          <h3>Contact</h3>
          <div className="contact-item">
            <span className="contact-icon">⌖</span>
            <p>Dar es Salaam,<br />Tanzania</p>
          </div>
          <div className="contact-item">
            <span className="contact-icon">✉</span>
            <p>amiri@example.com</p>
          </div>
          <div className="contact-item">
            <span className="contact-icon">☎</span>
            <p>+255 700 000 000</p>
          </div>
        </div>
      </section>

      {/* FOOTER BOTTOM */}
      <section className="footer-bottom">
        <p className="copyright">
          Copyright ©2026, <span>Amiri</span> All Rights Reserved
        </p>
        
        <div className="social-links">
          <a href="#">Facebook</a>
          <a href="#">Twitter</a>
          <a href="#">Instagram</a>
          <a href="#">LinkedIn</a>
        </div>
      </section>
    </footer>
  );
}

export default Footer;
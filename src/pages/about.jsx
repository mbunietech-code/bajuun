import "../assets/css/about.css";
import aboutImage from "../assets/image/about.jpg";

function About() {
  return (
    <section className="about-section" id="about">

      {/* Background Grid */}
  
        <div className="hero-lines"></div>
      <div className="hero-bg-text">BAJUUN</div>

      {/* Page Heading */}
      <div className="about-header">
        <span>About Me</span>

        <h1>
          About <strong>Me</strong>
        </h1>

        <div className="about-breadcrumb">
          <a href="#home">Home</a>
          <b>•</b>
          <span>About Me</span>
        </div>
      </div>

      {/* Main Image */}
      <div className="about-image-wrapper">
        <img
          src={aboutImage}
          alt="Amiri working with client"
        />
      </div>

      {/* About Content */}
      <div className="about-content">

        {/* LEFT */}
        <div className="about-text">

          <span className="section-label">
            About Me
          </span>

          <h2>
            Professional <span>Problem</span>
            <br />
            <span>Solutions</span> For Digital Products
          </h2>

          <p>
            I am a Full Stack Developer focused on building modern,
            responsive and scalable digital solutions. I combine clean
            code, creative thinking and user-centered design to create
            products that solve real-world problems.
          </p>

          <p>
            I work across frontend and backend technologies to transform
            ideas into reliable and user-friendly digital experiences.
          </p>

          {/* Skills */}
          <div className="about-skills">

            <div className="skill-column">
              <div>✓ <span>Branding &amp; Design</span></div>
              <div>✓ <span>Web Development</span></div>
            </div>

            <div className="skill-column">
              <div>✓ <span>Digital Marketing</span></div>
              <div>✓ <span>Product Design</span></div>
            </div>

          </div>

          <a href="#contact" className="about-btn">
            <span>Learn More</span>
            <strong>→</strong>
          </a>

        </div>


        {/* RIGHT EXPERIENCE */}
        <div className="about-experience">

          <div className="experience-circle"></div>

          <div className="experience-card card-one">
            <div className="experience-icon">✦</div>
            <span>Full Stack Developer</span>
            <strong>↗</strong>
          </div>

          <div className="experience-card card-two">
            <div className="experience-icon">✦</div>
            <span>UI/UX Designer</span>
            <strong>↗</strong>
          </div>

          <div className="experience-card card-three">
            <div className="experience-icon">✦</div>
            <span>Software Developer</span>
            <strong>↗</strong>
          </div>

          <div className="experience-badge">
            <strong>3+</strong>
            <span>Years Of</span>
            <span>Experience</span>
          </div>

          {/* Decorative squares */}
          <div className="square square-one"></div>
          <div className="square square-two"></div>
          <div className="square square-three"></div>

        </div>

      </div>

    </section>
  );
}

export default About;
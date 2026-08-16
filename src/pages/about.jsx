import "../assets/css/about.css";
import aboutImage from "../assets/image/about.jpg";
import { useContent } from "../admin/ContentContext.jsx";

function About() {
  const { content } = useContent();
  const about = content.about;

  return (
    <section className="about-section" id="about">

      {/* Background Grid */}
  
        <div className="hero-lines"></div>
      <div className="hero-bg-text">BAJUUN</div>

      {/* Page Heading */}
      <div className="about-header">
        <span>{about.headingTop}</span>

        <h1>
          {about.headingTitle} <strong>{about.headingStrong}</strong>
        </h1>

        <div className="about-breadcrumb">
          <a href="#home">Home</a>
          <b>•</b>
          <span>{about.headingTop}</span>
        </div>
      </div>

      {/* Main Image */}
      <div className="about-image-wrapper">
        <img
          src={about.image || aboutImage}
          alt={about.headingTop}
        />
      </div>

      {/* About Content */}
      <div className="about-content">

        {/* LEFT */}
        <div className="about-text">

          <span className="section-label">
            {about.label}
          </span>

          <h2>
            {about.titlePrefix} <span>{about.titleHighlight}</span>
            <br />
            <span>{about.titleHighlight2}</span> {about.titleSuffix}
          </h2>

          <p>
            {about.description1}
          </p>

          <p>
            {about.description2}
          </p>

          {/* Skills */}
          <div className="about-skills">

            <div className="skill-column">
              {about.skillsLeft.map((skill, i) => (
                <div key={i}>✓ <span>{skill}</span></div>
              ))}
            </div>

            <div className="skill-column">
              {about.skillsRight.map((skill, i) => (
                <div key={i}>✓ <span>{skill}</span></div>
              ))}
            </div>

          </div>

          <a href="#contact" className="about-btn">
            <span>{about.button}</span>
            <strong>→</strong>
          </a>

        </div>


        {/* RIGHT EXPERIENCE */}
        <div className="about-experience">

          <div className="experience-circle"></div>

          <div className="experience-card card-one">
            <div className="experience-icon">✦</div>
            <span>{about.role1}</span>
            <strong>↗</strong>
          </div>

          <div className="experience-card card-two">
            <div className="experience-icon">✦</div>
            <span>{about.role2}</span>
            <strong>↗</strong>
          </div>

          <div className="experience-card card-three">
            <div className="experience-icon">✦</div>
            <span>{about.role3}</span>
            <strong>↗</strong>
          </div>

          <div className="experience-badge">
            <strong>{about.badgeYears}</strong>
            {about.badgeText.map((text, i) => (
              <span key={i}>{text}</span>
            ))}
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
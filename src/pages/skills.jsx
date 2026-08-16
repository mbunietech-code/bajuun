import "../assets/css/skills.css";

function Skills() {

  const skills = [
    {
      name: "React",
      level: "95%",
      icon: "⚛"
    },
    {
      name: "JavaScript",
      level: "90%",
      icon: "JS"
    },
    {
      name: "Laravel",
      level: "93%",
      icon: "L"
    },
    {
      name: "PHP",
      level: "90%",
      icon: "PHP"
    },
    {
      name: "MySQL",
      level: "86%",
      icon: "◆"
    },
    {
      name: "Flutter",
      level: "82%",
      icon: "F"
    },
    {
      name: "Python",
      level: "80%",
      icon: "🐍"
    },
    {
      name: "Git",
      level: "94%",
      icon: "◆"
    }
  ];

  return (
    <section className="skills" id="skills">
{/* Background lines */}
            <div className="hero-lines"></div>

      <div className="skills-container">

        {/* LEFT CONTENT */}
        <div className="skills-content">

          <p className="skills-label">
            My Skills
          </p>

          <h2>
            Let's Explore Popular
            <br />
            <span>Skills & Experience</span>
          </h2>

          <p className="skills-description">
            I build modern, responsive and scalable digital
            solutions using modern technologies and clean
            development practices.
          </p>

          <a href="#about" className="skills-btn">
            Learn More
            <span>›</span>
          </a>

        </div>

        {/* RIGHT SKILLS */}
        <div className="skills-grid">
              {/*Background word? */}
                <div className="hero-bg-text">BAJUUN</div> {/*Background word? */}
               

          {skills.map((skill, index) => (

            <div className="skill-card" key={index}>

              <div className="skill-icon">
                {skill.icon}
              </div>

              <h3>
                {skill.name}
              </h3>

              <div className="skill-level">
                {skill.level}
              </div>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}

export default Skills;
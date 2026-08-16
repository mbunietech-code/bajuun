import "../assets/css/skills.css";
import { useContent } from "../admin/ContentContext.jsx";

function Skills() {
  const { content } = useContent();
  const skillsData = content.skills;

  return (
    <section className="skills" id="skills">
{/* Background lines */}
            <div className="hero-lines"></div>

      <div className="skills-container">

        {/* LEFT CONTENT */}
        <div className="skills-content">

          <p className="skills-label">
            {skillsData.label}
          </p>

          <h2>
            {skillsData.titlePrefix}
            <br />
            <span>{skillsData.titleHighlight}</span>
          </h2>

          <p className="skills-description">
            {skillsData.description}
          </p>

          <a href="#about" className="skills-btn">
            {skillsData.button}
            <span>›</span>
          </a>

        </div>

        {/* RIGHT SKILLS */}
        <div className="skills-grid">
              {/*Background word? */}
                <div className="hero-bg-text">{skillsData.bgText}</div>
               

          {skillsData.skills.map((skill, index) => (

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
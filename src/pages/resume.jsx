import "../assets/css/resume.css";
import { useContent } from "../admin/ContentContext.jsx";

function Resume() {
    const { content } = useContent();
    const resume = content.resume;
    const leftColumn = resume.experiences.slice(0, 2);
    const rightColumn = resume.experiences.slice(2);

    return (
        <section className="resume" id="resume">

            {/* Background lines */}
            <div className="hero-lines"></div>

            <div className="resume-container">
                {/*Background word? */}
                <div className="hero-bg-text">{resume.bgText}</div>
               
                {/* LEFT SIDE */}
                <div className="resume-symbol">
                    <div className="symbol-circle">
                        <img
                          src={resume.image || "/logo.jpeg"}
                          alt="logo"
                          className="symbol-img"
                        />
                    </div>
                </div>

                {/* RIGHT SIDE */}
                <div className="resume-content">

                    <div className="resume-label">
                        {resume.label}
                    </div>

                    <h2>
                        {resume.titlePrefix} <span>{resume.titleHighlight}</span>
                        <br />
                        {resume.titleSuffix}
                    </h2>

                    <div className="experience-card">
                        <div className="experience-column">
                            {leftColumn.map((item, index) => (
                                <div className="experience-item" key={index}>
                                    <div className="experience-icon">{item.icon}</div>
                                    <div>
                                        <span className="experience-date">
                                            {item.date}
                                        </span>
                                        <h3>{item.title}</h3>
                                        <p>{item.company}</p>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="hero-bg-text">BAJUUN</div>

                        <div className="experience-column">
                            {rightColumn.map((item, index) => (
                                <div className="experience-item" key={index}>
                                    <div className="experience-icon">{item.icon}</div>
                                    <div>
                                        <span className="experience-date">
                                            {item.date}
                                        </span>
                                        <h3>{item.title}</h3>
                                        <p>{item.company}</p>
                                    </div>
                                </div>
                            ))}
                        </div>

                    </div>

                </div>

            </div>

        </section>
    );
}

export default Resume;
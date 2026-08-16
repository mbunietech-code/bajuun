import "../assets/css/resume.css";

function Resume() {
    return (
        <section className="resume" id="resume">

            {/* Background lines */}
            <div className="hero-lines"></div>

            <div className="resume-container">
                {/*Background word? */}
                <div className="hero-bg-text">BAJUUN</div> {/*Background word? */}
               
                {/* LEFT SIDE */}
                <div className="resume-symbol">
                    <div className="symbol-circle">
                        <img src="/logo.jpeg" alt="logo" className="symbol-img" />
                    </div>
                </div>

                {/* RIGHT SIDE */}
                <div className="resume-content">

                    <div className="resume-label">
                        My Resume
                    </div>

                    <h2>
                        Real <span>Problem Solutions</span>
                        <br />
                        Experience
                    </h2>

                    <div className="experience-card">

                        {/* LEFT COLUMN */}
                        <div className="experience-column">

                            <div className="experience-item">
                                <div className="experience-icon">↗</div>

                                <div>
                                    <span className="experience-date">
                                        2021 - Present
                                    </span>

                                    <h3>Lead Product Designer</h3>

                                    <p>Google</p>
                                </div>
                            </div>

                            <div className="experience-item">
                                <div className="experience-icon">↗</div>

                                <div>
                                    <span className="experience-date">
                                        2018 - 2021
                                    </span>

                                    <h3>
                                        Senior Product
                                        <br />
                                        Designer
                                    </h3>

                                    <p>Webflow</p>
                                </div>
                            </div>

                        </div>
 <div className="hero-bg-text">BAJUUN</div>
                        {/* RIGHT COLUMN */}
                        <div className="experience-column">

                            <div className="experience-item">
                                <div className="experience-icon">↗</div>

                                <div>
                                    <span className="experience-date">
                                        2016 - 2018
                                    </span>

                                    <h3>Junior UX/UI Designer</h3>

                                    <p>LinkedIn</p>
                                </div>
                            </div>

                            <div className="experience-item">
                                <div className="experience-icon">↗</div>

                                <div>
                                    <span className="experience-date">
                                        2014 - 2016
                                    </span>

                                    <h3>Graphics Designer</h3>

                                    <p>Apple</p>
                                </div>
                            </div>

                        </div>

                    </div>

                </div>

            </div>

        </section>
    );
}

export default Resume;
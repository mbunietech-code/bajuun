import React from "react";
import "../assets/css/ServiceDetails.css";
import webDevelopment from "../assets/image/web-development.jpg";
import mobileDevelopment from "../assets/image/mobile-development.jpg";

const ServiceDetails = () => {
  return (
    <main className="service-details-page">

      {/* ================= PAGE HERO ================= */}
      <section className="service-page-hero">
        <div className="service-page-hero-inner">
          <h1>Popular Service</h1>

          <div className="service-breadcrumb">
            <span>Home</span>
            <span>•</span>
            <span className="active">Popular Service</span>
          </div>
        </div>
      </section>


      {/* ================= SERVICE INTRO ================= */}
      <section className="service-intro">
        <div className="service-intro-container">

          {/* LEFT SIDE */}
          <div className="service-visual">

            <div className="service-image image-main">
              <img
                src={webDevelopment}
                alt="Web Development"
              />
            </div>

            <div className="service-image image-small">
              <img
                src={mobileDevelopment}
                alt="Mobile Application Development"
              />
            </div>

    

          </div>


          {/* RIGHT SIDE */}
          <div className="service-content">

            <span className="service-label">
              What I Do
            </span>

            <h2>
              Real{" "}
              <span>Problem Solutions</span>{" "}
              Experience
            </h2>

            <p>
              I build modern, responsive and scalable digital
              solutions that solve real business problems and
              deliver meaningful experiences for users.
            </p>

            <div className="service-features">

              <div className="service-feature">
                <span className="check-icon">✓</span>
                <span>5+ Years Of Experience</span>
              </div>

              <div className="service-feature">
                <span className="check-icon">✓</span>
                <span>Professional Web Developer</span>
              </div>

              <div className="service-feature">
                <span className="check-icon">✓</span>
                <span>Mobile Apps Development</span>
              </div>

              <div className="service-feature">
                <span className="check-icon">✓</span>
                <span>UI/UX Design & Development</span>
              </div>

            </div>

            <a href="#contact" className="service-learn-btn">
              Learn More
              <span>›</span>
            </a>

          </div>

        </div>
      </section>


      {/* ================= SERVICES LIST ================= */}
      <section className="service-list-section">

        <div className="service-list-container">

          <div className="service-list-heading">
            <span>My Services</span>

            <h2>
              Digital Solutions
              <span> For Your Business</span>
            </h2>
          </div>


          <div className="service-list-grid">

            <div className="service-item">
              <span className="service-number">01.</span>

              <div>
                <h3>Web Development</h3>
                <p>
                  Modern and responsive websites built
                  for performance, security and scalability.
                </p>
              </div>

              <a href="#contact">↗</a>
            </div>


            <div className="service-item">
              <span className="service-number">02.</span>

              <div>
                <h3>Mobile Application</h3>
                <p>
                  User-friendly mobile applications
                  designed for Android and modern platforms.
                </p>
              </div>

              <a href="#contact">↗</a>
            </div>


            <div className="service-item">
              <span className="service-number">03.</span>

              <div>
                <h3>UI/UX Design</h3>
                <p>
                  Clean and intuitive interfaces focused
                  on usability and user experience.
                </p>
              </div>

              <a href="#contact">↗</a>
            </div>


            <div className="service-item">
              <span className="service-number">04.</span>

              <div>
                <h3>System Development</h3>
                <p>
                  Custom business systems and management
                  platforms built around your requirements.
                </p>
              </div>

              <a href="#contact">↗</a>
            </div>

          </div>

        </div>

      </section>

    </main>
  );
};

export default ServiceDetails;
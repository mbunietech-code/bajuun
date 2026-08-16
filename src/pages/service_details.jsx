import React from "react";
import "../assets/css/ServiceDetails.css";
import webDevelopment from "../assets/image/web-development.jpg";
import mobileDevelopment from "../assets/image/mobile-development.jpg";
import { useContent } from "../admin/ContentContext.jsx";

const ServiceDetails = () => {
  const { content } = useContent();
  const service = content.service;

  return (
    <main className="service-details-page">

      {/* ================= PAGE HERO ================= */}
      <section className="service-page-hero">
        <div className="service-page-hero-inner">
          <h1>{service.heroTitle}</h1>

          <div className="service-breadcrumb">
            <span>Home</span>
            <span>•</span>
            <span className="active">{service.heroTitle}</span>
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
                src={service.imageMain || webDevelopment}
                alt="Web Development"
              />
            </div>

            <div className="service-image image-small">
              <img
                src={service.imageSmall || mobileDevelopment}
                alt="Mobile Application Development"
              />
            </div>

    

          </div>


          {/* RIGHT SIDE */}
          <div className="service-content">

            <span className="service-label">
              {service.label}
            </span>

            <h2>
              {service.titlePrefix}{" "}
              <span>{service.titleHighlight}</span>{" "}
              {service.titleSuffix}
            </h2>

            <p>
              {service.description}
            </p>

            <div className="service-features">

              {service.features.map((feature, index) => (
                <div className="service-feature" key={index}>
                  <span className="check-icon">✓</span>
                  <span>{feature}</span>
                </div>
              ))}

            </div>

            <a href="#contact" className="service-learn-btn">
              {service.button}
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

            {service.services.map((item, index) => (
              <div className="service-item" key={index}>
                <span className="service-number">{item.number}</span>

                <div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>

                <a href="#contact">↗</a>
              </div>
            ))}

          </div>

        </div>

      </section>

    </main>
  );
};

export default ServiceDetails;
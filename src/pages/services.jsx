import "../assets/css/services.css";
import { useContent } from "../admin/ContentContext.jsx";

function Services() {
    const { content } = useContent();
    const servicesData = content.services;

    return (

        <section className="services" id="services">
            {/* Background lines */}
            <div className="hero-lines"></div>

            <div className="services-container">

                {/* HEADER */}
                <div className="services-header">

                    <p className="services-label">
                        {servicesData.label}
                    </p>

                    <h2>
                        {servicesData.titlePrefix} <span>{servicesData.titleHighlight}</span>
                        <br />
                        {servicesData.titleSuffix}
                    </h2>

                </div>

                {/* SERVICES */}
                <div className="services-grid">

                    {servicesData.services.map((service, index) => (
                        <div className="service-card" key={index}>

                            <div className="service-number">
                                {service.number}
                            </div>

                            <div className="service-info">

                                <h3>
                                    {service.title}
                                </h3>

                                <p>
                                    {service.description}
                                </p>

                            </div>

                            <a href="#contact" className="service-arrow">
                                ↗
                            </a>

                        </div>
                    ))}

                </div>

            </div>

        </section>
    );
}

export default Services;
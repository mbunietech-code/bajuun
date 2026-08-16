import "../assets/css/services.css";

function Services() {
    const services = [
        {
            number: "01.",
            title: "Website Development",
            description: "Modern, responsive and high-performance websites."
        },
        {
            number: "02.",
            title: "Web Application Development",
            description: "Scalable web applications built with modern technologies."
        },
        {
            number: "03.",
            title: "Mobile Application Development",
            description: "Beautiful and functional mobile applications."
        },
        {
            number: "04.",
            title: "UI/UX Design",
            description: "Clean and user-friendly digital experiences."
        },
        {
            number: "05.",
            title: "System Development",
            description: "Custom business systems designed for your workflow."
        },
        {
            number: "06.",
            title: "API & Database Development",
            description: "Secure APIs and reliable database solutions."
        }
    ];

    return (

        <section className="services" id="services">
            {/* Background lines */}
            <div className="hero-lines"></div>

            <div className="services-container">

                {/* HEADER */}
                <div className="services-header">

                    <p className="services-label">
                        Popular Services
                    </p>

                    <h2>
                        My <span>Special Service</span> For your
                        <br />
                        Business Development
                    </h2>

                </div>

                {/* SERVICES */}
                <div className="services-grid">

                    {services.map((service, index) => (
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
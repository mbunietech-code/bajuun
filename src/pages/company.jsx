import "../assets/css/company.css";
import bwmhsLogo from "../assets/image/bwmhs-logo.png";
import mbunietechLogo from "../assets/image/mbunietech-logo.png";
import { useContent } from "../admin/ContentContext.jsx";



function Company() {
  const logos = {
    BWMHS: bwmhsLogo,
    MBUNIETECH: mbunietechLogo,
  };

  const { content } = useContent();
  const clients = content.company.clients.map((client) => ({
    ...client,
    logo: logos[client.name] || bwmhsLogo,
  }));



  return(
  <company className="company">
   
      {/* CLIENT MARQUEE */}
      <section className="client-marquee">
        <div className="client-track">
          {/* FIRST SET */}
          {clients.map((client, index) => (
            <div className="client-item" key={`c1-${index}`} title={client.fullName}>
              <div className="client-logo-box">
                <img src={client.logo} alt={client.fullName} />
              </div>
              <span>{client.name}</span>
            </div>
          ))}

          {/* SECOND SET */}
          {clients.map((client, index) => (
            <div className="client-item" key={`c2-${index}`} title={client.fullName}>
              <div className="client-logo-box">
                <img src={client.logo} alt={client.fullName} />
              </div>
              <span>{client.name}</span>
            </div>
          ))}
        </div>
      </section>
      </company>
  );

}

export default Company;
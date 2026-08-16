import "../assets/css/company.css";
import bwmhsLogo from "../assets/image/bwmhs-logo.png";
import mbunietechLogo from "../assets/image/mbunietech-logo.png";



function Company() {
  const clients = [
    {
      logo: bwmhsLogo,
      name: "BWMHS",
      fullName: "Benjamin William Mkapa High School",
    },
    {
      logo: mbunietechLogo,
      name: "MBUNIETECH",
      fullName: "MBUNIETECH",
    },
  ];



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
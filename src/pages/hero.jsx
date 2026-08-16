import "../assets/css/hero.css";
import heroImage from "../assets/image/hero.png";

function Hero() {
  return (
    <section className="hero" id="home">

     {/*Background word? */}
      <div className="hero-bg-text">BAJUUN</div>

      {/* Background lines */}
      <div className="hero-lines"></div>

      <div className="hero-container">

        {/* LEFT CONTENT */}
        <div className="hero-content">

          <h1>
            <span>TURNING COMPLEX </span> IDEAS  
            <br />
           INTO CLEAN 
            <br />
            CODE
          </h1>

          <p>
            I design and build high-performance websites and applications 
            that help businesses grow.
          </p>

          <a href="#projects" className="hero-btn">
            <span>SEE PROJECTS</span>
            <strong>→</strong>
          </a>

        </div>

        {/* RIGHT IMAGE */}
        <div className="hero-image">

          <div className="image-glow"></div>

          <img
            src={heroImage}
            alt="Full Stack Developer"
          />

        </div>

      </div>

      
     
    </section>
  );
}

export default Hero;
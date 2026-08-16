import "../assets/css/hero.css";
import heroImage from "../assets/image/hero.png";
import { useContent } from "../admin/ContentContext.jsx";

function Hero() {
  const { content } = useContent();
  const hero = content.hero;

  return (
    <section className="hero" id="home">

     {/*Background word? */}
      <div className="hero-bg-text">{hero.bgText}</div>

      {/* Background lines */}
      <div className="hero-lines"></div>

      <div className="hero-container">

        {/* LEFT CONTENT */}
        <div className="hero-content">

          <h1>
            <span>{hero.titleLine1} </span>
            <br />
            {hero.titleLine2}
            <br />
            {hero.titleLine3}
          </h1>

          <p>
            {hero.description}
          </p>

          <a href="#projects" className="hero-btn">
            <span>{hero.button}</span>
            <strong>→</strong>
          </a>

        </div>

        {/* RIGHT IMAGE */}
        <div className="hero-image">

          <div className="image-glow"></div>

          <img
            src={hero.image || heroImage}
            alt="Full Stack Developer"
          />

        </div>

      </div>

      
     
    </section>
  );
}

export default Hero;
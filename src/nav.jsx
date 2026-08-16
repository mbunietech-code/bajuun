import "./assets/css/nav.css";
import "./index.css";

function Nav() {
  return (
    <nav className="navbar">

      <div className="logo">
        <h2>Amiri<span>.</span></h2>
      </div>

      <div className="nav-links">
        <a href="#home">Home</a>
        <a href="#service">Service</a>
        <a href="#projects">Projects</a>
        <a href="#about">About</a>
        <a href="#contact">Contact</a>
      </div>

      <button className="menu-btn">
        ☰
      </button>

    </nav>
  );
}

export default Nav;
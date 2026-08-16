import { useState } from "react";
import "../assets/css/nav.css";
import "../assets/css/index.css";
import { Link } from "react-router-dom";

function Nav() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="navbar">

      <div className="logo">
        <img src="/logo.jpeg" alt="logo" className="logo-img" />
        <h2>Amiri Bajuun<span>.</span></h2>
      </div>

      <div className={`nav-links${open ? " open" : ""}`}>
        <Link to="/" onClick={() => setOpen(false)}>Home</Link>
        <Link to="/service" onClick={() => setOpen(false)}>Service</Link>
        <Link to="/projects" onClick={() => setOpen(false)}>Projects</Link>
        <Link to="/about" onClick={() => setOpen(false)}>About</Link>
        <Link to="/contact" onClick={() => setOpen(false)}>Contact</Link>
      </div>

      <button
        className="menu-btn"
        onClick={() => setOpen(!open)}
        aria-label="Toggle menu"
      >
        {open ? "✕" : "☰"}
      </button>

    </nav>
  );
}

export default Nav;
import React, { useState } from "react";
import "../assets/css/project.css";
import mujuice from "../assets/image/mujuice.jpg";
import mbunietech from "../assets/image/mbunietech.jpg";
import portfolio from "../assets/image/portfolio.jpg";
import schoolSystem from "../assets/image/school-system.jpg";
import graphics from "../assets/image/graphics.jpg";
import branding from "../assets/image/branding.jpg";

const projects = [
  {
    id: 1,
    category: "Mobile Apps",
    title: "MuJuice Mobile Application",
    image: mujuice,
  },
  {
    id: 2,
    category: "Development",
    title: "MBUNIETECH Business Platform",
    image: mbunietech,
  },
  {
    id: 3,
    category: "Design",
    title: "Modern Portfolio Website",
    image: portfolio,
  },
  {
    id: 4,
    category: "Development",
    title: "School Management System",
    image: schoolSystem,
  },
  {
    id: 5,
    category: "Design",
    title: "Creative Graphics Design",
    image: graphics,
  },
  {
    id: 6,
    category: "Branding",
    title: "Digital Brand Identity",
    image: branding,
  },
];

const categories = [
  "Show All",
  "Design",
  "Branding",
  "Marketing",
  "Development",
  "Mobile Apps",
  "Graphics",
];

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState("Show All");

  const filteredProjects =
    activeCategory === "Show All"
      ? projects
      : projects.filter(
          (project) => project.category === activeCategory
        );

  return (
    <section className="projects-section" id="projects">
      {/* Background lines */}
            <div className="hero-lines"></div>

            {/*Background word? */}
                <div className="hero-bg-text">BAJUUN</div> {/*Background word? */}
               
      <div className="projects-container">

        {/* PAGE HEADER */}
        <div className="projects-header">
          <h1>Project Grid View</h1>

          <div className="projects-breadcrumb">
            <span>Home</span>
            <span className="breadcrumb-dot">•</span>
            <span className="active">Project Grid View</span>
          </div>
        </div>

        {/* FILTERS */}
        <div className="project-filters">
          {categories.map((category) => (
            <button
              key={category}
              className={
                activeCategory === category
                  ? "filter-btn active"
                  : "filter-btn"
              }
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        {/* PROJECT GRID */}
        <div className="project-grid">
          {filteredProjects.map((project) => (
            <article className="project-card" key={project.id}>

              <div className="project-image-wrapper">
                <img
                  src={project.image}
                  alt={project.title}
                  className="project-image"
                />

                <div className="project-overlay">
                  <a href={`#project-${project.id}`}>
                    ↗
                  </a>
                </div>
              </div>

              <div className="project-info">
                <span className="project-category">
                  {project.category}
                </span>

                <h2>{project.title}</h2>
              </div>

            </article>
          ))}
        </div>

        {/* VIEW MORE */}
        <div className="projects-more">
          <button className="view-more-btn">
            View More Projects
            <span>›</span>
          </button>
        </div>

      </div>
    </section>
  );
}
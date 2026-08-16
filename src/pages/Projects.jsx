import React, { useState } from "react";
import "../assets/css/project.css";
import mujuice from "../assets/image/mujuice.jpg";
import mbunietech from "../assets/image/mbunietech.jpg";
import portfolio from "../assets/image/portfolio.jpg";
import schoolSystem from "../assets/image/school-system.jpg";
import graphics from "../assets/image/graphics.jpg";
import branding from "../assets/image/branding.jpg";
import { useContent } from "../admin/ContentContext.jsx";

const projectImages = {
  1: mujuice,
  2: mbunietech,
  3: portfolio,
  4: schoolSystem,
  5: graphics,
  6: branding,
};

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
  const { content } = useContent();
  const projects = content.projects.projects.map((p, index) => ({
    ...p,
    image:
      p.image ||
      projectImages[p.id] ||
      projectImages[index + 1] ||
      mujuice,
  }));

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
          <h1>{content.projects.pageTitle}</h1>

          <div className="projects-breadcrumb">
            <span>Home</span>
            <span className="breadcrumb-dot">•</span>
            <span className="active">{content.projects.pageTitle}</span>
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
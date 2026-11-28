import React from "react";

const projects = [
  {
    number: "01",
    title: "Heart Disease Prediction",
    category: "Machine Learning",
    description:
      "A machine learning project designed to predict the possibility of heart disease using patient health-related data.",
    tech: ["Python", "Pandas", "NumPy", "Scikit-learn", "Matplotlib"],
    icon: "❤️",
    status: "ML Project",
    github: "https://github.com/YOUR_USERNAME",
    demo: ""
  },
  {
    number: "02",
    title: "Automatic Room Control",
    category: "IoT / Embedded Systems",
    description:
      "An ESP32-based project focused on automatic room control using connected hardware components.",
    tech: ["ESP32", "IoT", "Embedded C"],
    icon: "💡",
    status: "Hardware Project",
    github: "https://github.com/YOUR_USERNAME",
    demo: ""
  },
  {
    number: "03",
    title: "Fire Alarm System",
    category: "Electronics / IoT",
    description:
      "A fire alarm system project designed to detect fire-related conditions and provide an alert.",
    tech: ["Electronics", "Sensors", "Embedded Systems"],
    icon: "🔥",
    status: "Electronics Project",
    github: "https://github.com/YOUR_USERNAME",
    demo: ""
  }
];

export default function Projects() {
  return (
    <section className="projects-section" id="projects">
      <div className="section-heading">
        <span className="section-tag">MY WORK</span>
        <h2>Featured <span>Projects</span></h2>
        <p>Some projects that reflect my learning and practical skills.</p>
      </div>

      <div className="projects-grid">
        {projects.map((project) => (
          <article className="project-card" key={project.number}>
            <div className="project-top">
              <span className="project-number">{project.number}</span>
              <span className="project-icon">{project.icon}</span>
            </div>

            <span className="project-status">{project.status}</span>
            <h3>{project.title}</h3>
            <p className="project-category">{project.category}</p>
            <p className="project-description">{project.description}</p>

            <div className="project-tech">
              {project.tech.map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>

            <div className="project-actions">
              <a href={project.github} target="_blank" rel="noreferrer">
                GitHub ↗
              </a>

              {project.demo ? (
                <a href={project.demo} target="_blank" rel="noreferrer">
                  Live Demo ↗
                </a>
              ) : (
                <span className="demo-unavailable">Demo coming soon</span>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
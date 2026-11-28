function Skills() {
  const skills = [
    "Python",
    "NumPy",
    "Pandas",
    "Scikit-learn",
    "Machine Learning",
    "SQL",
    "Git & GitHub",
    "Data Structures"
  ];

  return (
    <section id="skills" className="section">
      <h2>My Skills</h2>

      <div className="skills-container">
        {skills.map((skill, index) => (
          <div className="skill-card" key={index}>
            {skill}
          </div>
        ))}
      </div>
    </section>
  );
}

export default Skills;
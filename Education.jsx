function Education() {
  const education = [
    {
      number: "01",
      level: "SECONDARY EDUCATION",
      title: "Class 10th",
      percentage: "75%",
      detail: "Secondary School Education",
      icon: "🏫",
      year: "Completed"
    },
    {
      number: "02",
      level: "SENIOR SECONDARY",
      title: "Class 12th",
      percentage: "75%",
      detail: "Science Stream (PCM)",
      icon: "📚",
      year: "Completed"
    }
  ];

  return (
    <section className="education-v2 section" id="education">

      {/* Heading */}
      <div className="education-heading">
        <span className="edu-tag">MY ACADEMIC JOURNEY</span>
        <h2>Education <span>& Achievements</span></h2>
        <p>
          Every step in my education is a step towards
          becoming an AI/ML Engineer.
        </p>
      </div>

      {/* Academic Stats */}
      <div className="academic-stats">

        <div className="academic-stat">
          <span>🎓</span>
          <strong>3</strong>
          <p>Education Stages</p>
        </div>

        <div className="academic-stat">
          <span>📊</span>
          <strong>8.0</strong>
          <p>First Year CGPA</p>
        </div>

        <div className="academic-stat">
          <span>📅</span>
          <strong>2029</strong>
          <p>Expected Graduation</p>
        </div>

      </div>

      {/* Education Timeline */}
      <div className="edu-timeline">

        {education.map((item) => (
          <div className="edu-timeline-card" key={item.number}>

            <div className="edu-timeline-number">
              {item.number}
            </div>

            <div className="edu-icon">
              {item.icon}
            </div>

            <div className="edu-content">
              <span className="edu-tag">
                {item.level}
              </span>

              <h3>{item.title}</h3>

              <p>{item.detail}</p>

              <span className="edu-completed">
                ✓ {item.year}
              </span>
            </div>

            <div className="edu-result">
              <strong>{item.percentage}</strong>
              <span>Percentage</span>
            </div>

          </div>
        ))}

        {/* University */}
        <div className="edu-timeline-card university-card">

          <div className="edu-timeline-number">
            03
          </div>

          <div className="edu-icon">🎓</div>

          <div className="edu-content">

            <span className="edu-tag">
              UNDERGRADUATE DEGREE
            </span>

            <h3>Bachelor of Technology</h3>

            <p className="edu-degree">
              Computer Science Engineering
              <br />
              Specialization: Artificial Intelligence
            </p>

            <h4>Gautam Buddha University</h4>

            <span className="edu-location">
              📍 Greater Noida, Uttar Pradesh, India
            </span>

            <div className="edu-completed">
              Currently Pursuing
            </div>

          </div>

          <div className="edu-result">
            <strong>8.0</strong>
            <span>First Year CGPA</span>
          </div>

        </div>

      </div>

      {/* University Highlights */}
      <div className="university-highlight">

        <div className="university-highlight-icon">
          🏛️
        </div>

        <div>
          <span className="edu-tag">
            MY UNIVERSITY
          </span>

          <h3>Gautam Buddha University</h3>

          <p>
            Pursuing B.Tech in Computer Science Engineering
            with Artificial Intelligence specialization.
            Building a strong foundation in programming,
            data science and intelligent technologies.
          </p>

          <div className="university-tags">
            <span>B.Tech CSE (AI)</span>
            <span>2025 – 2029</span>
            <span>Undergraduate</span>
          </div>
        </div>

      </div>

    </section>
  );
}

export default Education;
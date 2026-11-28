function About() {
  return (
    <section className="about-v2 section" id="about">

      {/* Heading */}
      <div className="about-heading">
        <span className="about-tag">DISCOVER MY JOURNEY</span>
        <h2>About <span>Me</span></h2>
        <p>Get to know the person behind the code.</p>
      </div>

      {/* Main Profile */}
      <div className="about-main-grid">

        <div className="about-profile-card">
          <div className="profile-glow"></div>

          <div className="profile-avatar">
            AK
          </div>

          <span className="profile-status">
            <i></i> AI/ML Enthusiast
          </span>

          <h3>Akhil</h3>
          <p className="profile-role">
            Computer Science Engineering Student
          </p>

          <div className="profile-divider"></div>

          <div className="profile-info">
            <div>
              <span>🎓</span>
              <p>Gautam Buddha University</p>
            </div>

            <div>
              <span>📍</span>
              <p>Greater Noida, India</p>
            </div>

            <div>
              <span>💻</span>
              <p>Artificial Intelligence</p>
            </div>
          </div>

          <div className="profile-bottom">
            <span>UNDERGRADUATE</span>
            <span>2025 – 2029</span>
          </div>
        </div>

        {/* Introduction */}
        <div className="about-intro-card">

          <span className="about-tag">WHO AM I?</span>

          <h3>
            Exploring the world of
            <span> Artificial Intelligence.</span>
          </h3>

          <p>
            Hello! I'm Akhil, a B.Tech Computer Science
            Engineering student specializing in
            Artificial Intelligence at Gautam Buddha
            University.
          </p>

          <p>
            I am passionate about understanding how
            technology works and how intelligent systems
            can solve real-world problems.
          </p>

          <p>
            I am continuously developing my knowledge
            in Python, Data Science, Machine Learning
            and Artificial Intelligence through
            learning and practical projects.
          </p>

          <div className="about-highlight">
            <span>✦</span>
            <div>
              <strong>My Career Goal</strong>
              <p>
                To grow as an AI/ML Engineer and build
                meaningful, intelligent applications.
              </p>
            </div>
          </div>

        </div>
      </div>

      {/* Education */}
      <div className="about-sub-heading">
        <span className="about-tag">MY ACADEMIC JOURNEY</span>
        <h3>Education <span>& Background</span></h3>
      </div>

      <div className="education-card">
        <div className="education-icon">🎓</div>

        <div className="education-details">
          <span className="education-label">
            CURRENT EDUCATION
          </span>

          <h3>Bachelor of Technology (B.Tech)</h3>

          <p>
            Computer Science Engineering –
            Artificial Intelligence
          </p>

          <strong>Gautam Buddha University</strong>

          <div className="education-meta">
            <span>📅 2025 – 2029</span>
            <span>📍 Greater Noida, Uttar Pradesh</span>
          </div>
        </div>

        <div className="education-year">
          2025
          <span>STARTED</span>
        </div>
      </div>

      {/* Interests */}
      <div className="about-sub-heading">
        <span className="about-tag">WHAT I EXPLORE</span>
        <h3>Technical <span>Interests</span></h3>
      </div>

      <div className="about-interest-grid">

        <div className="interest-card">
          <div className="interest-icon">🐍</div>
          <h4>Python Programming</h4>
          <p>Programming and problem solving.</p>
        </div>

        <div className="interest-card">
          <div className="interest-icon">📊</div>
          <h4>Data Science</h4>
          <p>Working with data and discovering insights.</p>
        </div>

        <div className="interest-card">
          <div className="interest-icon">🤖</div>
          <h4>Machine Learning</h4>
          <p>Learning predictive models and algorithms.</p>
        </div>

        <div className="interest-card">
          <div className="interest-icon">🧠</div>
          <h4>Artificial Intelligence</h4>
          <p>Exploring intelligent technologies.</p>
        </div>

      </div>

      {/* Hobbies */}
      <div className="about-sub-heading">
        <span className="about-tag">BEYOND TECHNOLOGY</span>
        <h3>My <span>Hobbies</span></h3>
      </div>

      <div className="about-hobby-grid">

        <div className="hobby-v2-card">
          <span>🏏</span>
          <div>
            <h4>Cricket</h4>
            <p>Enjoy playing cricket and being part of a team.</p>
          </div>
        </div>

        <div className="hobby-v2-card">
          <span>📚</span>
          <div>
            <h4>Studying Machine Learning</h4>
            <p>Exploring new concepts and learning AI technologies.</p>
          </div>
        </div>

      </div>

    </section>
  );
}

export default About;
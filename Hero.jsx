function Hero() {
  return (
    <section id="home" className="home-hero">

      <div className="home-content">

        <div className="home-badge">
          ✨ AI / ML ENGINEERING STUDENT
        </div>

        <p className="home-intro">
          HELLO, I'M
        </p>

        <h1 className="home-name">
          AKHIL<span>.</span>
        </h1>

        <h2 className="home-title">
          Building the Future with
          <span> Artificial Intelligence</span>
        </h2>

        <p className="home-description">
          I am passionate about Machine Learning,
          Deep Learning and Generative AI.
          I love building intelligent solutions
          and turning ideas into reality.
        </p>

        <div className="home-buttons">
          <a href="#projects" className="home-btn">
            Explore Projects
          </a>

          <a href="#contact" className="home-btn-outline">
            Contact Me
          </a>
        </div>

        <div className="home-social">
          <span>AI Enthusiast</span>
          <span>•</span>
          <span>Developer</span>
          <span>•</span>
          <span>Learner</span>
        </div>

      </div>

      <div className="home-photo">
        <div className="photo-glow"></div>

        <img
          src="/akhil-photo.jpg.jpeg"
          alt="Profile"
        />
      </div>

    </section>
  );
}

export default Hero;
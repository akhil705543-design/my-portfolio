import React, { useState, useEffect } from "react";
import "./PortfolioAddons.css";

// CHANGE THIS TO YOUR REAL GITHUB USERNAME
const GITHUB_USERNAME = "YOUR_GITHUB_USERNAME";

// TECH STACK
const skills = [
  "Python", "NumPy", "Pandas",
  "Matplotlib", "Seaborn", "SciPy",
  "Scikit-learn", "SQL", "Machine Learning",
  "Deep Learning", "Git", "GitHub"
];

// LEARNING JOURNEY
const journey = [
  {
    year: "2025",
    title: "Started B.Tech CSE (AI)",
    desc: "Started my journey in Computer Science and Artificial Intelligence."
  },
  {
    year: "2026",
    title: "Python & Data Science",
    desc: "Learning Python, NumPy, Pandas, SQL and Data Visualization."
  },
  {
    year: "2026",
    title: "Machine Learning",
    desc: "Exploring ML algorithms, model evaluation and practical projects."
  },
  {
    year: "2027",
    title: "GenAI & Advanced AI",
    desc: "My next learning milestone: Deep Learning, LLMs and RAG."
  }
];

// CERTIFICATES
const certificates = [
  {
    name: "Python Programming",
    provider: "Add your certificate provider",
    link: "#"
  },
  {
    name: "Machine Learning",
    provider: "Add your certificate provider",
    link: "#"
  },
  {
    name: "Data Science",
    provider: "Add your certificate provider",
    link: "#"
  }
];

// AKHIL'S PERSONAL INFORMATION
const akhil = {
  name: "Akhil",
  age: 18,
  college: "Gautam Buddha University, Noida",
  course: "B.Tech Computer Science Engineering (AI)",
  location: "Uttrawali, Gautam Buddha Nagar, Noida",
  phone: "7055434152",
  email: "akhil705543@gmail.com",

  skills: [
    "Python",
    "NumPy",
    "Pandas",
    "Matplotlib",
    "Machine Learning"
  ],

  interests: [
    "Artificial Intelligence",
    "Machine Learning",
    "Python Programming",
    "Data Science"
  ]
};

// AI ASSISTANT KNOWLEDGE BASE
function getAnswer(question) {

  const q = question.toLowerCase().trim();

  // GREETINGS
  if (
    /^(hi|hello|hey|hii|good morning|good evening|namaste)[!. ]*$/.test(q)
  ) {
    return "Hello! Welcome to Akhil's Portfolio. I am his Personal Portfolio Assistant. You can ask me about his education, skills, college, projects and contact information.";
  }

  // NAME
  if (
    q.includes("your name") ||
    q.includes("akhil name") ||
    q.includes("who is akhil") ||
    q.includes("about akhil") ||
    q.includes("introduce") ||
    q === "name"
  ) {
    return `My name is ${akhil.name}. I am a B.Tech CSE student specializing in Artificial Intelligence at ${akhil.college}. I am interested in Python, Data Science and Machine Learning.`;
  }

  // AGE
  if (q.includes("age") || q.includes("old are you")) {
    return `Akhil is ${akhil.age} years old.`;
  }

  // COLLEGE
  if (
    q.includes("college") ||
    q.includes("university") ||
    q.includes("study") ||
    q.includes("where does akhil")
  ) {
    return `Akhil studies at ${akhil.college}.`;
  }

  // COURSE
  if (
    q.includes("course") ||
    q.includes("degree") ||
    q.includes("branch") ||
    q.includes("b.tech") ||
    q.includes("btech") ||
    q.includes("qualification")
  ) {
    return `Akhil is pursuing ${akhil.course} at ${akhil.college}.`;
  }

  // SKILLS
  if (
    q.includes("skill") ||
    q.includes("technology") ||
    q.includes("tech stack") ||
    q.includes("technical knowledge")
  ) {
    return `Akhil's technical skills include:

${akhil.skills.map((skill, i) => `${i + 1}. ${skill}`).join("\n")}

He is interested in Artificial Intelligence and Data Science.`;
  }

  // PYTHON
  if (q.includes("python")) {
    return "Yes! Python is one of Akhil's technical skills. He is interested in using Python for programming, Data Science and Machine Learning.";
  }

  // NUMPY
  if (q.includes("numpy")) {
    return "Akhil has knowledge of NumPy, a Python library used for numerical computing and working with arrays.";
  }

  // PANDAS
  if (q.includes("pandas")) {
    return "Akhil has knowledge of Pandas, a Python library used for data manipulation and analysis.";
  }

  // MATPLOTLIB
  if (q.includes("matplotlib") || q.includes("data visualization")) {
    return "Akhil has knowledge of Matplotlib, a Python library used for creating graphs and data visualizations.";
  }

  // MACHINE LEARNING
  if (
    q.includes("machine learning") ||
    q.includes("ml knowledge") ||
    q.includes("ml")
  ) {
    return "Machine Learning is one of Akhil's technical skills and interests. He is interested in learning ML algorithms and building practical projects.";
  }

  // ARTIFICIAL INTELLIGENCE
  if (
    q.includes("artificial intelligence") ||
    q.includes("specialization") ||
    q.includes("ai branch")
  ) {
    return "Akhil is pursuing B.Tech in Computer Science Engineering with Artificial Intelligence specialization.";
  }

  // PROJECTS
  if (q.includes("project")) {
    return "You can explore Akhil's projects in the Projects section of this portfolio. For more information, please visit his Projects section.";
  }

  // GITHUB
  if (q.includes("github")) {
    return GITHUB_USERNAME !== "YOUR_GITHUB_USERNAME"
      ? `You can explore Akhil's coding work here: https://github.com/${GITHUB_USERNAME}`
      : "Akhil's GitHub profile link has not been configured yet. Please check the GitHub section of this portfolio.";
  }

  // EMAIL
  if (
    q.includes("email") ||
    q.includes("gmail") ||
    q.includes("mail id")
  ) {
    return `You can contact Akhil through his email:

${akhil.email}`;
  }

  // PHONE
  if (
    q.includes("phone") ||
    q.includes("mobile") ||
    q.includes("contact number") ||
    q.includes("telephone")
  ) {
    return `Akhil's contact number is ${akhil.phone}.`;
  }

  // CONTACT
  if (q.includes("contact") || q.includes("connect")) {
    return `You can contact Akhil through:

Email: ${akhil.email}
Phone: ${akhil.phone}`;
  }

  // ADDRESS
  if (
    q.includes("address") ||
    q.includes("location") ||
    q.includes("live") ||
    q.includes("hometown")
  ) {
    return `Akhil's location is ${akhil.location}.`;
  }

  // INTERESTS
  if (q.includes("interest") || q.includes("passion")) {
    return `Akhil's interests include:

${akhil.interests.join(", ")}.`;
  }

  // RESUME
  if (q.includes("resume") || q.includes("cv")) {
    return "You can view or download Akhil's resume from the Resume section of this portfolio.";
  }

  // CERTIFICATES
  if (
    q.includes("certificate") ||
    q.includes("achievement")
  ) {
    return "You can explore Akhil's certificates and achievements in the Certificates section of this portfolio.";
  }

  // THANK YOU
  if (
    q.includes("thank") ||
    q.includes("thanks")
  ) {
    return "You're welcome! Feel free to ask me anything about Akhil's portfolio.";
  }

  // DEFAULT RESPONSE
  return `I'm Akhil's Personal Portfolio Assistant.

I can answer questions about:

1. Akhil's introduction
2. Education and college
3. B.Tech CSE (AI)
4. Technical skills
5. Python, NumPy and Pandas
6. Machine Learning
7. Projects
8. GitHub
9. Email and contact information
10. Resume and certificates

Please ask me anything about Akhil!`;
}

// MAIN COMPONENT
function PortfolioAddons() {

  const [theme, setTheme] = useState("dark");
  const [rating, setRating] = useState(0);
  const [feedback, setFeedback] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const [chatOpen, setChatOpen] = useState(false);
  const [question, setQuestion] = useState("");

  const [messages, setMessages] = useState([
    {
      sender: "bot",
      text: "Hi! I am Akhil's Personal Portfolio Assistant. Ask me anything about his education, skills, college, projects or contact information."
    }
  ]);

  const [progress, setProgress] = useState(0);

  // SCROLL PROGRESS
  useEffect(() => {

    const updateProgress = () => {

      const total =
        document.documentElement.scrollHeight -
        window.innerHeight;

      const current =
        total > 0 ? (window.scrollY / total) * 100 : 0;

      setProgress(current);
    };

    window.addEventListener("scroll", updateProgress);

    updateProgress();

    return () =>
      window.removeEventListener("scroll", updateProgress);

  }, []);

  // THEME
  const toggleTheme = () => {

    const next = theme === "dark" ? "light" : "dark";

    setTheme(next);

    document.documentElement.dataset.theme = next;
  };

  // SEND CHAT MESSAGE
  const sendMessage = () => {

    if (!question.trim()) return;

    const userMessage = {
      sender: "user",
      text: question
    };

    const botMessage = {
      sender: "bot",
      text: getAnswer(question)
    };

    setMessages(old => [
      ...old,
      userMessage,
      botMessage
    ]);

    setQuestion("");
  };

  // SUBMIT RATING
  const submitRating = () => {

    if (rating === 0) return;

    const oldRatings = JSON.parse(
      localStorage.getItem("portfolioRatings") || "[]"
    );

    oldRatings.push({
      rating,
      feedback,
      date: new Date().toISOString()
    });

    localStorage.setItem(
      "portfolioRatings",
      JSON.stringify(oldRatings)
    );

    setSubmitted(true);
  };

  return (

    <div className="portfolio-addons" data-theme={theme}>

      {/* SCROLL PROGRESS */}

      <div
        className="scroll-progress"
        style={{ width: `${progress}%` }}
      />

      {/* THEME BUTTON */}

      <button className="theme-button" onClick={toggleTheme}>
        {theme === "dark" ? "☀️ Light Mode" : "🌙 Dark Mode"}
      </button>

      {/* TECH STACK */}

      <section className="addon-section" id="tech-stack">

        <p className="section-label">MY TECHNOLOGIES</p>

        <h2>Tech <span>Stack</span></h2>

        <p className="addon-description">
          Technologies and tools I use to build and explore AI solutions.
        </p>

        <div className="tech-grid">

          {skills.map((skill, index) => (

            <div className="tech-card" key={skill}>

              <span>{String(index + 1).padStart(2, "0")}</span>

              <h3>{skill}</h3>

            </div>

          ))}

        </div>

      </section>

      {/* GITHUB STATISTICS */}

      <section className="addon-section" id="github-stats">

        <p className="section-label">MY CODING ACTIVITY</p>

        <h2>GitHub <span>Statistics</span></h2>

        {GITHUB_USERNAME !== "YOUR_GITHUB_USERNAME" ? (

          <>

            <div className="github-grid">

              <img
                src={`https://github-readme-stats.vercel.app/api?username=${GITHUB_USERNAME}&show_icons=true&theme=tokyonight`}
                alt="GitHub statistics"
              />

              <img
                src={`https://github-readme-stats.vercel.app/api/top-langs/?username=${GITHUB_USERNAME}&layout=compact&theme=tokyonight`}
                alt="Most used programming languages"
              />

            </div>

            <img
              className="github-chart"
              src={`https://ghchart.rshah.org/2563eb/${GITHUB_USERNAME}`}
              alt="GitHub contribution graph"
            />

            <a
              className="addon-button"
              href={`https://github.com/${GITHUB_USERNAME}`}
              target="_blank"
              rel="noreferrer"
            >
              Visit GitHub →
            </a>

          </>

        ) : (

          <p className="addon-description">
            Add your GitHub username inside PortfolioAddons.jsx to display your real statistics.
          </p>

        )}

      </section>

      {/* JOURNEY TIMELINE */}

      <section className="addon-section" id="journey">

        <p className="section-label">MY PROGRESS</p>

        <h2>Learning <span>Journey</span></h2>

        <div className="timeline">

          {journey.map((item, index) => (

            <div className="timeline-item" key={index}>

              <div className="timeline-dot" />

              <div className="timeline-card">

                <span>{item.year}</span>

                <h3>{item.title}</h3>

                <p>{item.desc}</p>

              </div>

            </div>

          ))}

        </div>

      </section>

      {/* RESUME */}

      <section className="addon-section resume-section" id="resume">

        <p className="section-label">MY RESUME</p>

        <h2>Let's Explore My <span>Profile</span></h2>

        <p className="addon-description">
          Explore my academic background, technical skills and projects.
        </p>

        <a
          className="addon-button"
          href="/Akhil-Resume.pdf"
          target="_blank"
          rel="noreferrer"
        >
          View Resume ↗
        </a>

        <a
          className="addon-button secondary-button"
          href="/Akhil-Resume.pdf"
          download
        >
          Download Resume ↓
        </a>

      </section>

      {/* CERTIFICATES */}

      <section className="addon-section" id="certificates">

        <p className="section-label">ACHIEVEMENTS</p>

        <h2>Certificates & <span>Achievements</span></h2>

        <div className="certificate-grid">

          {certificates.map((certificate, index) => (

            <div className="certificate-card" key={index}>

              <div className="certificate-icon">🏆</div>

              <h3>{certificate.name}</h3>

              <p>{certificate.provider}</p>

              <a href={certificate.link}>
                View Certificate →
              </a>

            </div>

          ))}

        </div>

      </section>

      {/* RATING */}

      <section className="addon-section" id="visitor-rating">

        <p className="section-label">YOUR FEEDBACK</p>

        <h2>Rate My <span>Portfolio</span></h2>

        <div className="rating-card">

          {submitted ? (

            <h3>Thank you for your feedback!</h3>

          ) : (

            <>

              <p>How would you rate your experience?</p>

              <div className="stars">

                {[1, 2, 3, 4, 5].map(star => (

                  <button
                    key={star}
                    onClick={() => setRating(star)}
                    aria-label={`Rate ${star} stars`}
                    className={rating >= star ? "active-star" : ""}
                  >
                    ★
                  </button>

                ))}

              </div>

              <textarea
                placeholder="Share your feedback..."
                value={feedback}
                onChange={e => setFeedback(e.target.value)}
              />

              <button className="addon-button" onClick={submitRating}>
                Submit Rating
              </button>

            </>

          )}

        </div>

      </section>

      {/* ACADEMIC DOCUMENTS */}

      <section id="documents" className="documents-section">

        <div className="documents-heading">

          <span>MY ACHIEVEMENTS</span>

          <h2>My Documents</h2>

          <p>
            Explore my academic certificates and professional resume.
          </p>

        </div>

        <div className="documents-grid">

          {/* RESUME */}

          <div className="document-card">

            <div className="document-icon">📄</div>

            <h3>My Resume</h3>

            <p>Professional Resume - AI/ML Engineer</p>

            <a href="/Akhil-Resume.pdf" target="_blank" rel="noreferrer">
              View Resume ↗
            </a>

            <a href="/Akhil-Resume.pdf" download>
              Download Resume ↓
            </a>

          </div>

          {/* 10TH MARKSHEET */}

          <div className="document-card">

            <div className="document-icon">📘</div>

            <h3>Class 10th Marksheet</h3>

            <p>Secondary School Certificate</p>

            <a
              href="/Class-10-Marksheet.jpeg"
              target="_blank"
              rel="noreferrer"
            >
              View Marksheet ↗
            </a>

            <a href="/Class-10-Marksheet.jpeg" download>
              Download Marksheet ↓
            </a>

          </div>

          {/* 12TH MARKSHEET */}

          <div className="document-card">

            <div className="document-icon">🎓</div>

            <h3>Class 12th Marksheet</h3>

            <p>Senior Secondary Certificate</p>

            <a
              href="/Class-12-Marksheet.jpeg"
              target="_blank"
              rel="noreferrer"
            >
              View Marksheet ↗
            </a>

            <a href="/Class-12-Marksheet.jpeg" download>
              Download Marksheet ↓
            </a>

          </div>

        </div>

      </section>

      {/* AI PORTFOLIO ASSISTANT */}

      <button
        className="chat-toggle"
        onClick={() => setChatOpen(!chatOpen)}
      >
        {chatOpen ? "✕" : "🤖"}
      </button>

      {chatOpen && (

        <div className="chat-window">

          <div className="chat-header">

            <div>

              <h3>AI Portfolio Assistant</h3>

              <p>Ask me about Akhil</p>

            </div>

            <button onClick={() => setChatOpen(false)}>
              ✕
            </button>

          </div>

          <div className="chat-messages">

            {messages.map((message, index) => (

              <div
                key={index}
                className={`chat-message ${message.sender}`}
              >
                {message.text}
              </div>

            ))}

          </div>

          <div className="chat-input">

            <input
              value={question}
              onChange={e => setQuestion(e.target.value)}
              onKeyDown={e => {
                if (e.key === "Enter") sendMessage();
              }}
              placeholder="Ask something..."
            />

            <button onClick={sendMessage}>
              ➤
            </button>

          </div>

        </div>

      )}

    </div>

  );

}

export default PortfolioAddons;
{/* 10TH MARKSHEET */}

<div className="document-card">
  <div className="document-icon">📘</div>
  <h3>Class 10th Marksheet</h3>

  <iframe
    src="/Class-10-Marksheet.jpeg"
    title="10th Marksheet"
    width="100%"
    height="350px"
    style={{ border: "none" }}
  />

  <a href="/Class-10-Marksheet.jpeg" download>
    Download 10th Marksheet ↓
  </a>
</div>

{/* 12TH MARKSHEET */}

<div className="document-card">
  <div className="document-icon">🎓</div>
  <h3>Class 12th Marksheet</h3>

  <iframe
    src="/Class-12-Marksheet.jpeg"
    title="12th Marksheet"
    width="100%"
    height="350px"
    style={{ border: "none" }}
  />

  <a href="/Class-12-Marksheet.jpeg" download>
    Download 12th Marksheet ↓
  </a>
</div>
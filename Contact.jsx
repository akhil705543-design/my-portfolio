function Contact() {
  const contactDetails = [
    {
      name: "Instagram",
      value: "Visit My Instagram",
      url: "https://www.instagram.com/akhil__7055/",
      icon: "📸"
    },
    {
      name: "LinkedIn",
      value: "Connect With Me",
      url: "https://www.linkedin.com/in/akhil-akhil-2962133a5/",
      icon: "💼"
    },
    {
      name: "GitHub",
      value: "View My Projects",
      url: "https://github.com/akhil705543-design",
      icon: "💻"
    },
    {
      name: "Gmail",
      value: "Send Me an Email",
      url: "https://mail.google.com/mail/u/0/#inbox",
      icon: "📧"
    },
    {
      name: "Contact Number",
      value: "Call Me",
      url: "tel:+917055434152",
      icon: "📞"
    }
  ];

  return (
    <section id="contact" className="section">
      <h2>Get In Touch</h2>

      <p className="contact-intro">
        Feel free to connect with me for opportunities,
        collaborations and discussions.
      </p>

      <div className="contact-container">
        {contactDetails.map((item, index) => (
          <a
            href={item.url}
            key={index}
            className="contact-card"
            target={item.name === "Gmail" || item.name === "Contact Number" ? undefined : "_blank"}
            rel="noopener noreferrer"
          >
            <span className="contact-icon">{item.icon}</span>
            <h3>{item.name}</h3>
            <p>{item.value}</p>
          </a>
        ))}
      </div>
    </section>
  );
}

export default Contact;
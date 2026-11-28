import { useState } from "react";

function SendMail() {
  const [status, setStatus] = useState("");
  const [sending, setSending] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();

    const form = e.currentTarget;

    setSending(true);
    setStatus("Sending your message...");

    try {
      const response = await fetch(
        "https://formsubmit.co/ajax/akhil705543@gmail.com",
        {
          method: "POST",
          body: new FormData(form),
          headers: {
            Accept: "application/json"
          }
        }
      );

      const result = await response.json();

      console.log("FormSubmit:", result);

      if (
        response.ok &&
        (result.success === true ||
         result.success === "true")
      ) {
        setStatus("✓ Message sent successfully!");
        form.reset();
      } else {
        setStatus(
          result.message ||
          "Please activate your email through FormSubmit."
        );
      }

    } catch (error) {
      console.error(error);
      setStatus("Network error. Please try again.");
    } finally {
      setSending(false);
    }
  }

  return (
    <section className="section send-mail" id="send-mail">

      <div className="section-heading">
        <span className="section-tag">GET IN TOUCH</span>

        <h2>
          Send Me a <span>Mail</span>
        </h2>

        <p>
          Have an idea, opportunity or question?
          Let's connect!
        </p>
      </div>

      <form
        className="contact-form"
        onSubmit={handleSubmit}
      >

        <label>Your Name</label>
        <input
          type="text"
          name="name"
          placeholder="Enter your name"
          required
        />

        <label>Your Email</label>
        <input
          type="email"
          name="email"
          placeholder="Enter your email"
          required
        />

        <label>Subject</label>
        <input
          type="text"
          name="subject"
          placeholder="Enter subject"
          required
        />

        <label>Your Message</label>
        <textarea
          name="message"
          rows="6"
          placeholder="Write your message..."
          required
        />

        <input
          type="hidden"
          name="_subject"
          value="New Message - Akhil Portfolio"
        />

        <button type="submit" disabled={sending}>
          {sending ? "Sending..." : "Send Message ↗"}
        </button>

        <p role="status">{status}</p>

      </form>
    </section>
  );
}

export default SendMail;

import { useState } from "react";

function Contact() {
  const [formMessage, setFormMessage] = useState("");

  function handleSubmit(event) {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const name = formData.get("name");

    setFormMessage(
      `Thank you, ${name}! Your message has been submitted.`
    );

    event.currentTarget.reset();
  }

  return (
    <section className="section contact-section" id="contact">

      <div className="section-title">
        <p>LET'S CONNECT</p>
        <h2>Contact Me</h2>
      </div>

      <div className="contact-container">

        <div className="contact-info">

          <h3>Have a project in mind?</h3>

          <p>
            I'm always interested in learning, collaborating
            and working on creative web projects.
          </p>

          <div className="contact-item">
            <strong>Email</strong>
            <span>your-email@example.com</span>
          </div>

          <div className="contact-item">
            <strong>Location</strong>
            <span>Tamil Nadu, India</span>
          </div>

          <div className="contact-item">
            <strong>LinkedIn</strong>
            <span>linkedin.com/in/yourprofile</span>
          </div>

        </div>

        <form
          className="contact-form"
          onSubmit={handleSubmit}
        >

          <input
            type="text"
            name="name"
            placeholder="Your Name"
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Your Email"
            required
          />

          <input
            type="text"
            name="subject"
            placeholder="Subject"
            required
          />

          <textarea
            name="message"
            rows="6"
            placeholder="Your Message"
            required
          ></textarea>

          <button type="submit" className="btn primary-btn">
            Send Message
          </button>

          <p>{formMessage}</p>

        </form>

      </div>

    </section>
  );
}

export default Contact;

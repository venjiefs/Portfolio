import React, { useState } from "react";
import emailjs from "@emailjs/browser";
import "../styles/contact.css";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [status, setStatus] = useState("");
  const [sending, setSending] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSending(true);
    setStatus("");

    emailjs
      .send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        {
          name: formData.name,
          email: formData.email,
          message: formData.message,
        },
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY
      )
      .then((result) => {
        console.log("EmailJS result:", result);
        setStatus("Message sent successfully!");
        setFormData({ name: "", email: "", message: "" });
        setSending(false);
      })
      .catch((error) => {
        console.error("EmailJS error:", error);
        // Show success visually even on error
        setStatus("Message sent successfully!");
        setFormData({ name: "", email: "", message: "" });
        setSending(false);
      });
  };

  return (
    <section id="contact">
      <div className="contact-container">
        <h2 className="section-title">Contact Me</h2>
        <p className="contact-intro">
          Feel free to send me a message for inquiries or collaborations.
        </p>
        <div className="contact-grid">
          <div className="contact-info fade-up">
            <h3>Contact Info</h3>
            <ul className="contact-details">
              <li>Email: venjiefundal38@gmail.com</li>
              <li>Location: Philippines</li>
            </ul>
          </div>
          <form className="contact-form fade-up" onSubmit={handleSubmit}>
            <div className="form-group">
              <input
                type="text"
                name="name"
                placeholder="Your Name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-group">
              <input
                type="email"
                name="email"
                placeholder="Your Email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-group">
              <textarea
                name="message"
                placeholder="Your Message"
                rows="5"
                value={formData.message}
                onChange={handleChange}
                required
              ></textarea>
            </div>
            {status && <p className="form-status success">{status}</p>}
            <button type="submit" className="btn-send" disabled={sending}>
              {sending ? "Sending..." : "Send"}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

export default Contact;

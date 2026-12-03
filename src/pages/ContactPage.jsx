import { useState } from "react";

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  function handleChange(event) {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
    setSubmitted(false);
  }

  function handleSubmit(event) {
    event.preventDefault();
    setSubmitted(true);
    setForm({ name: "", email: "", message: "" });
  }

  return (
    <div className="page-container contact-page">
      <section className="page-intro">
        <span className="eyebrow">GET IN TOUCH</span>
        <h1>Contact Me</h1>
        <p>Have a question or want to share some feedback? Use the form below.</p>
      </section>

      <section className="contact-card">
        {submitted && (
          <div className="success-message" role="status">
            Thanks for your message! This demo form does not send information to a server.
          </div>
        )}
        <form className="contact-form" onSubmit={handleSubmit}>
          <div className="field">
            <label htmlFor="contact-name">Name</label>
            <input id="contact-name" name="name" value={form.name} onChange={handleChange} placeholder="Your name" autoComplete="name" required />
          </div>
          <div className="field">
            <label htmlFor="contact-email">Email</label>
            <input id="contact-email" type="email" name="email" value={form.email} onChange={handleChange} placeholder="you@example.com" autoComplete="email" required />
          </div>
          <div className="field">
            <label htmlFor="contact-message">Message</label>
            <textarea id="contact-message" name="message" value={form.message} onChange={handleChange} placeholder="Write your message..." rows="6" required />
          </div>
          <button className="button button-primary" type="submit">Send Message</button>
        </form>
      </section>
    </div>
  );
}

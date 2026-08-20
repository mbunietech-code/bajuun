import { useState } from "react";
import "../assets/css/contact.css";
import { useContent } from "../admin/ContentContext.jsx";

function Contact() {
  const { content, addMessage } = useContent();
  const c = content.contact;

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });
  const [sent, setSent] = useState(false);
  const [status, setStatus] = useState("idle");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    setStatus("sending");
    setError("");

    try {
      await addMessage({
        ...form,
        date: new Date().toLocaleDateString("en-GB", {
          day: "2-digit",
          month: "short",
          year: "numeric",
        }),
      });

      setForm({ name: "", email: "", phone: "", subject: "", message: "" });
      setSent(true);
      setStatus("success");
      setTimeout(() => {
        setSent(false);
        setStatus("idle");
      }, 4000);
    } catch (err) {
      setSent(false);
      setStatus("error");
      setError(err.message || "Failed to send message. Please try again.");
    }
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.id]: e.target.value });
  };

  return (
    <section className="contact-section" id="contact">
    {/* Background lines */}
            <div className="hero-lines"></div>

            {/*Background word? */}
                <div className="hero-bg-text">BAJUUN</div> {/*Background word? */}
               
               
      {/* PAGE TITLE */}
      <div className="contact-header">
        <h1>{c.pageTitle}</h1>

        <div className="contact-breadcrumb">
          <a href="/">Home </a>
          <span>•</span>

          <span>{c.pageTitle}</span>
          
        </div>
      </div>


      {/* CONTACT CONTENT */}
      <div className="contact-container">

        {/* LEFT SIDE */}
        <div className="contact-info">

          <span className="contact-small-title">
            {c.smallTitle}
          </span>

          <h2>
            {c.titlePrefix}
            <br />
            <span>{c.titleHighlight}</span>
          </h2>

          <p>
            {c.description}
          </p>


          {/* OFFICE */}
          <div className="contact-block">

            <h3>{c.officeHeading}</h3>

            <div className="contact-detail">
              <span className="contact-icon">⌖</span>

              <p>
                {c.address[0]}
                <br />
                {c.address[1]}
              </p>
            </div>

            <div className="contact-detail">
              <span className="contact-icon">✉</span>

              <a href={`mailto:${c.email}`}>
                {c.email}
              </a>
            </div>

            <div className="contact-detail">
              <span className="contact-icon">☎</span>

              <a href={`tel:${c.phone}`}>
                {c.phone}
              </a>
            </div>

          </div>


          {/* SOCIAL MEDIA */}
          <div className="follow-me">

            <h3>{c.followHeading}</h3>

            <div className="social-icons">

              <a href="#" aria-label="Facebook">
                f
              </a>

              <a href="#" aria-label="Twitter">
                𝕏
              </a>

              <a href="#" aria-label="LinkedIn">
                in
              </a>

              <a href="#" aria-label="Instagram">
                ◎
              </a>

            </div>

          </div>

        </div>


        {/* RIGHT SIDE FORM */}
        <div className="contact-form">

          <form onSubmit={handleSubmit}>

            <div className="form-row">

              <div className="form-group">
                <label htmlFor="name">
                  Full Name
                </label>

                <div className="input-wrapper">

                  <input
                    type="text"
                    id="name"
                    placeholder={c.namePlaceholder}
                    value={form.name}
                    onChange={handleChange}
                    required
                  />

                  <span>♙</span>

                </div>
              </div>


              <div className="form-group">
                <label htmlFor="email">
                  Email Address
                </label>

                <div className="input-wrapper">

                  <input
                    type="email"
                    id="email"
                    placeholder={c.emailPlaceholder}
                    value={form.email}
                    onChange={handleChange}
                    required
                  />

                  <span>✉</span>

                </div>
              </div>

            </div>


            <div className="form-row">

              <div className="form-group">
                <label htmlFor="phone">
                  Phone Number
                </label>

                <div className="input-wrapper">

                  <input
                    type="tel"
                    id="phone"
                    placeholder={c.phonePlaceholder}
                    value={form.phone}
                    onChange={handleChange}
                  />

                  <span>☎</span>

                </div>
              </div>


              <div className="form-group">
                <label htmlFor="subject">
                  Subject
                </label>

                <div className="input-wrapper">

                  <input
                    type="text"
                    id="subject"
                    placeholder={c.subjectPlaceholder}
                    value={form.subject}
                    onChange={handleChange}
                  />

                  <span> T </span>

                </div>
              </div>

            </div>


            {/* MESSAGE */}
            <div className="form-group message-group">

              <label htmlFor="message">
                Message
              </label>

              <textarea
                id="message"
                placeholder={c.messagePlaceholder}
                rows="5"
                value={form.message}
                onChange={handleChange}
                required
              ></textarea>

            </div>


            {/* BUTTON */}
            <button
              type="submit"
              className="contact-submit"
            >
              <span>{status === "sending" ? "Sending..." : sent ? "Sent ✓" : c.formHeading}</span>
              <strong>→</strong>
            </button>

          </form>

          {status === "success" && (
            <div className="contact-notice success">
              ✓ Your message was sent successfully. We will get back to you soon.
            </div>
          )}

          {status === "error" && (
            <div className="contact-notice error">
              ✕ {error}
            </div>
          )}

        </div>

      </div>

    </section>
  );
}

export default Contact;
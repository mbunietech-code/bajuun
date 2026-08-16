import "../assets/css/contact.css";

function contact() {
  return (
    <section className="contact-section" id="contact">
    {/* Background lines */}
            <div className="hero-lines"></div>

            {/*Background word? */}
                <div className="hero-bg-text">BAJUUN</div> {/*Background word? */}
               
               
      {/* PAGE TITLE */}
      <div className="contact-header">
        <h1>Contact Us</h1>

        <div className="contact-breadcrumb">
          <a href="/">Home </a>
          <span>•</span>

          <span>Contact Us</span>
          
        </div>
      </div>


      {/* CONTACT CONTENT */}
      <div className="contact-container">

        {/* LEFT SIDE */}
        <div className="contact-info">

          <span className="contact-small-title">
            Get In Touch
          </span>

          <h2>
            Let’s Talk For your
            <br />
            <span>Next Projects</span>
          </h2>

          <p>
            Let’s work together to build modern, scalable
            and user-friendly digital solutions.
          </p>


          {/* OFFICE */}
          <div className="contact-block">

            <h3>Main Office</h3>

            <div className="contact-detail">
              <span className="contact-icon">⌖</span>

              <p>
                Dar es Salaam,
                <br />
                Tanzania
              </p>
            </div>

            <div className="contact-detail">
              <span className="contact-icon">✉</span>

              <a href="mailto:amiri@example.com">
                amiri@example.com
              </a>
            </div>

            <div className="contact-detail">
              <span className="contact-icon">☎</span>

              <a href="tel:+255700000000">
                +255 700 000 000
              </a>
            </div>

          </div>


          {/* SOCIAL MEDIA */}
          <div className="follow-me">

            <h3>Follow Me</h3>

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

          <form>

            <div className="form-row">

              <div className="form-group">
                <label htmlFor="name">
                  Full Name
                </label>

                <div className="input-wrapper">

                  <input
                    type="text"
                    id="name"
                    placeholder="Your Full Name"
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
                    placeholder="your@email.com"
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
                    placeholder="+255 700 000 000"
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
                    placeholder="Project Subject"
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
                placeholder="Write your message..."
                rows="5"
              ></textarea>

            </div>


            {/* BUTTON */}
            <button
              type="submit"
              className="contact-submit"
            >
              <span>Send Us Message</span>
              <strong>→</strong>
            </button>

          </form>

        </div>

      </div>

    </section>
  );
}

export default contact;
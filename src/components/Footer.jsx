
import { useState } from "react";
import "../styles/components/Footer.css";

function Footer() {
  const [showForm, setShowForm] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <>
      <section className="final-cta" id="join">
        <div className="final-cta-container">
          <span className="section-eyebrow">
            START YOUR LEARNING JOURNEY
          </span>

          <h2>
            Your next skill starts<br />
            <span>with a connection.</span>
          </h2>

          <p>
            Share what you know. Discover what you don't.
            Grow together with your fellow students.
          </p>

          {!showForm && (
            <button
              className="final-cta-button"
              onClick={() => setShowForm(true)}
            >
              Join the Exchange <span>↗</span>
            </button>
          )}

          {showForm && (
            <div className="registration-box">
              <div className="registration-heading">
                <div>
                  <span className="section-eyebrow">
                    STUDENT REGISTRATION
                  </span>
                  <h3>Join the SkillBridge community.</h3>
                  <p>
                    Tell us a little about yourself and the skills
                    you want to exchange.
                  </p>
                </div>

                <button
                  type="button"
                  className="form-close"
                  onClick={() => {
                    setShowForm(false);
                    setSubmitted(false);
                  }}
                  aria-label="Close registration form"
                >
                  ×
                </button>
              </div>

              {submitted ? (
                <div className="registration-success">
                  <span>✓</span>
                  <h3>Registration details received!</h3>
                  <p>
                    This is a frontend demo. Your details have not
                    been saved to a database yet.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setShowForm(false);
                    }}
                  >
                    Close
                  </button>
                </div>
              ) : (
                <form
                  className="registration-form"
                  onSubmit={handleSubmit}
                >
                  <div className="form-grid">
                    <div className="form-field">
                      <label htmlFor="student-name">Full Name *</label>
                      <input
                        id="student-name"
                        name="name"
                        type="text"
                        placeholder="Enter your full name"
                        required
                      />
                    </div>

                    <div className="form-field">
                      <label htmlFor="student-email">College Email *</label>
                      <input
                        id="student-email"
                        name="email"
                        type="email"
                        placeholder="you@example.com"
                        required
                      />
                    </div>

                    <div className="form-field">
                      <label htmlFor="student-department">Department *</label>
                      <select
                        id="student-department"
                        name="department"
                        defaultValue=""
                        required
                      >
                        <option value="" disabled>Select department</option>
                        <option>Computer Engineering</option>
                        <option>Information Technology</option>
                        <option>Electronics Engineering</option>
                        <option>Mechanical Engineering</option>
                        <option>Civil Engineering</option>
                        <option>Other</option>
                      </select>
                    </div>

                    <div className="form-field">
                      <label htmlFor="student-year">Year of Study *</label>
                      <select
                        id="student-year"
                        name="year"
                        defaultValue=""
                        required
                      >
                        <option value="" disabled>Select year</option>
                        <option>First Year</option>
                        <option>Second Year</option>
                        <option>Third Year</option>
                        <option>Final Year</option>
                      </select>
                    </div>

                    <div className="form-field">
                      <label htmlFor="teach-skill">Skills I Can Teach *</label>
                      <input
                        id="teach-skill"
                        name="teach"
                        type="text"
                        placeholder="e.g. Python, Graphic Design"
                        required
                      />
                    </div>

                    <div className="form-field">
                      <label htmlFor="learn-skill">Skills I Want to Learn *</label>
                      <input
                        id="learn-skill"
                        name="learn"
                        type="text"
                        placeholder="e.g. Web Development"
                        required
                      />
                    </div>

                    <div className="form-field form-field-full">
                      <label htmlFor="availability">Availability *</label>
                      <select
                        id="availability"
                        name="availability"
                        defaultValue=""
                        required
                      >
                        <option value="" disabled>Select availability</option>
                        <option>Weekdays</option>
                        <option>Weekends</option>
                        <option>Evenings</option>
                        <option>Flexible</option>
                      </select>
                    </div>
                  </div>

                  <div className="form-actions">
                    <button type="submit" className="registration-submit">
                      Submit Registration <span>↗</span>
                    </button>

                    <span>Fields marked * are required.</span>
                  </div>
                </form>
              )}
            </div>
          )}
        </div>
      </section>

      <footer className="site-footer">
        <div className="footer-main">
          <a href="#home" className="footer-logo">
            <span>S</span>
            SkillBridge<span className="logo-dot">.</span>
          </a>

          <p>
            A student-powered community where knowledge
            is shared and skills grow together.
          </p>

          <nav className="footer-links">
            <a href="#home">Home</a>
            <a href="#skills">Explore Skills</a>
            <a href="#how-it-works">How It Works</a>
            <a href="#community">Community</a>
          </nav>
        </div>

        <div className="footer-bottom">
          <span>© 2026 SkillBridge. All rights reserved.</span>
          <span>BUILT FOR STUDENTS, BY STUDENTS </span>
        </div>
      </footer>
    </>
  );
}

export default Footer;

import "../styles/components/Hero.css";

function Hero() {
  return (
    <section className="hero-section" id="home">
      <div className="hero-container">
        <div className="hero-copy">
          <div className="eyebrow">
            <span className="eyebrow-line" />
            BUILT BY STUDENTS, FOR STUDENTS
          </div>

          <h1>
            You have a skill.
            <br />
            <span>Someone needs it.</span>
          </h1>

          <p className="hero-description">
            Exchange knowledge with fellow students. Teach what you know,
            learn what you don&apos;t, and turn everyday connections into new
            opportunities.
          </p>

          <div className="hero-actions">
            <a href="#skills" className="primary-action">
              Find your skill partner <span>↗</span>
            </a>
            <a href="#how-it-works" className="secondary-action">
              See how it works <span>↓</span>
            </a>
          </div>

          <div className="hero-note">
            <span className="note-icon">✳</span>
            <p>
              <strong>No course fees. No complicated barriers.</strong>
              <br />
              Just students sharing what they know.
            </p>
          </div>
        </div>

        <div className="hero-art">
          <div className="art-heading">
            <span>KNOWLEDGE GOES BOTH WAYS</span>
            <span>01 — 02</span>
          </div>

          <div className="exchange-visual">
            <div className="student-panel student-one">
              <div className="student-avatar avatar-one">A</div>
              <span className="student-label">STUDENT A</span>
              <h3>Can teach</h3>
              <strong>Python</strong>
              <div className="student-divider" />
              <h3>Wants to learn</h3>
              <strong>Graphic Design</strong>
            </div>

            <div className="exchange-center">
              <div className="exchange-symbol">⇄</div>
              <span>SKILL EXCHANGE</span>
            </div>

            <div className="student-panel student-two">
              <div className="student-avatar avatar-two">B</div>
              <span className="student-label">STUDENT B</span>
              <h3>Can teach</h3>
              <strong>Graphic Design</strong>
              <div className="student-divider" />
              <h3>Wants to learn</h3>
              <strong>Python</strong>
            </div>
          </div>

          <div className="art-footer">
            <span>SHARE YOUR KNOWLEDGE</span>
            <span>GROW TOGETHER ↗</span>
          </div>

          <div className="floating-skill-tag tag-python">
            <span>⌘</span> Python
          </div>
          <div className="floating-skill-tag tag-design">
            <span>✳</span> UI/UX Design
          </div>
          <div className="floating-skill-tag tag-creative">
            <span>◈</span> Creative Skills
          </div>

          <div className="match-toast">
            <span className="match-indicator" />
            <div>
              <strong>Skill exchange possible!</strong>
              <small>Two skills. One connection.</small>
            </div>
            <span className="toast-icon">↗</span>
          </div>

          <div className="hero-sticker">
            GOOD
            <br />
            THINGS
            <br />
            ARE SHARED.
          </div>
        </div>
      </div>

      <div className="hero-bottom">
        <span>ONE CAMPUS. MANY SKILLS. ENDLESS POSSIBILITIES.</span>
        <a href="#skills">DISCOVER WHAT&apos;S POSSIBLE</a>
      </div>
    </section>
  );
}

export default Hero;

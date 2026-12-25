
import "../styles/components/HowItWorks.css";

const steps = [
  {
    number: "01",
    title: "Discover a skill",
    description:
      "Find students who can teach something you want to learn.",
    detail: "EXPLORE SKILLS",
    color: "step-green",
  },
  {
    number: "02",
    title: "Connect and exchange",
    description:
      "Match your skills and agree on a learning exchange.",
    detail: "FIND YOUR MATCH",
    color: "step-orange",
  },
  {
    number: "03",
    title: "Learn and grow",
    description:
      "Share your knowledge, practise together and build new skills.",
    detail: "GROW TOGETHER",
    color: "step-yellow",
  },
];

function HowItWorks() {
  return (
    <section className="how-section" id="how-it-works">
      <div className="how-container">

        <div className="how-heading">
          <div>
            <span className="section-eyebrow">
              SIMPLE BY DESIGN
            </span>
            <h2>
              Three steps.<br />
              <span>Countless possibilities.</span>
            </h2>
          </div>

          <p>
            Learning something new doesn't have to be complicated.
            With SkillBridge, sharing knowledge starts with a simple connection.
          </p>
        </div>

        <div className="steps-grid">
          {steps.map((step) => (
            <article
              className={`step-card ${step.color}`}
              key={step.number}
            >
              <div className="step-top">
                <span>{step.number}</span>
                <span>✳</span>
              </div>

              <div className="step-content">
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </div>

              <div className="step-footer">
                {step.detail}
                <span>↗</span>
              </div>
            </article>
          ))}
        </div>

        <div className="how-bottom">
          <p>YOUR KNOWLEDGE HAS VALUE. SO DOES EVERYONE ELSE'S.</p>
          <a href="#skills">Explore skills ↗</a>
        </div>

      </div>
    </section>
  );
}

export default HowItWorks;

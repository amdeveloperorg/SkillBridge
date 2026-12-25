
import "../styles/components/Community.css";

const members = [
  {
    initials: "SA",
    name: "Student A",
    department: "Computer Engineering",
    teaches: "Python",
    learning: "UI/UX Design",
    color: "member-green",
  },
  {
    initials: "SB",
    name: "Student B",
    department: "Information Technology",
    teaches: "Graphic Design",
    learning: "Web Development",
    color: "member-orange",
  },
  {
    initials: "SC",
    name: "Student C",
    department: "Electronics Engineering",
    teaches: "Video Editing",
    learning: "Public Speaking",
    color: "member-yellow",
  },
];

function Community() {
  return (
    <section className="community-section" id="community">
      <div className="community-container">

        <div className="community-heading">
          <div>
            <span className="section-eyebrow">
              THE PEOPLE BEHIND THE SKILLS
            </span>
            <h2>
              Better together.<br />
              <span>Stronger together.</span>
            </h2>
          </div>

          <p>
            Every student has something valuable to share.
            Meet fellow learners, exchange knowledge and
            grow through meaningful connections.
          </p>
        </div>

        <div className="community-grid">
          {members.map((member) => (
            <article className="member-card" key={member.initials}>

              <div className={`member-avatar ${member.color}`}>
                {member.initials}
              </div>

              <div className="member-info">
                <h3>{member.name}</h3>
                <p>{member.department}</p>
              </div>

              <div className="member-skills">
                <div>
                  <span>CAN TEACH</span>
                  <strong>{member.teaches}</strong>
                </div>

                <div>
                  <span>WANTS TO LEARN</span>
                  <strong>{member.learning}</strong>
                </div>
              </div>

              <div className="member-footer">
                <span>STUDENT COMMUNITY</span>
                <span>✳</span>
              </div>

            </article>
          ))}
        </div>

        <div className="community-cta">
          <div>
            <span className="section-eyebrow">
              YOUR SKILLS MATTER
            </span>
            <h3>What can you teach someone today?</h3>
            <p>
              Join the community, share what you know
              and discover what others can teach you.
            </p>
          </div>

          <a href="#join">
            Become a part of it <span>↗</span>
          </a>
        </div>

      </div>
    </section>
  );
}

export default Community;

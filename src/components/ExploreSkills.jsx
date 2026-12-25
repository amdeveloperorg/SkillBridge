
import { useState } from "react";
import "../styles/components/ExploreSkills.css";


const skills = [
  {
    title: "Python Programming",
    category: "Technology",
    level: "Beginner friendly",
    student: "Student A",
    teach: "Python",
    learn: "Graphic Design",
    availability: "Weekends",
    color: "skill-green",
  },
  {
    title: "Graphic Design",
    category: "Design",
    level: "Beginner friendly",
    student: "Student B",
    teach: "Graphic Design",
    learn: "Python",
    availability: "Evenings",
    color: "skill-orange",
  },
  {
    title: "Public Speaking",
    category: "Communication",
    level: "All levels",
    student: "Student C",
    teach: "Public Speaking",
    learn: "Video Editing",
    availability: "Weekends",
    color: "skill-yellow",
  },
  {
    title: "Video Editing",
    category: "Creative",
    level: "Intermediate",
    student: "Student D",
    teach: "Video Editing",
    learn: "Public Speaking",
    availability: "Flexible",
    color: "skill-sage",
  },
];

const categories = [
  "All Skills",
  "Technology",
  "Design",
  "Communication",
  "Creative",
];

function ExploreSkills() {
  const [activeCategory, setActiveCategory] = useState("All Skills");
  const [search, setSearch] = useState("");


const filteredSkills = skills.filter((skill) => {
  const matchesCategory =
    activeCategory === "All Skills" ||
    skill.category === activeCategory;

  const searchTerm = search.trim().toLowerCase();

  const searchableText = [
    skill.title,
    skill.category,
    skill.level,
    skill.student,
    skill.teach,
    skill.learn,
  ].join(" ").toLowerCase();

  const matchesSearch = searchableText.includes(searchTerm);

  return matchesCategory && matchesSearch;
});


  return (
    <section className="explore-section" id="skills">
      <div className="explore-container">
        <div className="explore-heading">
          <div>
            <span className="section-eyebrow">DISCOVER & EXCHANGE</span>
            <h2>Find a skill.<br /><span>Share a skill.</span></h2>
          </div>

          <p>
            Everyone knows something worth sharing.
            Explore skills, connect with fellow students,
            and learn something new together.
          </p>
        </div>

        <div className="explore-tools">
          
<div className="skill-search">
  <span>⌕</span>

  <input
    type="text"
    placeholder="Search skills, categories or topics..."
    value={search}
    onChange={(e) => setSearch(e.target.value)}
    aria-label="Search skills"
  />

  {search && (
    <button
      type="button"
      className="clear-search"
      onClick={() => setSearch("")}
      aria-label="Clear search"
    >
      ×
    </button>
  )}
</div>

          <div className="skill-categories">
            {categories.map((category) => (
              <button
                key={category}
                className={
                  activeCategory === category ? "category-active" : ""
                }
                onClick={() => setActiveCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>

<div className="search-results-info">
  <span>
    {filteredSkills.length}{" "}
    {filteredSkills.length === 1 ? "skill" : "skills"} found
  </span>

  {(search || activeCategory !== "All Skills") && (
    <button
      type="button"
      onClick={() => {
        setSearch("");
        setActiveCategory("All Skills");
      }}
    >
      Clear filters ×
    </button>
  )}
</div>

        </div>

        <div className="skills-grid">
          {filteredSkills.length > 0 ? (
            filteredSkills.map((skill, index) => (
              <article className={`skill-card ${skill.color}`} key={index}>
                <div className="skill-card-top">
                  <span>{skill.category}</span>
                  <span>↗</span>
                </div>

                
<div className="skill-card-content">
  <h3>{skill.title}</h3>
  <p>{skill.level}</p>

  <div className="skill-details">
    <div>
      <span>CAN TEACH</span>
      <strong>{skill.teach}</strong>
    </div>

    <div>
      <span>WANTS TO LEARN</span>
      <strong>{skill.learn}</strong>
    </div>
  </div>
</div>

<div className="skill-student">
  <span>{skill.student}</span>
  <span>Available: {skill.availability}</span>
</div>


                <div className="skill-card-footer">
                  <span>Explore skill</span>
                  <span>↗</span>
                </div>
              </article>
            ))
          ) : (
            <p className="no-skills">No matching skills found.</p>
          )}
        </div>

        <div className="explore-bottom">
          <p>KNOW SOMETHING THAT OTHERS WANT TO LEARN?</p>
          <a href="#join">Share your skill ↗</a>
        </div>
      </div>
    </section>
  );
}

export default ExploreSkills;

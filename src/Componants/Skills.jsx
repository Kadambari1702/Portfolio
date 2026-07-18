import { useState } from "react";
import "./Skills.css";

function Skills() {
  const skillCategories = [
    {
      category: "Frontend",
      skills: ["HTML", "CSS", "JavaScript", "jQuery", "Bootstrap", "React"],
    },
    {
      category: "Backend",
      skills: ["Java", "Python", "Spring", "Spring Boot", "Hibernate", "JDBC"],
    },
    {
      category: "Database",
      skills: ["MySQL", "DBMS"],
    },
    {
      category: "Cloud & DevOps",
      skills: ["AWS", "Docker"],
    },
    {
      category: "Core Concepts",
      skills: ["DSA", "OOP"],
    },
    {
      category: "Tools",
      skills: ["Git", "GitHub", "VS Code", "Eclipse"],
    },
  ];

  const [activeCategory, setActiveCategory] = useState(0);

  return (
    <section id="skills" className="skills">

      <h2>Skills</h2>

      <div className="skills-tabs">
        {skillCategories.map((group, index) => (
          <button
            key={group.category}
            className={`skill-tab ${activeCategory === index ? "active" : ""}`}
            onClick={() => setActiveCategory(index)}
          >
            {group.category}
          </button>
        ))}
      </div>

      <div className="skills-grid">
        {skillCategories[activeCategory].skills.map((skill) => (
          <div className="skill-card" key={skill}>
            {skill}
          </div>
        ))}
      </div>

    </section>
  );
}

export default Skills;
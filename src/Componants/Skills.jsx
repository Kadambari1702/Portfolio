import "./Skills.css";

function Skills() {
  const skills = [
    "HTML",
    "CSS",
    "JavaScript",
    "Bootstrap",
    "React",
    "Java",
    "Spring",
    "Spring Boot",
    "MySQL",
    "Git",
    "GitHub",
    "VS Code",
    "Eclipse"
  ];

  return (
    <section id="skills" className="skills">

      <h2>Skills</h2>

      <div className="skills-grid">
        {skills.map((skill) => (
          <div className="skill-card" key={skill}>
            {skill}
          </div>
        ))}
      </div>

    </section>
  );
}

export default Skills;
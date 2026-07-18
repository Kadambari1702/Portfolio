import "./Skills.css";

function Skills() {
  const skills = [
    "HTML",
    "CSS",
    "JavaScript",
    "jQuery",
    "Bootstrap",
    "React",
    "Java",
    "Python",
    "Spring",
    "Spring Boot",
    "Hibernate",
    "JDBC",
    "MySQL",
    "DBMS",
    "DSA",
    "OOP",
    "AWS",
    "Docker",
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
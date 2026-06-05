import "./About.css";

function About() {
  return (
    <section id="about" className="about">

      <h2>About Me</h2>
<p>
        Hello! I'm <strong>Kadambari Kale</strong>, a Computer Engineering
        student and aspiring Full Stack Developer passionate about building
        modern, scalable, and user-friendly web applications. I enjoy
        transforming ideas into functional digital solutions and continuously
        learning new technologies.
      </p>

      <p>
        My technical expertise includes frontend technologies such as
        React.js, JavaScript, HTML, CSS, and Bootstrap, along with backend
        technologies including Core Java, Advanced Java, Spring Framework,
        Spring Boot, MySQL, and PostgreSQL. I have experience developing
        responsive user interfaces, RESTful APIs, and database-driven
        applications while following clean coding practices.
      </p>

      <p>
        I am passionate about problem-solving, software development, and
        creating efficient applications that deliver excellent user
        experiences. I am currently seeking opportunities to apply and
        enhance my skills as a Full Stack Developer.
      </p>

      {/* Internship Section (UPDATED) */}
      <div className="experience-section">

        <h3>Internship & Certification</h3>

        <div className="internship-card">

          <div className="internship-header">
            <h4>Edunet Foundation (Code Unnati Program)</h4>
            <span>Supported by SAP</span>
          </div>

          <div className="project-item">
            <h5>🎓 Certificate of Completion</h5>

            <p>
              This certificate is proudly presented to{" "}
              <strong>Kadambari Kale Kailas</strong> from
              KJ's Educational Institution K.J.College Of Engineering and Management Research for successfully
              completing training on Emerging Technologies including
              Machine Learning, Internet of Things, Deep Learning,
              Computer Vision, and SAP ABAP on Business Technology Platform (BTP)
              during 2024–2025 under the Code Unnati CSR initiative by SAP
              and Edunet Foundation.
            </p>
          </div>

          <div className="project-item">
            <h5>💼 Training Highlights</h5>

            <p>
              Gained hands-on exposure to modern technologies such as
              Machine Learning, IoT, Deep Learning, and SAP ABAP.
              Worked on understanding real-world applications of
              Business Technology Platforms and enterprise solutions.
            </p>
          </div>

        </div>
      </div>

    </section>
  );
}

export default About;
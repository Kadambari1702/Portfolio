import "./About.css";

import EdunetCertificate from "../assets/certificate.jpg";
import EnvisionCertificate from "../assets/certificates/envision-java-fullstack-ai.jpg";
import EduSkillsJavaCertificate from "../assets/certificates/eduskills-java-fullstack.jpg";
import AicteAimlCertificate from "../assets/certificates/aicte-aiml-internship.jpg";
import AwsCertificate from "../assets/certificates/aws-cloud-foundations.jpg";
import GeeksforgeeksCertificate from "../assets/certificates/geeksforgeeks-fullstack.jpg";

function About() {
  const certifications = [
    {
      title: "Java Full Stack Development with AI",
      issuer: "Envision Computer Training Institute Pvt. Ltd.",
      date: "May 31, 2026",
      description:
        "Completed a course covering Java Full Stack Development enhanced with AI-assisted tools and workflows.",
      image: EnvisionCertificate,
      pdf: "/certificates/Envision-Java-FullStack-AI.pdf",
    },
    {
      title: "Java Full Stack With Project — Internship",
      issuer: "EduSkills Academy",
      date: "Issued Mar 09, 2026",
      description:
        "10-week internship covering HTML, CSS & Bootstrap, JavaScript & jQuery, Core/Advanced Java, Spring, Spring Boot, Hibernate, MySQL, and Git, culminating in the 'Log Statistics Mini Analyzer' project.",
      image: EduSkillsJavaCertificate,
      pdf: "/certificates/EduSkills-Java-FullStack-Internship.pdf",
    },
    {
      title: "AI-ML Virtual Internship",
      issuer: "AICTE EduSkills (Google for Developers)",
      date: "Oct – Dec 2025 · Grade: O (Outstanding)",
      description:
        "Completed a 10-week AI & Machine Learning virtual internship under the National Internship Portal in partnership with Google for Developers.",
      image: AicteAimlCertificate,
      pdf: "/certificates/AICTE-EduSkills-AIML-Internship.pdf",
    },
    {
      title: "AWS Academy Graduate — Cloud Foundations",
      issuer: "AWS Academy",
      date: "Issued Apr 19, 2025 · 20 Hours",
      description:
        "Completed AWS Academy Cloud Foundations training covering cloud concepts, AWS services, architecture, security, and pricing.",
      image: AwsCertificate,
      pdf: "/certificates/AWS-Academy-Cloud-Foundations.pdf",
    },
    {
      title: "Full Stack Developer Bootcamp",
      issuer: "GeeksforGeeks",
      date: "6-Week Course",
      description:
        "Completed a Full Stack Development Bootcamp covering frontend and backend development fundamentals.",
      image: GeeksforgeeksCertificate,
      pdf: "/certificates/GeeksforGeeks-FullStack-Bootcamp.pdf",
    },
    {
      title: "Edunet Foundation - Code Unnati",
      issuer: "Edunet Foundation (Supported by SAP)",
      date: "2024 – 2025",
      description:
        "Completed advanced training in Machine Learning, IoT, Deep Learning, Computer Vision, and SAP ABAP under SAP's Code Unnati Program.",
      image: EdunetCertificate,
      pdf: "/Certificate.pdf",
    },
  ];

  return (
    <section id="about" className="about">
      <h2>About Me</h2>

      <p>
        Hello! I'm <strong>Kadambari Kale</strong>, a B.E. Computer Science
        graduate and an aspiring Full Stack Developer passionate about building
        modern, responsive, and user-friendly web applications.
      </p>

      <p>
        I have hands-on experience with React.js, JavaScript, HTML, CSS, Java,
        Spring Boot, Node.js, PostgreSQL, and MySQL. I enjoy creating intuitive
        user interfaces and developing scalable backend applications while
        continuously learning new technologies.
      </p>

      <div className="experience-section">
        <h3>Internships & Certifications</h3>

        <div className="certifications-grid">
          {certifications.map((cert, index) => (
            <div className="certification-card" key={index}>
              <img
                src={cert.image}
                alt={cert.title}
                className="certificate-image"
              />

              <div className="certification-body">
                <h4>{cert.title}</h4>

                <span className="certification-issuer">
                  {cert.issuer}
                </span>

                <span className="certification-date">
                  {cert.date}
                </span>

                <p>{cert.description}</p>

                <a
                  href={cert.pdf}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="certificate-link"
                >
                  📄 View / Download Certificate
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default About;
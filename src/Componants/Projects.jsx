import "./Projects.css";

function Projects() {
const projects = [
{
  title: "Construction Template",
  description:
    "A modern responsive construction website template showcasing services, projects, and company information for construction businesses.",
  tech: "HTML • CSS • JavaScript",
  github: "https://github.com/kadambari1702/Construction-Template",
  live: "https://kadambari1702.github.io/Construction-Template/",
},
{
  title: "Landing Page / Web Template",
  description:
    "A professionally designed responsive landing page template built for startups and service-based businesses with smooth UI and modern layout.",
  tech: "HTML • CSS • JavaScript",
  github: "https://github.com/Kadambari1702/Restaurant-Template",
  live: "https://darling-genie-ae6b04.netlify.app/",
},
]

  return (
    <section id="projects" className="projects">
      <h2>My Projects</h2>

      <div className="project-grid">
        {projects.map((project, index) => (
          <div className="project-card" key={index}>
            <h3>{project.title}</h3>

            <p>{project.description}</p>

            <span>{project.tech}</span>

            <div className="project-buttons">
              <a
                href={project.github}
                target="_blank"
                rel="noreferrer"
              >
                GitHub
              </a>

              <a
                href={project.live}
                target="_blank"
                rel="noreferrer"
              >
                Live Demo
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;
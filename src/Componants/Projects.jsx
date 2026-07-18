import "./Projects.css";

function Projects() {
const projects = [
{
  title: "Charifit — Donation & Volunteer Platform",
  description:
    "A full-stack donation and volunteer management platform connecting donors with causes, featuring secure authentication, donation tracking, volunteer sign-ups, an admin dashboard, and auto-generated PDF donation certificates.",
  tech: "Java • Servlets • MySQL • iText • Docker",
  github: "https://github.com/Kadambari1702/Charifit-Project",
  live: "https://charifit-project.onrender.com/",
},
{
  title: "Medical Template",
  description:
    "A responsive medical clinic website template featuring appointment booking, doctor profiles, department listings, and a patient testimonials section, built for healthcare businesses.",
  tech: "HTML • CSS • JavaScript",
  github: "https://github.com/Kadambari1702/Medical-Template",
  live: "https://kadambari1702.github.io/Medical-Template/",
},
{
  title: "Construction Template",
  description:
    "A modern responsive construction website template showcasing services, projects, and company information for construction businesses.",
  tech: "HTML • CSS • JavaScript • Bootstrap",
  github: "https://github.com/Kadambari1702/Construction-Template",
  live: "https://kadambari1702.github.io/Construction-Template/",
},
{
  title: "Restaurant Template",
  description:
    "A clean, responsive restaurant website featuring a menu showcase, about section, and contact details, designed for a smooth dining-focused browsing experience.",
  tech: "HTML • CSS • JavaScript",
  github: "https://github.com/Kadambari1702/Restaurant-Template",
  live: "https://darling-genie-ae6b04.netlify.app/",
},
{
  title: "Gym Template",
  description:
    "A responsive fitness and gym website template with membership plans, class schedules, trainer profiles, and testimonials to promote a gym's services.",
  tech: "HTML • CSS • JavaScript • Bootstrap",
  github: "https://github.com/Kadambari1702/Gym-Template",
  live: "https://kadambari1702.github.io/Gym-Template/",
},
{
  title: "Travel Template",
  description:
    "A multi-page travel and tourism website featuring destination listings, a booking search with date and price filters, hotel & restaurant showcases, and a travel blog.",
  tech: "HTML • CSS • JavaScript • Bootstrap",
  github: "https://github.com/Kadambari1702/Travel-Template",
  live: "https://kadambari1702.github.io/Travel-Template/",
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
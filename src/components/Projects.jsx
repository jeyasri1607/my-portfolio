
function Projects() {
  const projects = [
    {
      number: "01",
      type: "WEB DEVELOPMENT",
      title: "Weather Dashboard",
      description:
        "A responsive weather application that allows users to search for a city and view current weather information using a public weather API.",
      tags: ["HTML", "CSS", "JavaScript", "API"],
    },
    {
      number: "02",
      type: "WEB APPLICATION",
      title: "Personal Expense Calculator",
      description:
        "A simple expense management application that helps users add, track and calculate their daily expenses through an easy-to-use interface.",
      tags: ["HTML", "CSS", "JavaScript"],
    },
    {
      number: "03",
      type: "IOT PROJECT",
      title: "Smart Plant Health Monitoring",
      description:
        "An IoT-based system that monitors plant conditions using sensors and automatically controls watering based on soil moisture.",
      tags: ["ESP32", "IoT", "Sensors"],
    },
    {
      number: "04",
      type: "UI DESIGN",
      title: "Farmer Marketplace",
      description:
        "A responsive marketplace interface designed to connect farmers and buyers through product search, filtering and ordering features.",
      tags: ["HTML", "CSS", "JavaScript", "Supabase"],
    },
  ];

  return (
    <section className="section" id="projects">

      <div className="section-title">
        <p>MY RECENT WORK</p>
        <h2>Projects</h2>
      </div>

      <div className="projects-container">

        {projects.map((project) => (
          <article className="project-card" key={project.number}>

            <div className="project-number">
              {project.number}
            </div>

            <div className="project-content">

              <p className="project-type">
                {project.type}
              </p>

              <h3>{project.title}</h3>

              <p>{project.description}</p>

              <div className="project-tags">
                {project.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>

              <a href="#" className="project-link">
                View Project →
              </a>

            </div>
          </article>
        ))}

      </div>
    </section>
  );
}

export default Projects;


function Skills() {
  const skills = [
    { name: "HTML", percentage: 90, className: "html" },
    { name: "CSS", percentage: 85, className: "css" },
    { name: "JavaScript", percentage: 75, className: "javascript" },
    { name: "Java", percentage: 70, className: "java" },
    { name: "MySQL", percentage: 70, className: "mysql" },
    { name: "UI/UX Design", percentage: 75, className: "uiux" },
  ];

  return (
    <section className="section skills-section" id="skills">

      <div className="section-title">
        <p>WHAT I WORK WITH</p>
        <h2>My Skills</h2>
      </div>

      <div className="skills-container">

        {skills.map((skill) => (
          <div className="skill" key={skill.name}>

            <div className="skill-info">
              <span>{skill.name}</span>
              <span>{skill.percentage}%</span>
            </div>

            <div className="progress">
              <div
                className={`progress-bar ${skill.className}`}
                style={{ width: `${skill.percentage}%` }}
              ></div>
            </div>

          </div>
        ))}

      </div>

      <div className="tools">
        <span>Figma</span>
        <span>Canva</span>
        <span>GitHub</span>
        <span>VS Code</span>
      </div>

    </section>
  );
}

export default Skills;

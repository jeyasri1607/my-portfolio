
function About() {
  return (
    <section className="section" id="about">

      <div className="section-title">
        <p>GET TO KNOW ME</p>
        <h2>About Me</h2>
      </div>

      <div className="about-container">

        <div className="about-card">
          <div className="about-icon">01</div>
          <h3>Who I Am</h3>
          <p>
            I am a Computer Science and Engineering student who
            enjoys creating websites and exploring UI/UX design.
            I am interested in developing simple and meaningful
            digital experiences.
          </p>
        </div>

        <div className="about-card">
          <div className="about-icon">02</div>
          <h3>My Goal</h3>
          <p>
            My goal is to become a skilled frontend developer
            and build responsive websites that are attractive,
            easy to use and accessible on different devices.
          </p>
        </div>

        <div className="about-card">
          <div className="about-icon">03</div>
          <h3>What I Enjoy</h3>
          <p>
            I enjoy learning frontend technologies, designing
            interfaces and turning creative ideas into
            functional web pages.
          </p>
        </div>

      </div>
    </section>
  );
}

export default About;

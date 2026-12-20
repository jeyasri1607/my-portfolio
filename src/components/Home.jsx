
function Home() {
  return (
    <section className="hero" id="home">

      {/* LEFT SIDE */}
      <div className="hero-content">

        <p className="small-title">
          HELLO, I'M
        </p>

        <h1>Jeya Sri S</h1>

        <h2>
          Frontend Developer &amp; UI/UX Enthusiast
        </h2>

        <p className="hero-text">
          I create clean, responsive and user-friendly
          websites using modern web technologies.
          I am passionate about learning new technologies
          and improving my skills.
        </p>

        {/* ACTION BUTTONS */}
        <div className="hero-buttons">

          <a href="#projects" className="btn primary-btn">
            View My Work
          </a>

          <a href="#contact" className="btn secondary-btn">
            Contact Me
          </a>

          <a
            href="/Jeya%20Sri_S_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="btn resume-btn"
          >
            View Resume
          </a>

          <a
            href="/Jeya%20Sri_S_Resume.pdf"
            download="JeyaSri_Resume.pdf"
            className="btn resume-btn"
          >
            Download Resume
          </a>

        </div>

        {/* SOCIAL LINKS */}
        <div className="home-social-links">

          <a
            href="https://github.com/jeyasri1607"
            target="_blank"
            rel="noopener noreferrer"
          >
            <span>GitHub</span> ↗
          </a>

          <a
            href="YOUR_LINKEDIN_PROFILE_URL"
            target="_blank"
            rel="noopener noreferrer"
          >
            <span>LinkedIn</span> ↗
          </a>

        </div>

      </div>

      {/* RIGHT SIDE PROFILE CARD */}
      <div className="hero-card">

        <div className="profile-circle">
          JS
        </div>

        <h3>Frontend Developer</h3>

        <p>HTML • CSS • JavaScript</p>

        <p>UI/UX Enthusiast</p>

      </div>

    </section>
  );
}

export default Home;

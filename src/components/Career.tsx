import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          My career <span>&</span>
          <br /> experience
        </h2>

        <div className="career-info">

          {/* Current Job */}
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Junior Software Engineer</h4>
                <h5>Nexoraa Technosolve IT Services</h5>
              </div>
              <h3>Apr 2026 – Present</h3>
            </div>
            <p>
              Working as a Junior Software Engineer, developing and maintaining web applications.
              Building frontend components, integrating backend APIs, and writing clean, scalable code.
              Collaborating with team members and improving performance of applications.
            </p>
          </div>

          {/* Internship */}
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Software Development Intern</h4>
                <h5>Nexoraa Technosolve IT Services</h5>
              </div>
              <h3>Oct 2025 – Apr 2026</h3>
            </div>
            <p>
              Assisted in designing and developing web applications. Implemented frontend features
              using modern JavaScript frameworks and supported backend API development.
              Debugged issues and improved application performance.
            </p>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Career;
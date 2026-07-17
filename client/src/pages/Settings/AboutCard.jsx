const AboutCard = () => {
  return (
    <div className="settings-card">
      <h2>About</h2>

      <div className="about-box">
        <h3>Developer</h3>

        <p><strong>Name:</strong> J. Dhanabalaji</p>
        <p><strong>University:</strong> VIT-AP University</p>
        <p><strong>Role:</strong> Full Stack Java Developer</p>
        <p><strong>Certification:</strong> AWS Solution Architect</p>

        <h3>Project</h3>

        <p>
          Sales Dashboard is a MERN Stack application developed for managing
          sales, analytics, user authentication, and reporting.
        </p>

        <h3>Technology Stack</h3>

        <ul>
          <li>React.js</li>
          <li>Node.js</li>
          <li>Express.js</li>
          <li>MongoDB</li>
          <li>JWT Authentication</li>
          <li>Google OAuth</li>
          <li>Chart.js</li>
        </ul>

        <h3>Version</h3>

        <p>Version 1.0.0</p>

        <h3>Copyright</h3>

        <p>© 2026 J. Dhanabalaji. All Rights Reserved.</p>
      </div>
    </div>
  );
};

export default AboutCard;
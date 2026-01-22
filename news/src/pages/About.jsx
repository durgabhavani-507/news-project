export default function About() {
  return (
    <div className="page-container">
      <div className="about-card">
        <h1>About News Portal</h1>

        <p className="about-intro">
          News Portal is a modern platform designed to deliver reliable,
          up-to-date news while providing powerful tools for administrators
          to manage content efficiently.
        </p>

        <div className="about-section">
          <h3>🌍 Our Mission</h3>
          <p>
            Our mission is to keep users informed with accurate, timely,
            and well-organized news content across multiple categories.
          </p>
        </div>

        <div className="about-section">
          <h3>👥 User & Admin Roles</h3>
          <p>
            <strong>Admins</strong> can add, edit, and delete news articles,
            ensuring content quality.  
            <strong> Users</strong> can browse, read, and stay informed with
            ease.
          </p>
        </div>

        <div className="about-section">
          <h3>🚀 Why Choose Us?</h3>
          <ul>
            <li>Clean and user-friendly interface</li>
            <li>Role-based dashboards</li>
            <li>Responsive design</li>
            <li>Secure access control</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

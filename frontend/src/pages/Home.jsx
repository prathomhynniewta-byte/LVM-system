
function Home({ onLogin }) {
  return (
    <section className="hero">
      <div className="hero-content">
        <p className="tagline">
          SMART WORKPLACE MANAGEMENT
        </p>

        <h1>
          Leave Management
          <span> Made by Prathom.</span>
        </h1>

        <p className="description">
          Manage employee leave applications,
          approvals and leave records easily
          with our Leave Management System.
        </p>

        <button
          className="get-started"
          onClick={onLogin}
        >
          Get Started
        </button>
      </div>

      <div className="hero-card">
        <h2>Welcome to LVM</h2>
        <p>Leave Management System</p>

        <div className="card-item">
          ✓ Easy Leave Application
        </div>

        <div className="card-item">
          ✓ Track Leave Requests
        </div>

        <div className="card-item">
          ✓ Manage Leave Records
        </div>

        <div className="card-item">
          ✓ Quick Approval Process
        </div>
      </div>
    </section>
  );
}

export default Home;

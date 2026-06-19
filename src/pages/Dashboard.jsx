import ProgressBar from "../components/ProgressBar";

function Dashboard() {
  return (
    <div className="dashboard">

      <div className="hero-card">
        <div>
          <h1>Welcome Back, Harsh 👋</h1>

          <p>
            Continue your personalized learning journey.
            Your AI teacher has prepared today's lessons.
          </p>

          <button className="primary-btn">
            Resume Learning
          </button>
        </div>

        <img
          src="https://cdn-icons-png.flaticon.com/512/4712/4712109.png"
          alt=""
          className="hero-img"
        />
      </div>

      <div className="stats-grid">

        <div className="stat-card">
          <span>🔥</span>
          <h2>15 Days</h2>
          <p>Learning Streak</p>
        </div>

        <div className="stat-card">
          <span>📚</span>
          <h2>72%</h2>
          <p>Course Progress</p>
        </div>

        <div className="stat-card">
          <span>🤖</span>
          <h2>84%</h2>
          <p>AI Mastery Score</p>
        </div>

        <div className="stat-card">
          <span>🏆</span>
          <h2>12</h2>
          <p>Achievements</p>
        </div>

      </div>

      <div className="dashboard-grid">

        <div className="glass-card">
          <h3>Current Learning Path</h3>

          <p>Data Structures & Algorithms</p>

          <ProgressBar value={72} />

          <small>18/25 modules completed</small>
        </div>

        <div className="glass-card">
          <h3>Recommended Next</h3>

          <ul>
            <li>Binary Trees</li>
            <li>Graph Traversal</li>
            <li>Dynamic Programming</li>
          </ul>
        </div>

      </div>

      <div className="glass-card">
        <h3>AI Teacher Recommendation</h3>

        <p>
          Based on your recent quiz performance,
          you should revise Recursion before moving
          to Dynamic Programming.
        </p>
      </div>

    </div>
  );
}

export default Dashboard;
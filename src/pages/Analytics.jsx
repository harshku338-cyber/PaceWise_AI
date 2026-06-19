function Analytics() {
  return (
    <div className="analytics-page">

      {/* Hero */}

      <div className="analytics-hero">

        <div>
          <h1>📈 Learning Analytics</h1>

          <p>
            Track your performance, learning habits,
            strengths and improvement areas.
          </p>
        </div>

        <div className="analytics-score">
          <span>84%</span>
          <small>Learning Score</small>
        </div>

      </div>

      {/* KPI Cards */}

      <div className="analytics-grid">

        <div className="analytics-card">
          <h2>42 hrs</h2>
          <p>Total Study Time</p>
        </div>

        <div className="analytics-card">
          <h2>88%</h2>
          <p>Quiz Accuracy</p>
        </div>

        <div className="analytics-card">
          <h2>15</h2>
          <p>Day Streak</p>
        </div>

        <div className="analytics-card">
          <h2>124</h2>
          <p>Lessons Completed</p>
        </div>

      </div>

      {/* Weekly Progress */}

      <div className="chart-card">

        <h2>📊 Weekly Learning Progress</h2>

        <div className="chart-container">

          <div className="bar">
            <div
              className="bar-fill"
              style={{ height: "55%" }}
            ></div>
            <span>Mon</span>
          </div>

          <div className="bar">
            <div
              className="bar-fill"
              style={{ height: "80%" }}
            ></div>
            <span>Tue</span>
          </div>

          <div className="bar">
            <div
              className="bar-fill"
              style={{ height: "65%" }}
            ></div>
            <span>Wed</span>
          </div>

          <div className="bar">
            <div
              className="bar-fill"
              style={{ height: "90%" }}
            ></div>
            <span>Thu</span>
          </div>

          <div className="bar">
            <div
              className="bar-fill"
              style={{ height: "75%" }}
            ></div>
            <span>Fri</span>
          </div>

          <div className="bar">
            <div
              className="bar-fill"
              style={{ height: "95%" }}
            ></div>
            <span>Sat</span>
          </div>

          <div className="bar">
            <div
              className="bar-fill"
              style={{ height: "70%" }}
            ></div>
            <span>Sun</span>
          </div>

        </div>

      </div>

      {/* Performance Section */}

      <div className="performance-grid">

        <div className="performance-card">

          <h2>💪 Strong Topics</h2>

          <ul>
            <li>Arrays & Strings</li>
            <li>Object Oriented Programming</li>
            <li>Database Basics</li>
            <li>HTML & CSS</li>
          </ul>

        </div>

        <div className="performance-card">

          <h2>⚠️ Improvement Areas</h2>

          <ul>
            <li>Recursion</li>
            <li>Binary Trees</li>
            <li>Dynamic Programming</li>
            <li>Graph Algorithms</li>
          </ul>

        </div>

      </div>

      {/* AI Insights */}

      <div className="insight-card">

        <h2>🤖 AI Insights</h2>

        <p>
          Your performance has improved by
          <strong> 18% </strong>
          this month. Consistent study habits and
          quiz completion indicate strong learning
          momentum. Focus on Trees and Dynamic
          Programming to increase your readiness
          score above 90%.
        </p>

      </div>

    </div>
  );
}

export default Analytics;
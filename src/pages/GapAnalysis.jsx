function GapAnalysis() {
  const weakAreas = [
    {
      topic: "Recursion",
      score: 45,
      level: "Needs Improvement"
    },
    {
      topic: "Binary Trees",
      score: 58,
      level: "Average"
    },
    {
      topic: "Dynamic Programming",
      score: 35,
      level: "Critical"
    }
  ];

  return (
    <div className="gap-page">

      {/* Hero */}

      <div className="gap-hero">
        <div>
          <h1>📊 AI Gap Analysis</h1>

          <p>
            Discover learning gaps and receive
            personalized recommendations.
          </p>
        </div>

        <div className="gap-score">
          <span>68%</span>
          <small>Readiness Score</small>
        </div>
      </div>

      {/* AI Insight */}

      <div className="insight-card">
        <h3>🤖 AI Insight</h3>

        <p>
          You are performing well in OOP and Arrays,
          but need additional practice in Recursion,
          Trees, and Dynamic Programming.
        </p>
      </div>

      {/* Strength & Weakness */}

      <div className="analysis-grid">

        <div className="strength-card">
          <h3>💪 Strong Areas</h3>

          <ul>
            <li>Arrays & Strings</li>
            <li>Object Oriented Programming</li>
            <li>Database Basics</li>
            <li>HTML/CSS</li>
          </ul>
        </div>

        <div className="weakness-card">
          <h3>⚠️ Improvement Areas</h3>

          <ul>
            <li>Recursion</li>
            <li>Binary Trees</li>
            <li>Dynamic Programming</li>
          </ul>
        </div>

      </div>

      {/* Detailed Analysis */}

      <div className="weak-topics">

        <h2>Topic Wise Analysis</h2>

        {weakAreas.map((item, index) => (
          <div
            className="topic-card"
            key={index}
          >
            <div className="topic-header">
              <h3>{item.topic}</h3>

              <span
                className={`level ${item.level.replace(
                  /\s+/g,
                  "-"
                )}`}
              >
                {item.level}
              </span>
            </div>

            <div className="gap-progress">
              <div
                className="gap-progress-fill"
                style={{
                  width: `${item.score}%`
                }}
              ></div>
            </div>

            <small>
              Mastery Score: {item.score}%
            </small>
          </div>
        ))}

      </div>

      {/* Recommendation */}

      <div className="recommendation-card">
        <h3>🎯 Recommended Action Plan</h3>

        <ol>
          <li>Complete Recursion Learning Module</li>
          <li>Practice 15 Binary Tree Problems</li>
          <li>Attend AI Guided Revision Session</li>
          <li>Take Adaptive Assessment Again</li>
        </ol>
      </div>

    </div>
  );
}

export default GapAnalysis;
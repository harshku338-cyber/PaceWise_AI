function Placement() {
  return (
    <div className="placement-page">

      {/* Hero */}

      <div className="placement-hero">

        <div>
          <h1>🚀 Placement Preparation Hub</h1>

          <p>
            AI-powered placement readiness,
            interview practice, resume analysis
            and skill tracking.
          </p>
        </div>

        <div className="placement-score">
          <span>78%</span>
          <small>Placement Ready</small>
        </div>

      </div>

      {/* AI Recommendation */}

      <div className="placement-insight">

        <h3>🤖 AI Career Coach</h3>

        <p>
          Based on your profile, focus on
          DSA and Mock Interviews to improve
          your placement readiness score above 90%.
        </p>

      </div>

      {/* Skill Cards */}

      <div className="placement-grid">

        <div className="placement-card">
          <div className="placement-icon">🧠</div>

          <h3>Aptitude Practice</h3>

          <p>
            Quantitative, Logical Reasoning
            and Verbal Ability.
          </p>

          <button className="primary-btn">
            Start Practice
          </button>
        </div>

        <div className="placement-card">
          <div className="placement-icon">💻</div>

          <h3>DSA Preparation</h3>

          <p>
            Coding challenges and interview
            focused problem solving.
          </p>

          <button className="primary-btn">
            Start Coding
          </button>
        </div>

        <div className="placement-card">
          <div className="placement-icon">🎤</div>

          <h3>Mock Interview</h3>

          <p>
            Practice with AI interviewer and
            receive instant feedback.
          </p>

          <button className="primary-btn">
            Start Interview
          </button>
        </div>

        <div className="placement-card">
          <div className="placement-icon">📄</div>

          <h3>Resume Review</h3>

          <p>
            AI analysis of resume structure,
            keywords and ATS score.
          </p>

          <button className="primary-btn">
            Analyze Resume
          </button>
        </div>

      </div>

      {/* Readiness Analysis */}

      <div className="readiness-card">

        <h2>📊 Placement Readiness Breakdown</h2>

        <div className="skill-item">
          <span>Technical Skills</span>

          <div className="skill-bar">
            <div
              className="skill-fill"
              style={{ width: "82%" }}
            ></div>
          </div>

          <span>82%</span>
        </div>

        <div className="skill-item">
          <span>Communication</span>

          <div className="skill-bar">
            <div
              className="skill-fill"
              style={{ width: "75%" }}
            ></div>
          </div>

          <span>75%</span>
        </div>

        <div className="skill-item">
          <span>Problem Solving</span>

          <div className="skill-bar">
            <div
              className="skill-fill"
              style={{ width: "69%" }}
            ></div>
          </div>

          <span>69%</span>
        </div>

        <div className="skill-item">
          <span>Interview Confidence</span>

          <div className="skill-bar">
            <div
              className="skill-fill"
              style={{ width: "73%" }}
            ></div>
          </div>

          <span>73%</span>
        </div>

      </div>

      {/* Upcoming Targets */}

      <div className="targets-card">

        <h2>🎯 Recommended Next Actions</h2>

        <ul>
          <li>Complete 10 DSA Problems</li>
          <li>Take AI Mock Interview</li>
          <li>Improve Resume ATS Score</li>
          <li>Practice Aptitude Assessment</li>
          <li>Review System Design Basics</li>
        </ul>

      </div>

    </div>
  );
}

export default Placement;
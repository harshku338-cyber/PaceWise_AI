function LearningPath() {
  const modules = [
    {
      title: "Programming Fundamentals",
      progress: 100,
      status: "Completed"
    },
    {
      title: "Object Oriented Programming",
      progress: 90,
      status: "Completed"
    },
    {
      title: "Data Structures",
      progress: 72,
      status: "In Progress"
    },
    {
      title: "Algorithms",
      progress: 35,
      status: "In Progress"
    },
    {
      title: "DBMS",
      progress: 0,
      status: "Locked"
    },
    {
      title: "System Design",
      progress: 0,
      status: "Locked"
    }
  ];

  return (
    <div className="learning-page">

      {/* Hero Section */}

      <div className="path-hero">

        <div>
          <h1>🎯 Personalized Learning Path</h1>

          <p>
            AI-generated roadmap based on your
            strengths, weaknesses and career goals.
          </p>
        </div>

        <div className="path-score">
          <span>72%</span>
          <small>Overall Progress</small>
        </div>

      </div>

      {/* AI Suggestion */}

      <div className="ai-tip-card">

        <h3>🤖 AI Recommendation</h3>

        <p>
          Focus on Binary Trees and Graph Traversal
          before moving to Dynamic Programming.
        </p>

      </div>

      {/* Timeline */}

      <div className="roadmap">

        {modules.map((module, index) => (
          <div
            className="roadmap-card"
            key={index}
          >
            <div className="roadmap-left">

              <div className="circle">
                {index + 1}
              </div>

              {index !== modules.length - 1 && (
                <div className="line"></div>
              )}

            </div>

            <div className="roadmap-content">

              <h3>{module.title}</h3>

              <span className={`status ${module.status}`}>
                {module.status}
              </span>

              <div className="progress-track">

                <div
                  className="progress-value"
                  style={{
                    width: `${module.progress}%`
                  }}
                ></div>

              </div>

              <small>
                {module.progress}% completed
              </small>

            </div>
          </div>
        ))}

      </div>

    </div>
  );
}

export default LearningPath;
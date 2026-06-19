import { useState } from "react";

function Quiz() {
  const questions = [
    {
      question: "What is the time complexity of Binary Search?",
      options: ["O(n)", "O(log n)", "O(n²)", "O(1)"],
      answer: "O(log n)"
    }
  ];

  const [selected, setSelected] = useState("");

  return (
    <div className="quiz-page">

      {/* Hero */}

      <div className="quiz-hero">
        <div>
          <h1>🧠 Adaptive Quiz Engine</h1>

          <p>
            Difficulty adjusts automatically based
            on your performance.
          </p>
        </div>

        <div className="quiz-score">
          <span>72%</span>
          <small>Current Accuracy</small>
        </div>
      </div>

      {/* AI Recommendation */}

      <div className="quiz-insight">
        <h3>🤖 AI Recommendation</h3>

        <p>
          Based on your previous attempts,
          today's assessment focuses on
          Binary Trees and Algorithms.
        </p>
      </div>

      {/* Quiz Stats */}

      <div className="quiz-stats">

        <div className="quiz-stat-card">
          <h2>12</h2>
          <p>Questions Left</p>
        </div>

        <div className="quiz-stat-card">
          <h2>Medium</h2>
          <p>Current Difficulty</p>
        </div>

        <div className="quiz-stat-card">
          <h2>08:45</h2>
          <p>Time Remaining</p>
        </div>

      </div>

      {/* Question Card */}

      <div className="question-card">

        <div className="question-top">
          <span>Question 5 of 15</span>

          <span className="difficulty-badge">
            Medium
          </span>
        </div>

        <h2>
          {questions[0].question}
        </h2>

        <div className="options-grid">

          {questions[0].options.map(
            (option, index) => (
              <button
                key={index}
                className={`option-btn ${
                  selected === option
                    ? "selected"
                    : ""
                }`}
                onClick={() =>
                  setSelected(option)
                }
              >
                {option}
              </button>
            )
          )}

        </div>

        <div className="quiz-actions">

          <button className="secondary-btn">
            Previous
          </button>

          <button className="primary-btn">
            Submit Answer
          </button>

        </div>

      </div>

      {/* Performance Prediction */}

      <div className="prediction-card">

        <h3>📈 AI Performance Prediction</h3>

        <p>
          If you continue at this pace,
          your expected score is
          <strong> 82%</strong>.
        </p>

      </div>

    </div>
  );
}

export default Quiz;
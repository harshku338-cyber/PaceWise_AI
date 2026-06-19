import { useState } from "react";

function AITeacher() {
  const [question, setQuestion] = useState("");

  const chats = [
    {
      role: "ai",
      text: "Hello Harsh 👋 What would you like to learn today?"
    },
    {
      role: "user",
      text: "Explain Binary Trees in simple language."
    },
    {
      role: "ai",
      text: "A Binary Tree is a data structure where each node can have at most two children: Left Child and Right Child."
    }
  ];

  return (
    <div className="teacher-page">

      {/* HEADER */}

      <div className="teacher-hero">

        <div>
          <h1>🤖 AI Teacher</h1>

          <p>
            Your personal tutor available 24/7.
            Learn in your own language and pace.
          </p>
        </div>

        <div className="teacher-avatar">
          🤖
        </div>

      </div>

      {/* QUICK ACTIONS */}

      <div className="quick-actions">

        <button>📚 Explain Topic</button>

        <button>🎯 Practice Questions</button>

        <button>📝 Generate Notes</button>

        <button>🌍 Teach in Hindi</button>

      </div>

      {/* CHAT */}

      <div className="chat-container">

        {chats.map((chat, index) => (
          <div
            key={index}
            className={
              chat.role === "user"
                ? "user-message"
                : "ai-message"
            }
          >
            {chat.text}
          </div>
        ))}

      </div>

      {/* INPUT */}

      <div className="input-section">

        <input
          type="text"
          placeholder="Ask anything..."
          value={question}
          onChange={(e) =>
            setQuestion(e.target.value)
          }
        />

        <button>🎤</button>

        <button>Send</button>

      </div>

    </div>
  );
}

export default AITeacher;
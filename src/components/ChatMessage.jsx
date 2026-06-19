function ChatMessage({ sender, message }) {
  return (
    <div
      className={
        sender === "user"
          ? "chat-message user"
          : "chat-message ai"
      }
    >
      {message}
    </div>
  );
}

export default ChatMessage;
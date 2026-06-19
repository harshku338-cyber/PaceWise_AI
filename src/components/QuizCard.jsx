function QuizCard({
  question,
  options,
  onSelect
}) {
  return (
    <div className="card">
      <h3>{question}</h3>

      {options.map((option, index) => (
        <button
          key={index}
          className="quiz-option"
          onClick={() => onSelect(option)}
        >
          {option}
        </button>
      ))}
    </div>
  );
}

export default QuizCard;
function QuestionCard({ data, onAnswer, answered }) {
  return (
    <div className="question-card">

      <div className="question-head">
        <span className="subject-pill">{data.subject}</span>
        {/* <span className="difficulty-pill">{data.difficulty}</span> */}
      </div>

      <h2 className="question-text">{data.question}</h2>

      <div className="options-grid">
        {data.options.map((opt, i) => (
          <button
            key={i}
            className="option-btn"
            onClick={() => onAnswer(i)}
          >
            {String.fromCharCode(65 + i)}&nbsp;&nbsp;{opt}
          </button>
        ))}
      </div>

    </div>
  );
}

export default QuestionCard;
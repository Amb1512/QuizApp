import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import StatsBar from "../components/statsbar";
import Timer from "../components/timer";
import QuestionCard from "../components/questioncard";
import { questions } from "/data/questions";
import "../styles/quiz.css";

function Quiz() {
  const navigate = useNavigate();   // ⭐ ADD THIS
  const [currentQ, setCurrentQ] = useState(0);
  const [score, setScore] = useState(0);
  const [time, setTime] = useState(30);
  const [answered, setAnswered] = useState(false);

  const question = questions[currentQ];

  /* ================= TIMER ================= */

  useEffect(() => {
    if (answered) return; // ⛔ stop timer after answer

    const interval = setInterval(() => {
      setTime((prev) => {
        if (prev <= 1) {
          handleNext();
          return 30;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [answered, currentQ]);

  /* ================= ANSWER CHECK ================= */

  const handleAnswer = (index) => {
    if (answered) return;

    setAnswered(true);

    if (index === question.answer) {
      setScore((s) => s + 10);
    }

    setTimeout(() => {
      handleNext();
    }, 700);
  };

  /* ================= NEXT QUESTION ================= */

  const handleNext = () => {
  setAnswered(false);
  setTime(30);

  if (currentQ < questions.length - 1) {
    setCurrentQ((q) => q + 1);
  } else {
    navigate("/result", {
      state: { score }
    });
  }
};

 return (
  <div className="screen">
    <div className="quiz-container">

      <StatsBar score={score} />

      <div className="quiz-progress">
        <div className="progress-text">
          <span>Q {currentQ + 1}/{questions.length}</span>
          <span>{Math.round((currentQ / questions.length) * 100)}%</span>
        </div>
        <div className="progress-bar">
          <div
            className="progress-fill"
            style={{ width: `${(currentQ / questions.length) * 100}%` }}
          />
        </div>
      </div>

      <Timer time={time} />

      <QuestionCard
        data={question}
        onAnswer={handleAnswer}
        answered={answered}
      />

    </div>
  </div>
);
}

export default Quiz;
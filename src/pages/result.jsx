import { useLocation, useNavigate } from "react-router-dom";
import "../styles/result.css";

function Result() {
  const navigate = useNavigate();
  const { state } = useLocation();

  const score = state?.score || 0;
  const total = 5;
  const correct = Math.floor(score / 10);
  const xp = score;

  return (
    <div className="screen center">
      
      <div className="result-main-card">

        <div className="result-star">⭐</div>
        <h1 className="result-title">Good Try!</h1>
        <p className="result-sub">Keep practising!</p>

        {/* STATS */}
        <div className="result-stats">

          <div className="result-stat-card">
            <div className="result-value" style={{color:"#ffcc66"}}>
              {score}
            </div>
            <div className="result-label">SCORE</div>
          </div>

          <div className="result-card">
            <div className="result-value" style={{color:"#4ade80"}}>
              {correct}/{total}
            </div>
            <div className="result-label">CORRECT</div>
          </div>

          <div className="result-card">
            <div className="result-value" style={{color:"#c084fc"}}>
              +{xp}
            </div>
            <div className="result-label">XP GAINED</div>
          </div>

        </div>

        {/* BADGE */}
        <div className="result-badge">
          ⚡ Speed Runner
        </div>

        {/* PROGRESS */}
        <div className="result-progress">
          <div className="result-progress-head">
            <span>Level Progress</span>
            <span>Level 1</span>
          </div>
          <div className="result-progress-bar">
            <div
              className="result-progress-fill"
              style={{ width: `${score}%` }}
            />
        </div>
      </div>

        {/* BUTTONS */}
        <div className="result-actions">

          <button
            className="play-btn"
            onClick={() => navigate("/")}
          >
            Play Again 🔁
          </button>

          <button
            className="home-btn"
            onClick={() => navigate("/")}
          >
            🏠 Home
          </button>

        </div>

      </div>

    </div>
  );
}

export default Result;
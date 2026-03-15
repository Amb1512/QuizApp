function StatsBar({ score }) {
  return (
    <div className="stats-bar">
      <div>
        <h3>{score}</h3>
        <p>⭐ SCORE</p>
      </div>

      <div>
        <h3>∞</h3>
        <p>LIVES</p>
      </div>

      <div>
        <h3>0 🔥</h3>
        <p>STREAK</p>
      </div>

      <div>
        <h3>0</h3>
        <p>✨ XP</p>
      </div>
    </div>
  );
}

export default StatsBar;
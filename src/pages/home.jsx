import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate();

  const [cls, setCls] = useState("");
  const [sub, setSub] = useState("");
  const [mode, setMode] = useState("classic");

  const startQuiz = () => {
    if (!cls || !sub) {
      alert("Select class & subject");
      return;
    }

    navigate("/quiz", {
      state: {
        class: cls,
        subject: sub,
        mode: mode
      }
    });
  };

  return (
    <div className="screen">
      <div className="home-container">

      <h1 className="logo">🧠 BrainBlast</h1>
      <p className="tagline">Study. Play. Level Up.</p>

      {/* CLASS */}
      <p className="section-title">PICK YOUR CLASS</p>
      <div className="class-dropdown-wrap">
        <select
          className="class-select"
          value={cls}
          onChange={(e) => setCls(e.target.value)}
        >
          <option value="">🎒 Select your class...</option>
          <option value="6">📗 Class 6</option>
          <option value="7">📘 Class 7</option>
          <option value="8">📙 Class 8</option>
          <option value="9">📕 Class 9</option>
          <option value="10">🏆 Class 10</option>
          <option value="11">🔬 Class 11</option>
          <option value="12">🎓 Class 12</option>
        </select>
        <span className="class-select-arrow">▾</span>
      </div>

      {/* SUBJECT */}
      <p className="section-title">CHOOSE SUBJECT</p>
      <div className="subject-dropdown-wrap">
        <select
          className="subject-select"
          value={sub}
          onChange={(e) => setSub(e.target.value)}
        >
          <option value="">📚 Select a subject...</option>
          <option value="math">➕ Mathematics</option>
          <option value="science">🔬 Science</option>
          <option value="english">📘 English</option>
          <option value="gk">🏛️ History / GK</option>
        </select>
        <span className="subject-select-arrow">▾</span>
      </div>

      {/* MODE */}
      <p className="section-title">GAME MODE</p>
      <div className="mode-grid">
        <button
          className={`mode-btn ${mode === "classic" ? "active" : ""}`}
          onClick={() => setMode("classic")}
        >
          ⚡ Classic
        </button>

        <button
          className={`mode-btn ${mode === "speed" ? "active" : ""}`}
          onClick={() => setMode("speed")}
        >
          ⏱ Speed Run
        </button>

        <button
          className={`mode-btn ${mode === "survival" ? "active" : ""}`}
          onClick={() => setMode("survival")}
        >
          ❤️ Survival
        </button>
      </div>

      <button className="start-btn" onClick={startQuiz}>
        Let's Go 🚀
      </button>

    </div>
    </div>
  );
}


export default Home;
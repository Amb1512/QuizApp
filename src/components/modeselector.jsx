export default function ModeSelector({ mode, setMode }) {
  return (
    <>
      <p className="section-title">GAME MODE</p>

      <div className="mode-grid">

        <button
          className={`mode-btn ${mode==="classic"?"active":""}`}
          onClick={()=>setMode("classic")}
        >
          ⚡ Classic
        </button>

        <button
          className={`mode-btn ${mode==="speed"?"active":""}`}
          onClick={()=>setMode("speed")}
        >
          ⏱ Speed Run
        </button>

        <button
          className={`mode-btn ${mode==="survival"?"active":""}`}
          onClick={()=>setMode("survival")}
        >
          ❤️ Survival
        </button>

      </div>
    </>
  );
}
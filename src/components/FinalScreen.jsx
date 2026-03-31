import { useState } from "react";

export default function FinalScreen({
  totalScore,
  totalRounds,
  roundScores,
  onRestart,
}) {
  const [restarting, setRestarting] = useState(false);

  async function handleRestart() {
    setRestarting(true);
    await onRestart();
  }

  return (
    <div className="final-overlay">
      <div className="final-card">
        <h2>Game Over</h2>
        <p className="final-total">
          {totalScore.toLocaleString()} /{" "}
          {(totalRounds * 5000).toLocaleString()}
        </p>
        <table className="round-table">
          <thead>
            <tr>
              <th>Round</th>
              <th>Distance</th>
              <th>Score</th>
            </tr>
          </thead>
          <tbody>
            {roundScores.map((r, i) => (
              <tr key={i}>
                <td>{i + 1}</td>
                <td>
                  {r.distKm < 1
                    ? `${Math.round(r.distKm * 1000)} m`
                    : `${r.distKm.toFixed(1)} km`}
                </td>
                <td>{r.score.toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <button
          className="restart-btn"
          onClick={handleRestart}
          disabled={restarting}
        >
          Play Again
        </button>
      </div>
    </div>
  );
}

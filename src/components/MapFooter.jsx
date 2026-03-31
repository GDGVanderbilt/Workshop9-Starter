import { TOTAL_ROUNDS } from "../game.js";

export default function MapFooter({
  result,
  round,
  guessPlaced,
  handleNext,
  handleGuess,
}) {
  return (
    <div className="map-footer">
      {result ? (
        <>
          <div className="result-info">
            <span className="result-dist">
              {result.distKm < 1
                ? `${Math.round(result.distKm * 1000)} m`
                : `${result.distKm.toFixed(1)} km`}
            </span>
            <span className="result-score">
              +{result.score.toLocaleString()} pts
            </span>
            <span className="result-total">
              Total: {result.total.toLocaleString()}
            </span>
          </div>
          <button className="next-btn" onClick={handleNext}>
            {round + 1 >= TOTAL_ROUNDS ? "Results" : "Next"}
          </button>
        </>
      ) : guessPlaced ? (
        <button className="guess-btn" onClick={handleGuess}>
          Guess
        </button>
      ) : null}
    </div>
  );
}

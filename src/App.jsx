import { useEffect, useRef, useState } from "react";
import "./App.css";
import { TOTAL_ROUNDS, MAP_STYLES, DASH_ICON, calcScore } from "./game";
import { generateLocations } from "./locations";
import { importLibrary } from "@googlemaps/js-api-loader";
import FinalScreen from "./components/FinalScreen";
import MapFooter from "./components/MapFooter";

export default function App() {
  const game = useRef({
    panorama: null,
    map: null,
    locations: [],
    guessMarker: null,
    guessPosition: null,
    answerMarker: null,
    line: null,
    result: null,
  });

  const [round, setRound] = useState(0);
  const [loading, setLoading] = useState(true);
  const [guessPlaced, setGuessPlaced] = useState(false);
  const [mapExpanded, setMapExpanded] = useState(false);
  const [result, setResult] = useState(null);
  const [gameOver, setGameOver] = useState(false);
  const [roundScores, setRoundScores] = useState([]);
  const [error, setError] = useState(null);

  const totalScore = roundScores.reduce((s, r) => s + r.score, 0);

  useEffect(() => {
    async function init() {
      const g = game.current;
      try {
        // Load the Maps JS API libraries
        setLoading(false);

        // Create the Street View panorama

        // Create the guess map

        // Place a marker where the user clicks
      } catch (err) {
        setError(err.message);
      }
    }
    init();
  }, []);

  function clearMapOverlays() {
    const g = game.current;
    if (g.guessMarker) g.guessMarker.map = null;
    g.guessMarker = null;
    g.guessPosition = null;
    if (g.answerMarker) g.answerMarker.map = null;
    g.answerMarker = null;
    g.line?.setMap(null);
    g.line = null;
  }

  async function handleGuess() {
    const g = game.current;
    if (!g.guessPosition) return;
    const { map, guessPosition: guess, locations } = g;
    const actual = locations[round];

    const { Polyline } = await importLibrary("maps");
    const { AdvancedMarkerElement, PinElement } = await importLibrary("marker");
    const { spherical } = await importLibrary("geometry");

    // Mark the correct answer with a custom pin
    const pinOptions = {
      background: "#ff4444",
      borderColor: "#fff",
      glyphColor: "#fff",
    };

    // Draw a line between the guess and the answer
    const lineOptions = {
      path: [guess, actual],
      map,
      strokeOpacity: 0,
      strokeColor: "#ffffff",
      icons: [DASH_ICON],
    };

    const bounds = {
      north: Math.max(guess.lat, actual.lat),
      south: Math.min(guess.lat, actual.lat),
      east: Math.max(guess.lng, actual.lng),
      west: Math.min(guess.lng, actual.lng),
    };
    // Zoom to fit both markers in view

    // Compute the great-circle distance between the two points
    const score = calcScore(distKm);
    const newTotal = totalScore + score;

    const newRoundScores = [...roundScores, { distKm, score }];
    setRoundScores(newRoundScores);
    g.result = { distKm, score, total: newTotal };
    setResult(g.result);
    setMapExpanded(true);
  }

  function handleNext() {
    clearMapOverlays();
    const nextRound = round + 1;

    if (nextRound >= TOTAL_ROUNDS) {
      setGameOver(true);
      return;
    }

    const g = game.current;

    // Reset the map to the initial view

    // Move the panorama to the next location

    setRound(nextRound);
    setGuessPlaced(false);
    g.result = null;
    setResult(null);
    setMapExpanded(false);
  }

  async function handleRestart() {
    clearMapOverlays();
    const locations = await generateLocations(TOTAL_ROUNDS);
    const g = game.current;
    g.locations = locations;
    g.map.setCenter({ lat: 20, lng: 0 });
    g.map.setZoom(2);
    g.panorama.setPosition(locations[0]);

    setRound(0);
    setGuessPlaced(false);
    g.result = null;
    setResult(null);
    setRoundScores([]);
    setGameOver(false);
    setMapExpanded(false);
  }

  if (error) return <div className="error">{error}</div>;

  return (
    <div className="game">
      {loading && (
        <div className="loading-overlay">
          <div className="loading-text">Finding locations…</div>
        </div>
      )}

      {gameOver && (
        <FinalScreen
          totalScore={totalScore}
          totalRounds={TOTAL_ROUNDS}
          roundScores={roundScores}
          onRestart={handleRestart}
        />
      )}

      {!loading && (
        <div className="round-indicator">
          Round {round + 1} / {TOTAL_ROUNDS}
        </div>
      )}

      <div
        className={`guess-map-container${mapExpanded ? " expanded" : ""}`}
        style={loading ? { visibility: "hidden" } : undefined}
        onMouseEnter={() => {
          if (!result) setMapExpanded(true);
        }}
        onMouseLeave={() => {
          if (!result) setMapExpanded(false);
        }}
      >
        <MapFooter
          result={result}
          round={round}
          guessPlaced={guessPlaced}
          handleNext={handleNext}
          handleGuess={handleGuess}
        />
      </div>
    </div>
  );
}

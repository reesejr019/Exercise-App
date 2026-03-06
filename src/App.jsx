import { useState } from "react";
import RepetitionExercise from "./components/RepetitionExercise";
import DurationExercise from "./components/DurationExercise";
import RunningExercise from "./components/RunningExercise";
import "./App.css";

const exercises = [
  { name: "Push-Ups", type: "repetition" },
  { name: "Sit-Ups", type: "repetition" },
  { name: "Pull-Ups", type: "repetition" },
  { name: "Plank", type: "duration" },
  { name: "Running", type: "running" },
  { name: "Jump Rope", type: "duration" },
];

const App = () => {
  const [selected, setSelected] = useState(null);

  let screen;

  if (selected === null) {
    screen = (
      <div className="menu-screen">
        <h1>Exercise App</h1>
        <p>Select an exercise to begin:</p>
        <div className="exercise-list">
          {exercises.map((exercise) => (
            <button
              key={exercise.name}
              className={`exercise-btn ${exercise.type}`}
              onClick={() => setSelected(exercise)}
            >
              {exercise.name}
              <span className="badge">{exercise.type}</span>
            </button>
          ))}
        </div>
      </div>
    );
  } else if (selected.type === "repetition") {
    screen = <RepetitionExercise name={selected.name} />;
  } else if (selected.type === "running") {
    screen = <RunningExercise name={selected.name} />;
  } else {
    screen = <DurationExercise name={selected.name} />;
  }

  return (
    <div className="app">
      {selected !== null && (
        <button className="back-btn" onClick={() => setSelected(null)}>
          ← Back to Menu
        </button>
      )}
      {screen}
    </div>
  );
};

export default App;

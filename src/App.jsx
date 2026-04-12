import { Routes, Route, useParams } from "react-router-dom";
import Home from "./components/Home";
import RepetitionExercise from "./components/RepetitionExercise";
import DurationExercise from "./components/DurationExercise";
import RunningExercise from "./components/RunningExercise";
import { exercises } from "./data/exercises";
import "./App.css";

const ExerciseRoute = () => {
  const { id } = useParams();
  const exercise = exercises.find((e) => e.id === id);
  const suggested = exercises.find((e) => e.id === exercise?.suggested);

  if (!exercise) return <div className="menu-screen"><p>Exercise not found.</p></div>;

  if (exercise.type === "repetition")
    return <RepetitionExercise key={exercise.id} exercise={exercise} suggested={suggested} />;
  if (exercise.type === "running")
    return <RunningExercise key={exercise.id} exercise={exercise} suggested={suggested} />;
  return <DurationExercise key={exercise.id} exercise={exercise} suggested={suggested} />;
};

const App = () => (
  <div className="app">
    <Routes>
      <Route path="/" element={<Home exercises={exercises} />} />
      <Route path="/exercise/:id" element={<ExerciseRoute />} />
    </Routes>
  </div>
);

export default App;

import { useMemo, useRef, useState } from "react";
import WebcamFeed from "./components/WebcamFeed";
import HandTracker from "./components/HandTracker";
import "./App.css";

function App() {
  const videoRef = useRef(null);
  const canvasRef = useRef(null);

  const [isRunning, setIsRunning] = useState(false);
  const [isModelLoading, setIsModelLoading] = useState(true);
  const [gesture, setGesture] = useState("No hand detected");
  const [error, setError] = useState("");

  const statusText = useMemo(() => {
    if (error) return error;
    if (isModelLoading) return "Loading hand tracking model...";
    if (!isRunning) return "Camera stopped. Press Start Camera.";
    return "Tracking in progress";
  }, [error, isModelLoading, isRunning]);

  const handleStart = () => {
    setError("");
    setIsRunning(true);
  };

  const handleStop = () => {
    setIsRunning(false);
    setGesture("No hand detected");
  };

  return (
    <div className="app-shell">
      <main className="fullscreen-stage">
        <WebcamFeed
          videoRef={videoRef}
          canvasRef={canvasRef}
          isRunning={isRunning}
          onCameraError={setError}
        />
        <HandTracker
          videoRef={videoRef}
          canvasRef={canvasRef}
          isRunning={isRunning}
          onGestureChange={setGesture}
          onError={setError}
          onLoadingChange={setIsModelLoading}
        />

        <header className="overlay overlay-top-left">
          <h1 className="app-title">Real-Time Hand Gesture Detector</h1>
          <p className="app-subtitle">Webcam + MediaPipe Hands + Gesture and Finger Counter</p>
        </header>

        <section className="overlay overlay-top-right">
          <div className="gesture-badge">{gesture}</div>
          <div className="controls-row">
            <button
              className="btn btn-start"
              onClick={handleStart}
              disabled={isRunning || isModelLoading}
              type="button"
            >
              Start Camera
            </button>
            <button className="btn btn-stop" onClick={handleStop} disabled={!isRunning} type="button">
              Stop Camera
            </button>
          </div>
          <p className={`message ${error ? "error" : ""} ${isModelLoading ? "loading" : ""}`}>
            {statusText}
          </p>
        </section>

        <footer className="app-footer">Copyright © Abhijeet Shitole</footer>
      </main>
    </div>
  );
}

export default App;

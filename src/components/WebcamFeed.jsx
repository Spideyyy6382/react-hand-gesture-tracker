import { useEffect } from "react";
import "./WebcamFeed.css";

function WebcamFeed({ videoRef, canvasRef, isRunning, onCameraError }) {
  useEffect(() => {
    let stream;

    const startStream = async () => {
      if (!isRunning || !videoRef.current) {
        return;
      }

      stream = await navigator.mediaDevices.getUserMedia({
        video: { width: 960, height: 540, facingMode: "user" },
        audio: false
      });

      videoRef.current.srcObject = stream;
      await videoRef.current.play();
      onCameraError("");
    };

    const stopStream = () => {
      if (videoRef.current?.srcObject) {
        videoRef.current.srcObject.getTracks().forEach((track) => track.stop());
        videoRef.current.srcObject = null;
      }
    };

    startStream().catch((error) => {
      if (error?.name === "NotAllowedError") {
        onCameraError("Camera permission denied. Please allow webcam access.");
      } else if (error?.name === "NotFoundError") {
        onCameraError("No camera device was found.");
      } else {
        onCameraError(`Unable to access camera: ${error.message}`);
      }
      stopStream();
    });

    if (!isRunning) {
      stopStream();
    }

    return () => {
      stopStream();
      if (stream) {
        stream.getTracks().forEach((track) => track.stop());
      }
    };
  }, [isRunning, onCameraError, videoRef]);

  return (
    <div className="webcam-wrapper">
      <video ref={videoRef} className="webcam-video" autoPlay muted playsInline />
      <canvas ref={canvasRef} className="webcam-canvas" />
    </div>
  );
}

export default WebcamFeed;

import { useEffect, useRef } from "react";
import { FilesetResolver, HandLandmarker } from "@mediapipe/tasks-vision";
import { classifyGesture, countExtendedFingers } from "./GestureClassifier";

const HAND_CONNECTIONS = [
  [0, 1], [1, 2], [2, 3], [3, 4],
  [0, 5], [5, 6], [6, 7], [7, 8],
  [5, 9], [9, 10], [10, 11], [11, 12],
  [9, 13], [13, 14], [14, 15], [15, 16],
  [13, 17], [17, 18], [18, 19], [19, 20],
  [0, 17]
];

function mirrorX(x, width) {
  return width - x * width;
}

function drawLandmarks(ctx, landmarks, width, height, strokeColor, pointColor) {
  ctx.strokeStyle = strokeColor;
  ctx.lineWidth = 2;

  HAND_CONNECTIONS.forEach(([startIdx, endIdx]) => {
    const start = landmarks[startIdx];
    const end = landmarks[endIdx];

    ctx.beginPath();
    ctx.moveTo(mirrorX(start.x, width), start.y * height);
    ctx.lineTo(mirrorX(end.x, width), end.y * height);
    ctx.stroke();
  });

  ctx.fillStyle = pointColor;
  landmarks.forEach((point) => {
    ctx.beginPath();
    ctx.arc(mirrorX(point.x, width), point.y * height, 4, 0, Math.PI * 2);
    ctx.fill();
  });
}

function drawHandLabel(ctx, label, x, y, color) {
  ctx.font = "600 16px Segoe UI";
  ctx.fillStyle = "rgba(0, 0, 0, 0.65)";
  const textWidth = ctx.measureText(label).width;
  const boxX = x - 8;
  const boxY = y - 30;
  ctx.fillRect(boxX, boxY, textWidth + 16, 24);
  ctx.fillStyle = color;
  ctx.fillText(label, x, y - 12);
}

function getSmoothedGesture(historyMap, handKey, nextGesture) {
  const history = historyMap[handKey] ?? [];
  history.push(nextGesture);
  if (history.length > 8) {
    history.shift();
  }

  historyMap[handKey] = history;

  const counts = history.reduce((acc, gesture) => {
    acc[gesture] = (acc[gesture] ?? 0) + 1;
    return acc;
  }, {});

  let bestGesture = nextGesture;
  let bestCount = 0;
  Object.entries(counts).forEach(([gesture, count]) => {
    if (count > bestCount) {
      bestGesture = gesture;
      bestCount = count;
    }
  });

  return bestGesture;
}

function HandTracker({ videoRef, canvasRef, isRunning, onGestureChange, onError, onLoadingChange }) {
  const detectorRef = useRef(null);
  const rafIdRef = useRef(null);
  const gestureHistoryRef = useRef({});

  useEffect(() => {
    let ignore = false;

    const loadModel = async () => {
      onLoadingChange(true);
      try {
        const vision = await FilesetResolver.forVisionTasks(
          "https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@latest/wasm"
        );

        const handLandmarker = await HandLandmarker.createFromOptions(vision, {
          baseOptions: {
            modelAssetPath:
              "https://storage.googleapis.com/mediapipe-models/hand_landmarker/hand_landmarker/float16/1/hand_landmarker.task",
            delegate: "GPU"
          },
          runningMode: "VIDEO",
          numHands: 2
        });

        if (!ignore) {
          detectorRef.current = handLandmarker;
          onLoadingChange(false);
          onError("");
        }
      } catch (error) {
        if (!ignore) {
          onLoadingChange(false);
          onError(`Model loading failed: ${error.message}`);
        }
      }
    };

    loadModel();

    return () => {
      ignore = true;
      if (detectorRef.current) {
        detectorRef.current.close();
        detectorRef.current = null;
      }
    };
  }, [onError, onLoadingChange]);

  useEffect(() => {
    const video = videoRef.current;
    const canvas = canvasRef.current;
    const detector = detectorRef.current;

    if (!isRunning || !video || !canvas || !detector) {
      gestureHistoryRef.current = {};
      if (canvas?.getContext) {
        const ctx = canvas.getContext("2d");
        if (ctx) {
          ctx.clearRect(0, 0, canvas.width, canvas.height);
        }
      }
      cancelAnimationFrame(rafIdRef.current);
      return undefined;
    }

    const ctx = canvas.getContext("2d");
    if (!ctx) {
      onError("Unable to draw hand landmarks on canvas.");
      return undefined;
    }

    const detectFrame = () => {
      if (video.readyState >= 2) {
        canvas.width = video.videoWidth;
        canvas.height = video.videoHeight;

        const now = performance.now();
        const result = detector.detectForVideo(video, now);

        ctx.clearRect(0, 0, canvas.width, canvas.height);

        if (result?.landmarks?.length) {
          const handOutputs = result.landmarks.map((landmarks, index) => {
            const handName = result.handednesses?.[index]?.[0]?.categoryName ?? `Hand ${index + 1}`;
            const rawGesture = classifyGesture(landmarks);
            const fingerCount = countExtendedFingers(landmarks);
            const stableGesture = getSmoothedGesture(
              gestureHistoryRef.current,
              `${handName}-${index}`,
              rawGesture
            );

            const color = index % 2 === 0 ? "#00d4ff" : "#7bd389";
            drawLandmarks(ctx, landmarks, canvas.width, canvas.height, color, "#ffce00");
            drawHandLabel(
              ctx,
              `${handName}: ${stableGesture} | ${fingerCount} Fingers`,
              mirrorX(landmarks[0].x, canvas.width),
              landmarks[0].y * canvas.height,
              color
            );

            return `${handName}: ${stableGesture} (${fingerCount})`;
          });

          onGestureChange(handOutputs.join(" | "));
        } else {
          gestureHistoryRef.current = {};
          onGestureChange("No hand detected");
        }
      }

      rafIdRef.current = requestAnimationFrame(detectFrame);
    };

    rafIdRef.current = requestAnimationFrame(detectFrame);

    return () => {
      cancelAnimationFrame(rafIdRef.current);
    };
  }, [canvasRef, isRunning, onError, onGestureChange, videoRef]);

  return null;
}

export default HandTracker;

const FINGER_JOINTS = {
  thumb: { tip: 4, ip: 3, mcp: 2 },
  index: { tip: 8, pip: 6 },
  middle: { tip: 12, pip: 10 },
  ring: { tip: 16, pip: 14 },
  pinky: { tip: 20, pip: 18 }
};

function isFingerExtended(landmarks, tipIndex, pipIndex) {
  return landmarks[tipIndex].y < landmarks[pipIndex].y;
}

function isThumbExtended(landmarks) {
  const { tip, ip, mcp } = FINGER_JOINTS.thumb;
  const tipToMcp = Math.abs(landmarks[tip].x - landmarks[mcp].x);
  const ipToMcp = Math.abs(landmarks[ip].x - landmarks[mcp].x);
  return tipToMcp > ipToMcp * 1.15;
}

function isThumbPointingUp(landmarks) {
  const { tip, ip, mcp } = FINGER_JOINTS.thumb;
  return landmarks[tip].y < landmarks[ip].y && landmarks[ip].y < landmarks[mcp].y;
}

function distance(a, b) {
  const dx = a.x - b.x;
  const dy = a.y - b.y;
  return Math.hypot(dx, dy);
}

function isPinch(landmarks) {
  const thumbTip = landmarks[FINGER_JOINTS.thumb.tip];
  const indexTip = landmarks[FINGER_JOINTS.index.tip];
  const wrist = landmarks[0];
  const handScale = Math.max(distance(wrist, landmarks[FINGER_JOINTS.middle.tip]), 0.001);
  return distance(thumbTip, indexTip) / handScale < 0.25;
}

export function getFingerState(landmarks) {
  const thumb = isThumbExtended(landmarks);
  const index = isFingerExtended(landmarks, FINGER_JOINTS.index.tip, FINGER_JOINTS.index.pip);
  const middle = isFingerExtended(landmarks, FINGER_JOINTS.middle.tip, FINGER_JOINTS.middle.pip);
  const ring = isFingerExtended(landmarks, FINGER_JOINTS.ring.tip, FINGER_JOINTS.ring.pip);
  const pinky = isFingerExtended(landmarks, FINGER_JOINTS.pinky.tip, FINGER_JOINTS.pinky.pip);

  return { thumb, index, middle, ring, pinky };
}

export function countExtendedFingers(landmarks) {
  const fingers = getFingerState(landmarks);
  return Object.values(fingers).filter(Boolean).length;
}

export function classifyGesture(landmarks) {
  const fingers = getFingerState(landmarks);
  const values = Object.values(fingers);

  if (isPinch(landmarks) && fingers.middle && fingers.ring && fingers.pinky) {
    return "OK Sign";
  }

  if (values.every(Boolean)) {
    return "Open Palm";
  }

  if (values.every((isUp) => !isUp)) {
    return "Fist";
  }

  if (fingers.thumb && !fingers.index && !fingers.middle && !fingers.ring && !fingers.pinky && isThumbPointingUp(landmarks)) {
    return "Thumbs Up";
  }

  if (!fingers.thumb && fingers.index && fingers.middle && !fingers.ring && !fingers.pinky) {
    return "Peace Sign";
  }

  if (!fingers.thumb && fingers.index && !fingers.middle && !fingers.ring && !fingers.pinky) {
    return "Pointing";
  }

  if (fingers.thumb && fingers.index && !fingers.middle && !fingers.ring && fingers.pinky) {
    return "Rock Sign";
  }

  return "Unknown Gesture";
}

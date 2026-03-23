# React Hand Gesture Tracker

Real-time hand gesture detection web app built with React and MediaPipe Tasks Vision.

It uses your webcam to detect hand landmarks, classifies gestures with rule-based logic, counts raised fingers, and overlays the tracked hand skeleton directly on top of the camera stream.

## Features

- Webcam access with browser media permissions
- Real-time hand landmark tracking on HTML5 canvas
- Gesture classification with smoothing for stable output
- Finger counting for each detected hand
- Multi-hand support (up to 2 hands)
- Readable labeled overlays per hand (Left/Right)
- Start and stop camera controls
- Loading and error state handling

## Supported Gestures

- Open Palm
- Fist
- Thumbs Up
- Peace Sign
- OK Sign
- Pointing
- Rock Sign

## Tech Stack

- React (functional components and hooks)
- Vite
- MediaPipe Tasks Vision
- HTML5 Canvas

## Project Structure

- src/components/WebcamFeed.js
- src/components/HandTracker.js
- src/components/GestureClassifier.js

## Step-by-Step Installation

For a detailed installation guide for users downloading from GitHub, see [INSTALLATION.md](INSTALLATION.md).

## Local Setup

1. Install dependencies:

```bash
npm install
```

2. Start development server:

```bash
npm run dev
```

3. Open the URL shown in the terminal.

4. Click Start Camera and allow webcam access.

## Production Build

```bash
npm run build
```

To preview the built output:

```bash
npm run preview
```

## GitHub Upload Steps

If this is your first push:

```bash
git init
git add .
git commit -m "Initial commit: hand gesture tracker"
git branch -M main
git remote add origin https://github.com/<your-username>/<your-repo>.git
git push -u origin main
```

If the repo already exists locally:

```bash
git add .
git commit -m "Update project"
git push
```

## Credits & Sponsor

**Project Creator & Sponsor:** Abhijeet Shitole

This project was built and maintained by **Abhijeet Shitole**. Special thanks to the open-source community, MediaPipe, and React for making this project possible.

## License

This project is licensed under the MIT License. See the LICENSE file.

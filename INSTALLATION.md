# Installation Guide

This guide explains how to install and run the project after downloading it from GitHub.

## 1. Prerequisites

Install the following tools first:

- Node.js (LTS version recommended, 18+)
- npm (comes with Node.js)
- A modern browser with webcam support (Chrome, Edge, Firefox)

Check your versions:

```bash
node -v
npm -v
```

## 2. Get the Project

Choose one option.

### Option A: Download ZIP from GitHub

1. Open the GitHub repository page.
2. Click Code.
3. Click Download ZIP.
4. Extract the ZIP to a folder on your machine.

## 3. Open a Terminal in the Project Folder

Make sure your terminal location contains package.json.

Example check:

```bash
ls
```

You should see package.json in the output.

## 4. Install Dependencies

```bash
npm install
```

This downloads all required packages into node_modules.

## 5. Start the Development Server

```bash
npm run dev
```

Vite will print a local URL, usually like:

- http://localhost:5173/

Open that URL in your browser.

## 6. Allow Camera Permission

1. Click Start Camera in the app.
2. When the browser asks for camera permission, click Allow.
3. You should now see:
- Live camera feed
- Hand landmarks/skeleton overlay
- Gesture and finger count output

## 7. Build for Production (Optional)

```bash
npm run build
```

To preview production build locally:

```bash
npm run preview
```

## 8. Common Issues and Fixes

### npm install fails

Try:

```bash
npm cache clean --force
npm install
```

### Port 5173 already in use

Run with a different port:

```bash
npm run dev -- --port 5174
```

### Camera not detected or blocked

- Check browser site permissions and allow camera
- Ensure no other app is locking the camera
- Try a different browser (Chrome/Edge recommended)

### Node version issues

If you have an old Node version, install a newer LTS release and run npm install again.

## 9. Useful Commands

```bash
npm run dev      # start development server
npm run build    # create production build
npm run preview  # preview production build locally
```

## 10. Notes for Contributors

- Do not commit node_modules
- Keep package-lock.json committed for consistent installs
- Create a new branch before making major changes

## 11. Credits

This project was built and maintained by **Abhijeet Shitole**. 

For more information, visit the main README.

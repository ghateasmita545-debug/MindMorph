# MindMorph – Imagine. Create. Interact. 🔮🌹✨

**MindMorph** is a college-level AI, Computer Vision, and 3D Interaction exhibition project. It allows users to imagine any 3D object using voice or text commands, renders procedural 3D models in real-time, and enables touchless 3D interaction using webcam hand gestures.

---

## 🌟 Key Features

1. **Futuristic Exhibition HUD & UI**:
   - Dark glassmorphism interface with glowing neon accents.
   - Live AI Engine status, Voice indicator, Hand vision preview panel, and Active Object telemetry.
   - **Exhibition Mode**: One-click fullscreen simplified interface for live audience demonstrations.

2. **3D WebGL Engine (Three.js)**:
   - Dynamic lighting (Key Light, Cyan Rim Light, Pink Accent Light, Ambient Light).
   - Cyberpunk pedestal grid floor with ambient particle dust field.
   - **Procedural 3D Generators**:
     - 🌹 **Rose**: Fibonacci spiraled curved petals, stem, leaves, and thorns.
     - 🌸 **Flower**: Glowing central stamen with surrounding petal ring.
     - 🌳 **Tree**: Organic trunk geometry with low-poly foliage clusters.
     - 🪐 **Planet**: Sci-Fi planet sphere with Saturn ring system & orbiting moon.
     - 🧊 **Cube**: Sci-Fi hypercube with inner core wireframe.
     - 🔮 **Sphere**: Energetic plasma orb.
     - 🏎️ **Car**: Futuristic cyber vehicle.
   - **GLTF/GLB Model Loader**: Ready to load custom `.gltf` / `.glb` 3D models from `assets/models/`.

3. **Hand Gesture Control (MediaPipe Vision)**:
   - Real-time webcam skeletal hand tracking.
   - **Exponential Moving Average (EMA)** smoothing filter eliminates hand jitter.
   - **Gestures**:
     - ☝️ **Index Finger**: Move object across 3D space.
     - 🖐️ **Hand Sweep**: Rotate object horizontally.
     - 🤏 **Pinch (Thumb + Index)**: Zoom in / Zoom out scale.
     - ✋ **Open Palm**: Pause interaction.
     - ✊ **Fist**: Reset object position.

4. **Natural Language & Voice Control**:
   - **Web Speech API**: Real-time microphone listening and speech-to-text.
   - **Multi-Intent NLP Engine**: Parses complex natural language requests into structured action arrays (e.g., *"Create a blue planet and make it bigger and move it to the right"*).
   - **Zero Paid API Required**: Works 100% offline out-of-the-box using built-in local NLP rule engine. Optional LLM API integration ready via `.env`.

---

## 🚀 Quick Start Guide

### 1. Prerequisites
- [Node.js](https://nodejs.org/) (v16 or higher)
- A modern web browser with WebGL, Webcam, and Web Speech API support (Google Chrome or Microsoft Edge recommended).

### 2. Installation & Running
Open your terminal in the project directory and run:

```bash
# Install dependencies
npm install

# Start local dev server
npm run dev
```

Open the displayed local URL in Chrome or Edge: `http://localhost:5173`.

---

## 🎤 Allowing Camera & Microphone Permissions

When launching the application for the first time:
1. The browser will prompt for **Microphone Permission** when clicking the Mic button 🎙️. Select **"Allow"**.
2. The browser will prompt for **Camera Permission** when clicking the Webcam vision feed 📷. Select **"Allow"**.

> *Note: If permissions were accidentally blocked, click the lock icon 🔒 next to the browser URL bar and set Camera and Microphone to "Allow", then refresh the page.*

---

## 🖐️ Hand Gesture Cheat Sheet

| Gesture | Action | Description |
| :--- | :--- | :--- |
| **Point (Index Finger)** | 📍 Position | Move index finger to move the 3D object in X/Y plane |
| **Sweep Hand** | 🔄 Rotate | Move wrist/hand left or right to rotate the object |
| **Pinch (Thumb + Index)** | 🔍 Zoom | Bring thumb & index together or apart to scale object |
| **Open Palm** | ⏸️ Pause | Hold extended hand to pause gesture tracking |
| **Fist** | ↩️ Reset | Fold all fingers into a fist to reset object position |

---

## 🗣️ Supported Voice & Text Commands

Try saying or typing commands like:
- *"Create a red rose"*
- *"Create a glowing galaxy planet"*
- *"Create a bonsai tree"*
- *"Make it bigger"* / *"Make it smaller"*
- *"Change color to blue"* / *"Turn gold"*
- *"Move to the left"* / *"Move higher"*
- *"Rotate right"*
- *"Reset scene"*

---

## 📂 Adding Custom 3D Models (.glb / .gltf)

You can easily load custom 3D models into MindMorph:
1. Place your `.glb` or `.gltf` file inside `assets/models/my_model.glb`.
2. In `src/objectManager.js`, call `this.loadGLTFModel('/assets/models/my_model.glb', '#ff007f');`.

---

## 🔑 Optional External LLM API Integration

MindMorph defaults to an offline local NLP parser so you never need a paid API key. However, to connect an external LLM (e.g., OpenAI GPT-4):
1. Copy `.env.example` to `.env`:
   ```bash
   cp .env.example .env
   ```
2. Set your API Key and URL in `.env`:
   ```env
   VITE_AI_PROVIDER=openai
   VITE_AI_API_KEY=sk-your-actual-api-key-here
   VITE_AI_API_URL=https://api.openai.com/v1/chat/completions
   ```
3. Restart the dev server. The AI chip in the header will automatically switch to `LLM API (openai)`.

---

## 🌐 Deploying the Application

To build the static bundle for production deployment (Vercel, Netlify, GitHub Pages):

```bash
npm run build
```

This generates an optimized static build in the `dist/` directory that can be hosted on any web server!

---

## 🛠️ Tech Stack & Credits

- **Core**: JavaScript (ES Modules), HTML5, CSS3 Glassmorphism
- **3D Graphics**: [Three.js](https://threejs.org/) (WebGL)
- **Computer Vision**: [MediaPipe Hands](https://google.github.io/mediapipe/solutions/hands.html)
- **Speech Recognition**: Web Speech API
- **Build Tool**: [Vite](https://vitejs.dev/)

# Deforestation Detection (Local Run)

This repository contains a Node.js backend and a React (Vite) frontend that calls a Python script using the Google Earth Engine (GEE) API.

This README explains how to run the project locally on Windows (PowerShell). Adjust paths/commands for other platforms.

---

## Prerequisites

- Node.js (16+ recommended). Download: https://nodejs.org/
- npm (comes with Node.js)
- Python 3.8+ and `pip` (for the GEE helper script)
- Google Earth Engine account and authentication configured (see below)

---

## Backend (Node.js)

1. Install Node dependencies (project root):

```powershell
cd "c:\Users\ayush\OneDrive\Desktop\deforestation-detection"
npm install
```

2. Start the backend API:

```powershell
npm start
```

This runs `node backend/server.js` and listens on port 5000 by default.

API endpoints:
- `GET /` — health check
- `POST /api/detect` — run detection; expects JSON with keys: `lat`, `lon`, `start1`, `end1`, `start2`, `end2`

---

## Frontend (React + Vite)

1. Install frontend dependencies and run dev server:

```powershell
cd "c:\Users\ayush\OneDrive\Desktop\deforestation-detection\frontend"
npm install
npm run dev
```

2. Open the local URL Vite prints (usually `http://localhost:5173`). The frontend is configured to proxy `/api` to `http://localhost:5000`.

If your backend runs on a different host/port, update `frontend/vite.config.js` or create `frontend/.env` with:

```
VITE_API_BASE_URL=http://your-backend:5000
```

---

## Python (Google Earth Engine helper)

The Python script `python/gee_helper.py` uses the Earth Engine Python API. To set up:

1. Create and activate a Python virtual environment (PowerShell):

```powershell
cd "c:\Users\ayush\OneDrive\Desktop\deforestation-detection\python"
python -m venv venv
.\venv\Scripts\Activate.ps1
```

2. Install Python requirements:

```powershell
pip install -r requirements.txt
```

3. Authenticate Google Earth Engine (first-time setup):

```powershell
python -c "import ee; ee.Authenticate()"
# Follow the printed instructions to open a URL, authenticate, and paste the token.
python -c "import ee; ee.Initialize()"
```

Note: GEE requires a registered account. See https://developers.google.com/earth-engine for details.

If you cannot use GEE locally, the Node.js utils (`backend/utils/runPython.js`) will still attempt to run the Python script; you can modify `gee_helper.py` to return mocked values for testing.

---

## Quick verification

1. Start backend:

```powershell
npm start
```

2. In another shell start frontend:

```powershell
cd frontend
npm run dev
```

3. Open the Vite URL and test the UI.

---

If you'd like, I can:
- Add a Node-only mock mode for the Python helper so you can test the full flow without GEE.
- Add `nodemon` and a `dev` script for hot-reloading the backend.
- Create a `.env.example` with recommended environment variables.

Tell me which you'd prefer and I'll implement it.

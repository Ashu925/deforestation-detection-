# Deforestation Detection - React Frontend

This is a Vite + React frontend that calls the backend API at `http://localhost:5000/api/detect` by default.

Quick start (PowerShell):

```powershell
cd frontend
npm install
npm run dev
```

- Open the URL shown by Vite (usually `http://localhost:5173`).
- Click on the map to pick a location, set two date periods, then click **Detect Deforestation**.

If your backend runs on a different host/port, set the environment variable in `.env` at project root of `frontend/`:

Create `frontend/.env` with:

```
VITE_API_BASE_URL=http://localhost:5000
```

Then restart `npm run dev`.

Note: You still need to install dependencies in the `frontend` folder before running.

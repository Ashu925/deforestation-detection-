# Quick Start Guide

Run these commands in **separate PowerShell terminals**:

## Terminal 1: Start Backend

```powershell
cd "c:\Users\ayush\OneDrive\Desktop\deforestation-detection\backend"
npm install
npm start
```

You should see:
```
🚀 Server running on port 5000
📍 API available at http://localhost:5000/api/detect
```

## Terminal 2: Start Frontend

```powershell
cd "c:\Users\ayush\OneDrive\Desktop\deforestation-detection\frontend"
npm install
npm run dev
```

You should see:
```
VITE v5.x.x  ready in XXX ms
➜  Local:   http://localhost:5173/
```

## Open the App

Open your browser to: **http://localhost:5173**

## Debug Connection Issues

1. **Check Backend is Running**
   - In PowerShell, run:
   ```powershell
   Invoke-RestMethod -Uri "http://localhost:5000/" -Method GET
   ```
   - Should print: `Deforestation Detection API running...`

2. **Check API Endpoint**
   ```powershell
   curl.exe -X POST http://localhost:5000/api/detect `
     -H "Content-Type: application/json" `
     -d "{\"lat\":20.59,\"lon\":78.96,\"start1\":\"2015-01-01\",\"end1\":\"2015-12-31\",\"start2\":\"2024-01-01\",\"end2\":\"2024-12-31\"}"
   ```

3. **Check Browser Console**
   - Open DevTools (F12), go to **Console** tab
   - Look for logs starting with 🔗, 📦, 📨, ✅, or ❌
   - These show the exact request/response flow

4. **Check Backend Logs**
   - Backend terminal will show request details:
   ```
   📊 Detection request received:
      Location: (20.59, 78.96)
      Period 1: 2015-01-01 to 2015-12-31
      Period 2: 2024-01-01 to 2024-12-31
   ```

## Proxy Explanation

The frontend (Vite) automatically proxies `/api/*` requests to `http://localhost:5000/api/*` via `frontend/vite.config.js`. 

So when you call `/api/detect` from React, it:
1. Gets intercepted by Vite dev server
2. Forwarded to `http://localhost:5000/api/detect`
3. Response comes back to browser

This avoids CORS issues during development.

## Troubleshooting

| Problem | Solution |
|---------|----------|
| `'npm' is not recognized` | Install Node.js from https://nodejs.org |
| `Cannot find module 'express'` | Run `npm install` in the folder |
| `ECONNREFUSED http://localhost:5000` | Backend is not running; start it in Terminal 1 |
| `Cannot find module './routes/detectroutes.js'` | Check file name case sensitivity (Windows is case-insensitive but Node is not) |
| Python errors in backend | Ensure Python is installed and in PATH: `python --version` |

## Next: Test with Mock Data (if GEE not configured)

If you don't have Google Earth Engine set up, temporarily edit `backend/controllers/detectController.js`:

Replace the `try` block with:
```javascript
  try {
    const { lat, lon, start1, end1, start2, end2 } = req.body;
    console.log("📊 Mock detection (GEE not configured)");
    
    return res.json({
      message: "Mock deforestation detection",
      output: `Mock NDVI change for (${lat},${lon}): -0.1234 (simulated data)`
    });
```

Then restart backend and test the frontend UI.

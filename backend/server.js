import express from "express";
import cors from "cors";
import bodyParser from "body-parser";
import detectRoute from "./routes/detectroutes.js";

const app = express();

// Middlewares
app.use(cors());
app.use(bodyParser.json());

// Logging middleware
app.use((req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.path}`);
  if (req.body && Object.keys(req.body).length > 0) {
    console.log('  Body:', JSON.stringify(req.body));
  }
  next();
});

// Routes
app.use("/api", detectRoute);

app.get("/", (req, res) => {
  console.log("✅ Health check request received");
  res.send("Deforestation Detection API running...");
});

app.listen(5000, () => {
  console.log("🚀 Server running on port 5000");
  console.log("📍 API available at http://localhost:5000/api/detect");
});

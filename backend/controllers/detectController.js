

import { runGEEPython } from "../utils/runPython.js";

export const detectDeforestation = async (req, res) => {
  try {
    const { lat, lon, start1, end1, start2, end2 } = req.body;

    console.log("📊 Detection request received:");
    console.log(`   Location: (${lat}, ${lon})`);
    console.log(`   Period 1: ${start1} to ${end1}`);
    console.log(`   Period 2: ${start2} to ${end2}`);

    if (!lat || !lon || !start1 || !end1 || !start2 || !end2) {
      console.warn("⚠️  Missing required fields");
      return res.status(400).json({ error: "All fields are required" });
    }

    const args = ["change", lat.toString(), lon.toString(), start1, end1, start2, end2];

    console.log("🐍 Running Python script with args:", args);
    const pythonOutput = await runGEEPython(args);
    console.log("✅ Python output received:", pythonOutput);

    return res.json({
      message: "Deforestation detection successful",
      output: pythonOutput,
    });

  } catch (error) {
    console.error("❌ Error in detectDeforestation:", error.message || error);
    res.status(500).json({ 
      error: "Detection failed", 
      details: error.message || String(error)
    });
  }
};

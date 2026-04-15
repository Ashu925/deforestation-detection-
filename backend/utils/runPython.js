import { spawn } from "child_process";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export async function runGEEPython(args = []) {
  return new Promise((resolve, reject) => {
    // 🔥 Use venv python
    const pythonExecutable =
      "C:/Users/ayush/OneDrive/Desktop/deforestation-detection/venv/Scripts/python.exe";

    const scriptPath = path.join(__dirname, "..", "..", "python", "gee_helper.py");

    console.log(`[runGEEPython] Spawning: ${pythonExecutable} ${scriptPath} ${args.join(" ")}`);

    const child = spawn(pythonExecutable, [scriptPath, ...args], { shell: true });

    let output = "";
    let errorOutput = "";

    child.stdout.on("data", (data) => {
      const text = data.toString();
      console.log(`[Python stdout] ${text}`);
      output += text;
    });

    child.stderr.on("data", (data) => {
      const text = data.toString();
      console.error(`[Python stderr] ${text}`);
      errorOutput += text;
    });

    child.on("close", (code) => {
      console.log(`[Python exit code] ${code}`);
      if (code === 0) {
        resolve(output);
      } else {
        const msg = errorOutput || "Python script execution failed.";
        console.error(`[Python error] ${msg}`);
        reject(new Error(msg));
      }
    });

    child.on("error", (err) => {
      console.error(`[spawn error] ${err.message}`);
      reject(err);
    });
  });
}

// controllers/predictionController.js
import { spawn } from "child_process";
import path from "path";
import { fileURLToPath } from "url";

import { predictPerformance } from "../ml/predictionModel.js";

// Fix __dirname for ES Modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// ===========================================
// 1. Predict Win/Loss using Python Script
// ===========================================
export const predictWinLoss = async (req, res) => {
  try {
    const inputData = req.body; // Example: { teamA_goals, teamB_goals }
    const script = path.join(__dirname, "../ml/win_loss_predict.py");

    const py = spawn("python", [script, JSON.stringify(inputData)]);

    let result = "";

    py.stdout.on("data", (data) => {
      result += data.toString();
    });

    py.on("close", () => {
      try {
        const parsed = JSON.parse(result);
        res.json(parsed);
      } catch {
        res.status(500).json({
          error: "Prediction failed",
          raw: result,
        });
      }
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ===========================================
// 2. Predict Player Performance using JS Model
// ===========================================
export const predict = async (req, res) => {
  try {
    const result = await predictPerformance(req.body);
    res.json(result);
  } catch (err) {
    res.status(500).json({
      error: "Prediction error",
      details: err,
    });
  }
};

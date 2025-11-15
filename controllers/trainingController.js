// controllers/trainingController.js
import { spawn } from "child_process";
import path from "path";
import { fileURLToPath } from "url";

import Player from "../models/Player.js";
import { trainModel } from "../ml/modeltraining.js";

// Fix __dirname for ES Modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// ================================
// Get Training Recommendation (Python Script)
// ================================
export const getTrainingRecommendation = async (req, res) => {
  try {
    const inputData = req.body; // Player stats

    const script = path.join(__dirname, "../ml/training_rec.py");

    const py = spawn("python", [script, JSON.stringify(inputData)]);

    let result = "";

    py.stdout.on("data", (data) => {
      result += data.toString();
    });

    py.on("close", () => {
      try {
        const parsed = JSON.parse(result);
        res.json(parsed);
      } catch (err) {
        res.status(500).json({
          error: "Recommendation failed",
          raw: result,
        });
      }
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ================================
// Train ML Model
// ================================
export const trainMLModel = async (req, res) => {
  try {
    const dataset = await Player.find(); // Load dataset from Player model
    const response = await trainModel(dataset); // Train model

    res.json({ message: response });
  } catch (err) {
    res.status(500).json({
      error: "Training failed",
      details: err,
    });
  }
};

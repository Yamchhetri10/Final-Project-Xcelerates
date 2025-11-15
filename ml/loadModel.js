// ml/loadModel.js
import * as tf from "@tensorflow/tfjs";
import path from "path";

export const loadModel = async () => {
    const dir = path.join(path.dirname(new URL(import.meta.url).pathname), "model");
    const modelPath = `file://${path.join(dir, "model.json")}`;
    try {
        const model = await tf.loadLayersModel(modelPath);
        console.log("ML Model Loaded Successfully");
        return model;
    } catch (err) {
        console.error("Model not found. Train first!", err.message);
        return null;
    }
};

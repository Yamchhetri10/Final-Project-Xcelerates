// ml/predictionModel.js

import * as tf from "@tensorflow/tfjs";
import { loadModel } from "./loadModel.js";
import { preprocessInput } from "./dataprocessing.js";

export const predictPerformance = async (data) => {
    const model = await loadModel();
    if (!model) return { error: "No trained model found" };

    const processed = preprocessInput(data);
    const inputTensor = tf.tensor2d([processed]);

    const predictionTensor = model.predict(inputTensor);
    const prediction = (await predictionTensor.data())[0];

    return {
        predictedRating: Number(prediction.toFixed(2)),
    };
};

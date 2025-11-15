// ml/modelTraining.js

import * as tf from "@tensorflow/tfjs";
import { preprocessTrainingData } from "./dataprocessing.js";
import { saveModel } from "./saveModel.js";

export const trainModel = async (dataset) => {
    const { inputs, labels } = preprocessTrainingData(dataset);

    const inputTensor = tf.tensor2d(inputs);
    const labelTensor = tf.tensor2d(labels);

    const featureCount = inputs[0] ? inputs[0].length : 4;

    const model = tf.sequential();
    model.add(tf.layers.dense({ units: 16, inputShape: [featureCount], activation: "relu" }));
    model.add(tf.layers.dense({ units: 8, activation: "relu" }));
    model.add(tf.layers.dense({ units: 1 })); // rating prediction

    model.compile({
        optimizer: tf.train.adam(),
        loss: "meanSquaredError",
    });

    console.log("Training started...");
    await model.fit(inputTensor, labelTensor, {
        epochs: 50,
        batchSize: 4,
    });

    await saveModel(model);

    return "Training completed & model saved successfully";
};

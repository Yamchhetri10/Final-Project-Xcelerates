// ml/saveModel.js
import path from "path";

export const saveModel = async (model) => {
    const savePath = `file://${path.join(new URL('.', import.meta.url).pathname, "model")}`;
    // On Windows the URL pathname may start with a leading slash; use path.join with __dirname equivalent
    const dir = path.join(path.dirname(new URL(import.meta.url).pathname), "model");
    const fileUrl = `file://${dir}`;
    await model.save(fileUrl);
    console.log("Model saved successfully!");
};

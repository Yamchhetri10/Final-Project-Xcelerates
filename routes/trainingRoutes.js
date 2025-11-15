import express from 'express';
import { getTrainingRecommendation } from '../controllers/trainingController.js';
import { trainMLModel } from "../controllers/trainingController.js";
const router = express.Router();


router.post('/', getTrainingRecommendation);
router.get("/train", trainMLModel);


export default router;

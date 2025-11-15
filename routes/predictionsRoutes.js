import express from 'express';
import { predictWinLoss } from '../controllers/predictionController.js';
const router = express.Router();

router.post('/', predictWinLoss);


export default router;

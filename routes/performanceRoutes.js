import express from 'express';
import { getAllPerformances, updatePerformance ,createPerformance,getPlayerProfile} from '../controllers/performanceController.js';

const router = express.Router();

router.get('/', getAllPerformances);
router.patch('/:id', updatePerformance);
router.post('/', createPerformance);
router.get('/profile/:id', getPlayerProfile);
router.get('/:id', getPlayerProfile);

export default router;

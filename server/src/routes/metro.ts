import { Router } from 'express';
import { listStations, searchStations, listEdges } from '../controllers/metroController.js';

const router = Router();
router.get('/stations', listStations);
router.get('/stations/search', searchStations);
router.get('/edges', listEdges);
export default router;

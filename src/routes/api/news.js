import express from 'express';
import controller from '../../controller/api/newsAPIController.js';
const router = express.Router();
//Middlewares
import existingSourceMiddleware from '../../middlewares/existingSourceMiddleware.js';
import existingRegionMiddleware from '../../middlewares/existingRegionMiddleware.js';
router.get('/', controller.getNews);
router.get('/sources', controller.getSources);
router.get('/sources/:sourceId', existingSourceMiddleware, controller.getNewsBySource);
router.get('/regions',controller.getRegions);
router.get('/regions/:regionId',existingRegionMiddleware,controller.getSourcesByRegion);

export default router;

import express from 'express';
import mainController from '../controller/mainController.js';
const router = express.Router();

router.get('/', mainController.home);

export default router;

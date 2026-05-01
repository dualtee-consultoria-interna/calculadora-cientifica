import { Router } from 'express';
import * as controller from '../controllers/calculator';

const router = Router();

router.post('/sin', controller.sin);
router.post('/cos', controller.cos);
router.post('/tan', controller.tan);
router.post('/sqrt', controller.sqrt);
router.post('/log', controller.log);
router.post('/power', controller.power);

export default router;

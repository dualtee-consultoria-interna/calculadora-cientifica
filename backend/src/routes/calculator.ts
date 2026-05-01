import { Router } from 'express';
import * as controller from '../controllers/calculator';

const router = Router();

router.post('/add', controller.add);
router.post('/subtract', controller.subtract);
router.post('/multiply', controller.multiply);
router.post('/divide', controller.divide);

export default router;

import { Router } from 'express';
import * as controller from '../controllers/calculator';
import { validate } from '../middleware/validate';
import { basicOperationSchema } from '../schemas/calculator';

const router = Router();

router.post('/add', validate(basicOperationSchema), controller.add);
router.post('/subtract', validate(basicOperationSchema), controller.subtract);
router.post('/multiply', validate(basicOperationSchema), controller.multiply);
router.post('/divide', validate(basicOperationSchema), controller.divide);

export default router;

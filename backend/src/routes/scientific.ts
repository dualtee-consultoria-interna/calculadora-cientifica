import { Router } from 'express';
import * as controller from '../controllers/calculator';
import { validate } from '../middleware/validate';
import { scientificOperationSchema, unaryOperationSchema, powerOperationSchema } from '../schemas/scientific';

const router = Router();

router.post('/sin', validate(scientificOperationSchema), controller.sin);
router.post('/cos', validate(scientificOperationSchema), controller.cos);
router.post('/tan', validate(scientificOperationSchema), controller.tan);
router.post('/sqrt', validate(unaryOperationSchema), controller.sqrt);
router.post('/log', validate(unaryOperationSchema), controller.log);
router.post('/power', validate(powerOperationSchema), controller.power);

export default router;

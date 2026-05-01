import { Router } from 'express';
import * as controller from '../controllers/history';
import { validate } from '../middleware/validate';
import { addHistorySchema } from '../schemas/history';

const router = Router();

router.get('/', controller.getHistory);
router.post('/', validate(addHistorySchema), controller.addHistory);
router.delete('/', controller.clearHistory);

export default router;

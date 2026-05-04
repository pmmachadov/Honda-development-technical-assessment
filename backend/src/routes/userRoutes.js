import { Router } from 'express';
import { listUserBalances } from '../controllers/userController.js';
import { validateQuery } from '../middleware/validateRequest.js';
import { z } from 'zod';

const router = Router();

const listBalancesSchema = z.object({
  minBalance: z.coerce
    .number()
    .min(0, 'minBalance must be at least 0')
    .optional()
});

router.get('/transactions', validateQuery(listBalancesSchema), listUserBalances);

export default router;

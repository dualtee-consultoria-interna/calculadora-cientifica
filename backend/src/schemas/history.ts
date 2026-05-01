import { z } from 'zod';

export const addHistorySchema = z.object({
  operation: z.string().min(1),
  operands: z.array(z.number()),
  result: z.number(),
});

import { z } from 'zod';

export const basicOperationSchema = z.object({
  a: z.number(),
  b: z.number(),
});

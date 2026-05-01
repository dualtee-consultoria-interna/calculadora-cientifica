import { z } from 'zod';

export const scientificOperationSchema = z.object({
  value: z.number(),
  unit: z.enum(['deg', 'rad', 'grad']),
});

export const unaryOperationSchema = z.object({
  value: z.number(),
});

export const powerOperationSchema = z.object({
  a: z.number(),
  b: z.number(),
});

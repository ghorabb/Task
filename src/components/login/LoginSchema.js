import { z } from 'zod';

export const loginSchema = z.object({
  email: z
    .string()
    .min(1, 'Email is required')
    .regex(/^[^\s@]+@[^\s@]+\.(com|net)$/, 'Invalid email format'),

  password: z
    .string()
    .min(6, 'Must be at least 6 characters')
    .max(20, '20 characters at most'),
});

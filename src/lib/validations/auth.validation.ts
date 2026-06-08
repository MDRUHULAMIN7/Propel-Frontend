import { z } from 'zod';
import { USER_ROLES } from '@/constants/app.constants';

export const loginSchema = z.object({
  email: z.string().email('সঠিক ইমেইল দিন'),
  password: z.string().min(1, 'পাসওয়ার্ড দিতে হবে'),
});

export const registerSchema = z.object({
  name: z.string().min(2, 'নাম কমপক্ষে ২ অক্ষর'),
  email: z.string().email('সঠিক ইমেইল দিন'),
  password: z
    .string()
    .min(8, 'পাসওয়ার্ড কমপক্ষে ৮ অক্ষর')
    .regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/, 'uppercase, lowercase ও number থাকতে হবে'),
  role: z.enum([USER_ROLES.ADMIN, USER_ROLES.PROJECT_MANAGER, USER_ROLES.TEAM_MEMBER]).optional(),
});

export type LoginFormValues = z.infer<typeof loginSchema>;
export type RegisterFormValues = z.infer<typeof registerSchema>;

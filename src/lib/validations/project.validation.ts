import { z } from 'zod';

const projectStatusValues = ['Active', 'Completed', 'On Hold'] as const;

export const createProjectSchema = z.object({
  name: z.string().min(3, 'Project name must be at least 3 characters').max(100),
  description: z.string().max(500).optional().default(''),
  deadline: z
    .string()
    .min(1, 'Deadline is required')
    .refine((date) => new Date(date) > new Date(), 'Deadline cannot be in the past'),
  status: z.enum(projectStatusValues).optional().default('Active'),
});

export const updateProjectSchema = createProjectSchema.partial();

export type CreateProjectFormValues = z.input<typeof createProjectSchema>;
export type UpdateProjectFormValues = z.input<typeof updateProjectSchema>;

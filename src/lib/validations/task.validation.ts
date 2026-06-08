import { z } from 'zod';
import { TASK_PRIORITY, TASK_STATUS } from '@/constants/app.constants';

const futureDateCheck = (date: string) => new Date(date) > new Date();

export const createTaskSchema = z.object({
  title: z.string().min(3, 'Task title must be at least 3 characters').max(150),
  description: z.string().max(1000).optional().default(''),
  project: z.string().min(1, 'Project is required'),
  assignedTo: z.string().optional(),
  dueDate: z.string().min(1, 'Due date is required').refine(futureDateCheck, 'Please select a valid deadline.'),
  priority: z.enum([TASK_PRIORITY.HIGH, TASK_PRIORITY.MEDIUM, TASK_PRIORITY.LOW]).optional().default(TASK_PRIORITY.MEDIUM),
});

export const updateTaskStatusSchema = z.object({
  status: z.enum([TASK_STATUS.TODO, TASK_STATUS.IN_PROGRESS, TASK_STATUS.COMPLETED]),
});

export type CreateTaskFormValues = z.input<typeof createTaskSchema>;
export type UpdateTaskStatusFormValues = z.input<typeof updateTaskStatusSchema>;

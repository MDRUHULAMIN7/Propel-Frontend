import { AuthUser } from './auth.types';
import { BaseListParams } from './api.types';

export type TaskStatus = 'Todo' | 'In Progress' | 'Completed';
export type TaskPriority = 'High' | 'Medium' | 'Low';

export interface TaskAttachment {
  fileName: string;
  fileUrl: string;
  fileType: string;
  fileSize: number;
  uploadedBy: string;
  uploadedAt: string;
}

export interface Task {
  _id: string;
  title: string;
  description: string;
  project: { _id: string; name: string };
  assignedTo: AuthUser | null;
  createdBy: AuthUser;
  dueDate: string;
  priority: TaskPriority;
  status: TaskStatus;
  attachments: TaskAttachment[];
  createdAt: string;
  updatedAt: string;
}

export interface CreateTaskPayload {
  title: string;
  description?: string;
  project: string;
  assignedTo?: string;
  dueDate: string;
  priority?: TaskPriority;
}

export interface UpdateTaskStatusPayload {
  status: TaskStatus;
}

export interface TaskListParams extends BaseListParams {
  projectId?: string;
  status?: TaskStatus;
  priority?: TaskPriority;
  assignedTo?: string;
  overdue?: 'true' | 'false';
}

import { AuthUser } from './auth.types';
import { BaseListParams } from './api.types';

export type ProjectStatus = 'Active' | 'Completed' | 'On Hold';

export interface Project {
  _id: string;
  name: string;
  description: string;
  deadline: string;
  status: ProjectStatus;
  owner: AuthUser;
  members: AuthUser[];
  createdAt: string;
  updatedAt: string;
}

export interface CreateProjectPayload {
  name: string;
  description?: string;
  deadline: string;
  status?: ProjectStatus;
}

export interface ProjectListParams extends BaseListParams {
  status?: ProjectStatus;
}

export interface MemberWorkload {
  userId: string;
  name: string;
  email: string;
  avatar: string | null;
  totalTasks: number;
  completedTasks: number;
  pendingTasks: number;
  overdueTasks: number;
}

export interface ProjectProgress {
  projectId: string;
  projectName: string;
  totalTasks: number;
  completedTasks: number;
  progressPercentage: number;
  overdueTasks: number;
}

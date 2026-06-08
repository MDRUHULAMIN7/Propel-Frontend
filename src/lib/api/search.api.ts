import { apiClient } from './client';
import { ApiResponse } from '@/types/api.types';
import { Project } from '@/types/project.types';
import { Task } from '@/types/task.types';
import { AuthUser } from '@/types/auth.types';

export interface GlobalSearchResult {
  projects: Project[];
  tasks: Task[];
  users: AuthUser[];
  totalResults: number;
}

export const searchApi = {
  global: (query: string) =>
    apiClient.get<ApiResponse<GlobalSearchResult>>('/search', { params: { q: query } }),
};

import { apiClient } from './client';
import {
  CreateProjectPayload,
  MemberWorkload,
  Project,
  ProjectListParams,
  ProjectProgress,
} from '@/types/project.types';
import { ApiResponse } from '@/types/api.types';

export const projectApi = {
  getAll: (params?: ProjectListParams) =>
    apiClient.get<ApiResponse<Project[]>>('/projects', { params }),

  getById: (id: string) =>
    apiClient.get<ApiResponse<Project>>(`/projects/${id}`),

  create: (payload: CreateProjectPayload) =>
    apiClient.post<ApiResponse<Project>>('/projects', payload),

  update: (id: string, payload: Partial<CreateProjectPayload>) =>
    apiClient.patch<ApiResponse<Project>>(`/projects/${id}`, payload),

  delete: (id: string) =>
    apiClient.delete<ApiResponse>(`/projects/${id}`),

  addMember: (projectId: string, memberId: string) =>
    apiClient.post<ApiResponse<Project>>(`/projects/${projectId}/members`, { memberId }),

  removeMember: (projectId: string, memberId: string) =>
    apiClient.delete<ApiResponse<Project>>(`/projects/${projectId}/members/${memberId}`),

  getWorkload: (id: string) =>
    apiClient.get<ApiResponse<MemberWorkload[]>>(`/projects/${id}/workload`),

  getProgress: (id: string) =>
    apiClient.get<ApiResponse<ProjectProgress>>(`/projects/${id}/progress`),
};

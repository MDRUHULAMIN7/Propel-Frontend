import { apiClient } from './client';
import { ApiResponse } from '@/types/api.types';
import {
  CreateTaskPayload,
  Task,
  TaskListParams,
  UpdateTaskStatusPayload,
} from '@/types/task.types';

export const taskApi = {
  getAll: (params?: TaskListParams) =>
    apiClient.get<ApiResponse<Task[]>>('/tasks', { params }),

  getById: (id: string) =>
    apiClient.get<ApiResponse<Task>>(`/tasks/${id}`),

  create: (payload: CreateTaskPayload) =>
    apiClient.post<ApiResponse<Task>>('/tasks', payload),

  update: (id: string, payload: Partial<CreateTaskPayload> & { assignedTo?: string | null; status?: string }) =>
    apiClient.patch<ApiResponse<Task>>(`/tasks/${id}`, payload),

  updateStatus: (id: string, payload: UpdateTaskStatusPayload) =>
    apiClient.patch<ApiResponse<Task>>(`/tasks/${id}/status`, payload),

  delete: (id: string) =>
    apiClient.delete<ApiResponse>(`/tasks/${id}`),

  uploadAttachment: (taskId: string, files: File[]) => {
    const formData = new FormData();
    files.forEach((file) => formData.append('files', file));
    return apiClient.post<ApiResponse<Task>>(`/tasks/${taskId}/attachments`, formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
  },
};

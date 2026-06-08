import { apiClient } from './client';
import { ApiResponse } from '@/types/api.types';
import { Comment, CreateCommentPayload, UpdateCommentPayload } from '@/types/comment.types';

export const commentApi = {
  getByTask: (taskId: string) =>
    apiClient.get<ApiResponse<Comment[]>>('/comments', { params: { taskId } }),

  create: (payload: CreateCommentPayload) =>
    apiClient.post<ApiResponse<Comment>>('/comments', payload),

  update: (id: string, payload: UpdateCommentPayload) =>
    apiClient.patch<ApiResponse<Comment>>(`/comments/${id}`, payload),

  delete: (id: string) =>
    apiClient.delete<ApiResponse>(`/comments/${id}`),
};

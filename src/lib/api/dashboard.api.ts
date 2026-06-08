import { apiClient } from './client';
import { DashboardChartData, DashboardStats } from '@/types/dashboard.types';
import { ApiResponse } from '@/types/api.types';

export const dashboardApi = {
  getStats: () =>
    apiClient.get<ApiResponse<DashboardStats>>('/dashboard/stats'),

  getCharts: () =>
    apiClient.get<ApiResponse<DashboardChartData>>('/dashboard/charts'),

  getMySummary: () =>
    apiClient.get<ApiResponse<DashboardStats>>('/dashboard/my-summary'),
};

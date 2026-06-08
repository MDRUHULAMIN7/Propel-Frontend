export interface ApiResponse<T = null> {
  success: boolean;
  message: string;
  data: T | null;
  meta: PaginationMeta | null;
}

export interface PaginationMeta {
  total: number;
  page: number;
  limit: number;
  totalPages: number;
  unreadCount?: number; // notifications-এ extra field
}

export interface ApiError {
  success: false;
  message: string;
  stack?: string; // dev only
}

// Filters for list endpoints
export interface BaseListParams {
  page?: number;
  limit?: number;
  sortBy?: string;
  search?: string;
}

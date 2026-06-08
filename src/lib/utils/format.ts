import { format, formatDistanceToNow, isAfter } from 'date-fns';

export const formatDate = (date: string | Date): string =>
  format(new Date(date), 'MMM dd, yyyy');

export const formatDateTime = (date: string | Date): string =>
  format(new Date(date), 'MMM dd, yyyy HH:mm');

export const formatRelativeTime = (date: string | Date): string =>
  formatDistanceToNow(new Date(date), { addSuffix: true });

export const isOverdue = (dueDate: string, status: string): boolean =>
  status !== 'Completed' && isAfter(new Date(), new Date(dueDate));

export const formatFileSize = (bytes: number): string => {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
};

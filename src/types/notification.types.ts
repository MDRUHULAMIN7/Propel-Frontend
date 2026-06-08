export type NotificationType =
  | 'task_assigned'
  | 'task_completed'
  | 'task_updated'
  | 'task_overdue'
  | 'project_update'
  | 'comment_added'
  | 'member_added'
  | 'member_removed';

export interface Notification {
  _id: string;
  message: string;
  type: NotificationType;
  isRead: boolean;
  sender: { name: string; avatar: string | null };
  relatedProject: { _id: string; name: string } | null;
  relatedTask: { _id: string; title: string } | null;
  createdAt: string;
}

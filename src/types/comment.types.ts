import { AuthUser } from './auth.types';

export interface Comment {
  _id: string;
  task: string;
  project: string;
  author: AuthUser;
  content: string;
  isEdited: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface CreateCommentPayload {
  taskId: string;
  content: string;
}

export interface UpdateCommentPayload {
  content: string;
}

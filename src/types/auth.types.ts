export interface AuthUser {
  _id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar: string | null;
}

export type UserRole = 'admin' | 'project_manager' | 'team_member';

export interface LoginPayload {
  email: string;
  password: string;
}

export interface RegisterPayload {
  name: string;
  email: string;
  password: string;
  role?: UserRole;
}

export interface DemoLoginPayload {
  role: UserRole;
}

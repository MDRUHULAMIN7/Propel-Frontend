import type { UserRole } from '@/types/auth.types';

export const USER_ROLES = {
  ADMIN: 'admin',
  PROJECT_MANAGER: 'project_manager',
  TEAM_MEMBER: 'team_member',
} as const;

export const USER_ROLE_LABELS: Record<UserRole, string> = {
  admin: 'Admin',
  project_manager: 'Project Manager',
  team_member: 'Team Member',
};

export const USER_ROLE_OPTIONS: { value: UserRole; label: string }[] = [
  { value: USER_ROLES.PROJECT_MANAGER, label: USER_ROLE_LABELS.project_manager },
  { value: USER_ROLES.TEAM_MEMBER, label: USER_ROLE_LABELS.team_member },
];

export const PROJECT_STATUS = {
  ACTIVE: 'Active',
  COMPLETED: 'Completed',
  ON_HOLD: 'On Hold',
} as const;

export const TASK_STATUS = {
  TODO: 'Todo',
  IN_PROGRESS: 'In Progress',
  COMPLETED: 'Completed',
} as const;

export const TASK_PRIORITY = {
  HIGH: 'High',
  MEDIUM: 'Medium',
  LOW: 'Low',
} as const;

export const TASK_STATUS_COLORS = {
  'Todo': 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300',
  'In Progress': 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400',
  'Completed': 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400',
} as const;

export const TASK_PRIORITY_COLORS = {
  'High': 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400',
  'Medium': 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400',
  'Low': 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400',
} as const;

export const DEFAULT_PAGE_SIZE = 10;
export const DEBOUNCE_DELAY = 500; // ms

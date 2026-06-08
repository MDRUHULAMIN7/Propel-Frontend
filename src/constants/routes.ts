export const ROUTES = {
  // Auth
  LOGIN: '/login',
  REGISTER: '/register',

  // Dashboard
  DASHBOARD: '/dashboard',
  PROFILE: '/profile',

  // Projects
  PROJECTS: '/projects',
  PROJECT_DETAIL: (id: string) => `/projects/${id}`,
  PROJECT_TASKS: (id: string) => `/projects/${id}/tasks`,

  // Tasks
  TASKS: '/tasks',

  // Notifications
  NOTIFICATIONS: '/notifications',

  // Search
  SEARCH: '/search',
} as const;

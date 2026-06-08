export interface DashboardStats {
  totalProjects: number;
  activeProjects: number;
  completedProjects: number;
  totalTasks: number;
  completedTasks: number;
  pendingTasks: number;
  overdueTasks: number;
  totalMembers?: number; // Admin only
}

export interface TasksByPriority {
  priority: 'High' | 'Medium' | 'Low';
  count: number;
}

export interface TasksByStatus {
  status: 'Todo' | 'In Progress' | 'Completed';
  count: number;
}

export interface WeeklyActivity {
  date: string;
  count: number;
}

export interface ProjectProgressChart {
  name: string;
  progress: number;
}

export interface DashboardChartData {
  tasksByPriority: TasksByPriority[];
  tasksByStatus: TasksByStatus[];
  projectProgress: ProjectProgressChart[];
  weeklyActivity: WeeklyActivity[];
}

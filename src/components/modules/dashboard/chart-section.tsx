'use client';

import { useQuery } from '@tanstack/react-query';
import { dashboardApi } from '@/lib/api/dashboard.api';
import { dashboardKeys } from '@/lib/query-keys';
import { QueryError } from '@/components/shared/error/query-error';
import { CardSkeleton } from '@/components/shared/skeletons/card-skeleton';
import { PriorityChart } from './priority-chart';
import { StatusChart } from './status-chart';
import { WeeklyActivityChart } from './weekly-activity-chart';
import { ProjectProgressList } from './project-progress-list';

export function ChartSection() {
  const { data, error, isLoading, refetch } = useQuery({
    queryKey: dashboardKeys.charts(),
    queryFn: () => dashboardApi.getCharts().then((r) => r.data.data!),
  });

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <CardSkeleton />
        <CardSkeleton />
        <CardSkeleton />
      </div>
    );
  }

  if (error) return <QueryError error={error} onRetry={refetch} />;
  if (!data) return null;

  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
      <PriorityChart data={data.tasksByPriority} />
      <StatusChart data={data.tasksByStatus} />
      <WeeklyActivityChart data={data.weeklyActivity} />
      <ProjectProgressList data={data.projectProgress} />
    </div>
  );
}

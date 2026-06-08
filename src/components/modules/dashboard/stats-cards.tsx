'use client';

import {
  AlertCircle,
  CheckSquare,
  Clock,
  FolderKanban,
  TrendingUp,
  Users,
} from 'lucide-react';
import { useQuery } from '@tanstack/react-query';
import { dashboardApi } from '@/lib/api/dashboard.api';
import { dashboardKeys } from '@/lib/query-keys';
import { QueryError } from '@/components/shared/error/query-error';
import { StatCard } from './stats-card';

export function StatsCards() {
  const { data, error, refetch } = useQuery({
    queryKey: dashboardKeys.stats(),
    queryFn: () => dashboardApi.getStats().then((r) => r.data.data!),
  });

  if (error) return <QueryError error={error} onRetry={refetch} />;
  if (!data) return null;

  const cards = [
    { label: 'Total Projects', value: data.totalProjects, icon: FolderKanban, color: 'text-blue-500' },
    { label: 'Active Projects', value: data.activeProjects, icon: TrendingUp, color: 'text-emerald-500' },
    { label: 'Total Tasks', value: data.totalTasks, icon: CheckSquare, color: 'text-violet-500' },
    { label: 'Pending Tasks', value: data.pendingTasks, icon: Clock, color: 'text-amber-500' },
    { label: 'Overdue Tasks', value: data.overdueTasks, icon: AlertCircle, color: 'text-rose-500' },
    ...(data.totalMembers !== undefined
      ? [{ label: 'Team Members', value: data.totalMembers, icon: Users, color: 'text-sky-500' }]
      : []),
  ];

  return (
    <div className="grid grid-cols-2 gap-4 lg:grid-cols-5">
      {cards.map((card) => <StatCard key={card.label} {...card} />)}
    </div>
  );
}

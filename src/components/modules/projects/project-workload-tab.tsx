'use client';

import { useQuery } from '@tanstack/react-query';
import { projectApi } from '@/lib/api/project.api';
import { projectKeys } from '@/lib/query-keys';
import { QueryError } from '@/components/shared/error/query-error';
import { DataTable } from '@/components/shared/data-table/data-table';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { MemberWorkload } from '@/types/project.types';

interface ProjectWorkloadTabProps {
  projectId: string;
}

export function ProjectWorkloadTab({ projectId }: ProjectWorkloadTabProps) {
  const { data, error, isLoading, refetch } = useQuery({
    queryKey: projectKeys.workload(projectId),
    queryFn: () => projectApi.getWorkload(projectId).then((r) => r.data.data ?? []),
  });

  if (error) return <QueryError error={error} onRetry={refetch} />;

  return (
    <DataTable<MemberWorkload>
      data={data ?? []}
      isLoading={isLoading}
      emptyTitle="No workload data"
      emptyDescription="No one has been assigned tasks in this project yet."
      columns={[
        {
          header: 'Member',
          cell: (row) => (
            <div className="flex items-center gap-3">
              <Avatar className="h-8 w-8">
                <AvatarImage src={row.avatar ?? undefined} />
                <AvatarFallback className="text-xs">{row.name.slice(0, 2).toUpperCase()}</AvatarFallback>
              </Avatar>
              <div>
                <p className="font-medium">{row.name}</p>
                <p className="text-xs text-muted-foreground">{row.email}</p>
              </div>
            </div>
          ),
        },
        { header: 'Total', cell: (row) => row.totalTasks },
        { header: 'Completed', cell: (row) => row.completedTasks },
        { header: 'Pending', cell: (row) => row.pendingTasks },
        { header: 'Overdue', cell: (row) => row.overdueTasks },
      ]}
    />
  );
}

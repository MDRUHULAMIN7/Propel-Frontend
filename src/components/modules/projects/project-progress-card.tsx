'use client';

import { useQuery } from '@tanstack/react-query';
import { projectApi } from '@/lib/api/project.api';
import { projectKeys } from '@/lib/query-keys';
import { QueryError } from '@/components/shared/error/query-error';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';

interface ProjectProgressCardProps {
  projectId: string;
}

export function ProjectProgressCard({ projectId }: ProjectProgressCardProps) {
  const { data, error, refetch } = useQuery({
    queryKey: projectKeys.progress(projectId),
    queryFn: () => projectApi.getProgress(projectId).then((r) => r.data.data!),
  });

  if (error) return <QueryError error={error} onRetry={refetch} compact />;
  if (!data) return null;

  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="text-sm font-medium">Progress</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-end justify-between">
          <div>
            <p className="text-3xl font-bold tracking-tight">{data.progressPercentage}%</p>
            <p className="text-sm text-muted-foreground">{data.completedTasks} of {data.totalTasks} tasks complete</p>
          </div>
          <div className="text-right text-sm text-muted-foreground">
            <p>Overdue</p>
            <p className="font-medium text-foreground">{data.overdueTasks}</p>
          </div>
        </div>
        <Progress value={data.progressPercentage} />
      </CardContent>
    </Card>
  );
}

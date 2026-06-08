'use client';

import { useQuery } from '@tanstack/react-query';
import { useSearchParams } from 'next/navigation';
import { CheckSquare } from 'lucide-react';

import { taskApi } from '@/lib/api/task.api';
import { taskKeys } from '@/lib/query-keys';
import { SearchInput } from '@/components/shared/search-input/search-input';
import { Pagination } from '@/components/shared/pagination/pagination';
import { QueryError } from '@/components/shared/error/query-error';
import { EmptyState } from '@/components/shared/empty/empty-state';
import { CardSkeletonGrid } from '@/components/shared/skeletons/card-skeleton';
import { TaskCard } from './task-card';
import { TaskFilters } from './task-filters';
import { CreateTaskButton } from './create-task-dialog';

export function TaskBoard() {
  const searchParams = useSearchParams();
  const params = Object.fromEntries(searchParams.entries());

  const { data, error, isLoading, refetch } = useQuery({
    queryKey: taskKeys.list(params),
    queryFn: () => taskApi.getAll(params as any).then((r) => r.data),
  });

  if (error) return <QueryError error={error} onRetry={refetch} />;
  if (isLoading) return <CardSkeletonGrid count={6} />;

  const tasks = data?.data ?? [];
  const meta = data?.meta;

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <SearchInput placeholder="Search tasks..." className="lg:w-80" />
        <CreateTaskButton />
      </div>

      <TaskFilters />

      {tasks.length === 0 ? (
        <EmptyState
          icon={CheckSquare}
          title="No tasks found"
          description="Try a different filter or create a new task."
        />
      ) : (
        <>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
            {tasks.map((task) => (
              <TaskCard key={task._id} task={task} />
            ))}
          </div>
          {meta && <Pagination meta={meta} />}
        </>
      )}
    </div>
  );
}

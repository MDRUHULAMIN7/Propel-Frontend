'use client';

import { useQuery } from '@tanstack/react-query';
import { useUrlParams } from '@/lib/hooks/use-url-params';
import { projectApi } from '@/lib/api/project.api';
import { projectKeys } from '@/lib/query-keys';
import { TASK_PRIORITY, TASK_STATUS } from '@/constants/app.constants';
import { Button } from '@/components/ui/button';

const STATUS_OPTIONS = ['All', ...Object.values(TASK_STATUS)];
const PRIORITY_OPTIONS = ['All', ...Object.values(TASK_PRIORITY)];

export function TaskFilters() {
  const { getParam, setParam, setParams } = useUrlParams();
  const { data } = useQuery({
    queryKey: projectKeys.list({ limit: 100, scope: 'task-options' }),
    queryFn: () => projectApi.getAll({ limit: 100 }).then((r) => r.data.data ?? []),
  });

  const currentStatus = getParam('status') ?? 'All';
  const currentPriority = getParam('priority') ?? 'All';
  const currentProjectId = getParam('projectId') ?? 'All';
  const currentOverdue = getParam('overdue') ?? 'All';

  return (
    <div className="flex flex-wrap items-center gap-2">
      <select
        value={currentStatus}
        onChange={(e) => setParam('status', e.target.value === 'All' ? null : e.target.value)}
        className="h-8 rounded-lg border border-input bg-transparent px-3 text-sm outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
      >
        {STATUS_OPTIONS.map((status) => (
          <option key={status} value={status}>{status}</option>
        ))}
      </select>

      <select
        value={currentPriority}
        onChange={(e) => setParam('priority', e.target.value === 'All' ? null : e.target.value)}
        className="h-8 rounded-lg border border-input bg-transparent px-3 text-sm outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
      >
        {PRIORITY_OPTIONS.map((priority) => (
          <option key={priority} value={priority}>{priority}</option>
        ))}
      </select>

      <select
        value={currentProjectId}
        onChange={(e) => setParam('projectId', e.target.value === 'All' ? null : e.target.value)}
        className="h-8 max-w-[220px] rounded-lg border border-input bg-transparent px-3 text-sm outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
      >
        <option value="All">All projects</option>
        {data?.map((project) => (
          <option key={project._id} value={project._id}>
            {project.name}
          </option>
        ))}
      </select>

      <select
        value={currentOverdue}
        onChange={(e) => setParam('overdue', e.target.value === 'All' ? null : e.target.value)}
        className="h-8 rounded-lg border border-input bg-transparent px-3 text-sm outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
      >
        <option value="All">All deadlines</option>
        <option value="true">Overdue</option>
        <option value="false">Upcoming</option>
      </select>

      {(currentStatus !== 'All' || currentPriority !== 'All' || currentProjectId !== 'All' || currentOverdue !== 'All') && (
        <Button
          variant="outline"
          size="sm"
          onClick={() => setParams({
            status: null,
            priority: null,
            projectId: null,
            overdue: null,
          })}
        >
          Clear
        </Button>
      )}
    </div>
  );
}

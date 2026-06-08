'use client';

import { useState } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';

import { taskApi } from '@/lib/api/task.api';
import { taskKeys } from '@/lib/query-keys';
import { TASK_STATUS } from '@/constants/app.constants';
import { Button } from '@/components/ui/button';

const STATUS_OPTIONS = Object.values(TASK_STATUS);

export function TaskStatusEditor({ taskId, currentStatus }: { taskId: string; currentStatus: string }) {
  const [status, setStatus] = useState(currentStatus);
  const queryClient = useQueryClient();

  const { mutate: updateStatus, isPending } = useMutation({
    mutationFn: (nextStatus: string) => taskApi.updateStatus(taskId, { status: nextStatus as any }),
    onSuccess: ({ data }) => {
      toast.success(data.message);
      queryClient.invalidateQueries({ queryKey: taskKeys.all });
    },
    onError: (error: any) => toast.error(error?.response?.data?.message || error?.message || 'Failed to update task status'),
  });

  return (
    <div className="flex items-center gap-2">
      <select
        value={status}
        onChange={(e) => setStatus(e.target.value)}
        className="h-8 rounded-lg border border-input bg-transparent px-2 text-sm outline-none"
      >
        {STATUS_OPTIONS.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
      <Button size="sm" variant="outline" disabled={isPending || status === currentStatus} onClick={() => updateStatus(status)}>
        Update
      </Button>
    </div>
  );
}

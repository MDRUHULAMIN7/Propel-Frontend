'use client';

import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useState } from 'react';
import { toast } from 'sonner';
import { Trash2, MessageSquare, Paperclip } from 'lucide-react';

import { Task } from '@/types/task.types';
import { useAuthStore } from '@/lib/store/auth.store';
import { taskApi } from '@/lib/api/task.api';
import { taskKeys } from '@/lib/query-keys';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { TaskPriorityBadge } from '@/components/shared/status-badge/task-priority-badge';
import { TaskStatusBadge } from '@/components/shared/status-badge/task-status-badge';
import { formatDate } from '@/lib/utils/format';
import { ConfirmDialog } from '@/components/shared/confirm-dialog/confirm-dialog';
import { TaskStatusEditor } from './task-status-editor';
import { TaskComments } from './task-comments';
import { TaskAttachments } from './task-attachments';

export function TaskCard({ task }: { task: Task }) {
  const user = useAuthStore((s) => s.user);
  const queryClient = useQueryClient();
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [showComments, setShowComments] = useState(false);
  const [showAttachments, setShowAttachments] = useState(false);
  const canManage = user?.role === 'admin' || user?.role === 'project_manager';
  const canEditStatus =
    user?.role === 'project_manager' || (user?.role === 'team_member' && task.assignedTo?._id === user._id);

  const { mutate: deleteTask, isPending } = useMutation({
    mutationFn: () => taskApi.delete(task._id),
    onSuccess: ({ data }) => {
      toast.success(data.message);
      queryClient.invalidateQueries({ queryKey: taskKeys.all });
      setDeleteOpen(false);
    },
    onError: (error: any) => toast.error(error?.response?.data?.message || error?.message || 'Failed to delete task'),
  });

  return (
    <Card className="h-full">
      <CardHeader className="pb-2">
        <div className="flex items-start justify-between gap-3">
          <div className="space-y-1">
            <h3 className="font-semibold">{task.title}</h3>
            <p className="text-xs text-muted-foreground">{task.project.name}</p>
          </div>
          <TaskStatusBadge status={task.status} />
        </div>
      </CardHeader>

      <CardContent className="space-y-3">
        {task.description && (
          <p className="line-clamp-3 text-sm text-muted-foreground">{task.description}</p>
        )}

        <div className="flex flex-wrap items-center gap-2">
          <TaskPriorityBadge priority={task.priority} />
          <span className="text-xs text-muted-foreground">Due {formatDate(task.dueDate)}</span>
        </div>

        <div className="text-sm">
          <p className="text-muted-foreground">Assigned to</p>
          <p className="font-medium">
            {task.assignedTo?.name ?? 'Unassigned'}
          </p>
        </div>

        {canEditStatus && (
          <TaskStatusEditor taskId={task._id} currentStatus={task.status} />
        )}

        {/* Toggle buttons for comments & attachments */}
        <div className="flex items-center gap-2 border-t pt-2">
          <Button
            variant={showComments ? 'secondary' : 'ghost'}
            size="sm"
            className="h-7 text-xs"
            onClick={() => setShowComments(!showComments)}
          >
            <MessageSquare className="mr-1 h-3 w-3" />
            Comments
          </Button>
          <Button
            variant={showAttachments ? 'secondary' : 'ghost'}
            size="sm"
            className="h-7 text-xs"
            onClick={() => setShowAttachments(!showAttachments)}
          >
            <Paperclip className="mr-1 h-3 w-3" />
            Files {task.attachments?.length > 0 && `(${task.attachments.length})`}
          </Button>
        </div>

        {showAttachments && (
          <TaskAttachments
            taskId={task._id}
            attachments={task.attachments ?? []}
            canUpload={canManage || canEditStatus}
          />
        )}

        {showComments && <TaskComments taskId={task._id} />}
      </CardContent>

      {canManage && (
        <CardFooter className="justify-end">
          <Button variant="outline" size="sm" className="text-destructive hover:text-destructive" onClick={() => setDeleteOpen(true)}>
            <Trash2 className="mr-2 h-4 w-4" />
            Delete
          </Button>
        </CardFooter>
      )}

      <ConfirmDialog
        open={deleteOpen}
        onOpenChange={setDeleteOpen}
        title="Delete task?"
        description="This will remove the task and related comments."
        onConfirm={() => deleteTask()}
        isLoading={isPending}
      />
    </Card>
  );
}


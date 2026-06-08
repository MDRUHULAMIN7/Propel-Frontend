'use client';

import Link from 'next/link';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useState } from 'react';
import { toast } from 'sonner';
import { CheckCheck, Trash2 } from 'lucide-react';

import { notificationApi } from '@/lib/api/notification.api';
import { notificationKeys } from '@/lib/query-keys';
import { QueryError } from '@/components/shared/error/query-error';
import { EmptyState } from '@/components/shared/empty/empty-state';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { formatRelativeTime } from '@/lib/utils/format';
import { ConfirmDialog } from '@/components/shared/confirm-dialog/confirm-dialog';
import { ROUTES } from '@/constants/routes';

export function NotificationList() {
  const queryClient = useQueryClient();
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const { data, error, isLoading, refetch } = useQuery({
    queryKey: notificationKeys.list({}),
    queryFn: () => notificationApi.getAll().then((r) => r.data),
  });

  const { mutate: markAllRead, isPending: markAllPending } = useMutation({
    mutationFn: notificationApi.markAllAsRead,
    onSuccess: ({ data }) => {
      toast.success(data.message);
      queryClient.invalidateQueries({ queryKey: notificationKeys.all });
    },
    onError: (err) => toast.error(err instanceof Error ? err.message : 'Failed to mark as read'),
  });

  const { mutate: markAsRead } = useMutation({
    mutationFn: (id: string) => notificationApi.markAsRead(id),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: notificationKeys.all }),
  });

  const { mutate: deleteNotification, isPending: deletePending } = useMutation({
    mutationFn: (id: string) => notificationApi.delete(id),
    onSuccess: ({ data }) => {
      toast.success(data.message);
      queryClient.invalidateQueries({ queryKey: notificationKeys.all });
      setDeleteId(null);
    },
    onError: (err) => toast.error(err instanceof Error ? err.message : 'Failed to delete notification'),
  });

  if (error) return <QueryError error={error} onRetry={refetch} />;
  if (isLoading) return <div className="text-sm text-muted-foreground">Loading notifications...</div>;

  const notifications = data?.data ?? [];
  const unreadCount = (data?.meta as { unreadCount?: number } | undefined)?.unreadCount ?? 0;

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold">Notifications</h2>
          <p className="text-sm text-muted-foreground">{unreadCount} unread</p>
        </div>
        <Button variant="outline" size="sm" onClick={() => markAllRead()} disabled={markAllPending || unreadCount === 0}>
          <CheckCheck className="mr-2 h-4 w-4" />
          Mark all read
        </Button>
      </div>

      {notifications.length === 0 ? (
        <EmptyState
          icon={CheckCheck}
          title="You're all caught up"
          description="New notifications will appear here."
        />
      ) : (
        <div className="space-y-3">
          {notifications.map((notification) => (
            <Card key={notification._id} className={!notification.isRead ? 'border-primary/30 bg-primary/5' : ''}>
              <CardContent className="flex items-start gap-4 p-4">
                <Avatar className="h-10 w-10">
                  <AvatarImage src={notification.sender.avatar ?? undefined} />
                  <AvatarFallback>{notification.sender.name.slice(0, 2).toUpperCase()}</AvatarFallback>
                </Avatar>
                <div className="min-w-0 flex-1 space-y-1">
                  <p className="text-sm">{notification.message}</p>
                  <p className="text-xs text-muted-foreground">{formatRelativeTime(notification.createdAt)}</p>
                  <div className="flex flex-wrap gap-2 text-xs">
                    {notification.relatedProject && (
                      <Link href={ROUTES.PROJECT_DETAIL(notification.relatedProject._id)} className="rounded-full bg-muted px-2 py-0.5">
                        {notification.relatedProject.name}
                      </Link>
                    )}
                    {notification.relatedTask && (
                      <span className="rounded-full bg-muted px-2 py-0.5">{notification.relatedTask.title}</span>
                    )}
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  {!notification.isRead && (
                    <Button variant="outline" size="sm" onClick={() => markAsRead(notification._id)}>
                      Mark read
                    </Button>
                  )}
                  <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive" onClick={() => setDeleteId(notification._id)}>
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      <ConfirmDialog
        open={!!deleteId}
        onOpenChange={(open) => !open && setDeleteId(null)}
        title="Delete notification?"
        description="This notification will be removed from your inbox."
        onConfirm={() => deleteId && deleteNotification(deleteId)}
        isLoading={deletePending}
      />
    </div>
  );
}

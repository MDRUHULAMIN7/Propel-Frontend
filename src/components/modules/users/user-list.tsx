'use client';

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useState } from 'react';
import { toast } from 'sonner';
import { Trash2, Shield, Briefcase, User, Loader2 } from 'lucide-react';

import { AuthUser, UserRole } from '@/types/auth.types';
import { useAuthStore } from '@/lib/store/auth.store';
import { userApi } from '@/lib/api/user.api';
import { USER_ROLE_LABELS } from '@/constants/app.constants';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { ConfirmDialog } from '@/components/shared/confirm-dialog/confirm-dialog';

const ROLE_OPTIONS: { value: UserRole; label: string; icon: React.ReactNode }[] = [
  { value: 'admin', label: 'Admin', icon: <Shield className="h-3 w-3" /> },
  { value: 'project_manager', label: 'PM', icon: <Briefcase className="h-3 w-3" /> },
  { value: 'team_member', label: 'Member', icon: <User className="h-3 w-3" /> },
];

function RoleBadge({ role }: { role: UserRole }) {
  const variant = role === 'admin' ? 'default' : role === 'project_manager' ? 'secondary' : 'outline';
  return <Badge variant={variant} className="text-[10px]">{USER_ROLE_LABELS[role]}</Badge>;
}

export function UserList() {
  const currentUser = useAuthStore((s) => s.user);
  const queryClient = useQueryClient();
  const [deleteTarget, setDeleteTarget] = useState<AuthUser | null>(null);

  const queryKey = ['users'];

  const { data, isLoading } = useQuery({
    queryKey,
    queryFn: () => userApi.getAll().then((r) => r.data.data),
  });

  const { mutate: updateRole, isPending: isUpdating, variables: updatingVars } = useMutation({
    mutationFn: ({ id, role }: { id: string; role: UserRole }) => userApi.updateRole(id, role),
    onSuccess: ({ data: res }) => {
      toast.success(res.message || 'Role updated');
      queryClient.invalidateQueries({ queryKey });
    },
    onError: (err: any) => toast.error(err?.response?.data?.message || 'Failed to update role'),
  });

  const { mutate: deleteUser, isPending: isDeleting } = useMutation({
    mutationFn: (id: string) => userApi.delete(id),
    onSuccess: ({ data: res }) => {
      toast.success(res.message || 'User deleted');
      setDeleteTarget(null);
      queryClient.invalidateQueries({ queryKey });
    },
    onError: (err: any) => toast.error(err?.response?.data?.message || 'Failed to delete user'),
  });

  const users = data ?? [];

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
      </div>
    );
  }

  return (
    <>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {users.map((u) => (
          <Card key={u._id} className="relative">
            <CardContent className="flex items-start gap-3 p-4">
              <Avatar className="h-10 w-10 shrink-0">
                <AvatarImage src={u.avatar ?? undefined} />
                <AvatarFallback className="text-sm font-bold">
                  {u.name.slice(0, 2).toUpperCase()}
                </AvatarFallback>
              </Avatar>

              <div className="min-w-0 flex-1 space-y-1.5">
                <div>
                  <p className="font-medium leading-none">{u.name}</p>
                  <p className="truncate text-xs text-muted-foreground">{u.email}</p>
                </div>

                <div className="flex items-center gap-1.5">
                  <RoleBadge role={u.role} />
                </div>

                {/* Role change buttons (don't show for self) */}
                {currentUser?._id !== u._id && (
                  <div className="flex flex-wrap items-center gap-1 pt-1">
                    {ROLE_OPTIONS.map((opt) => (
                      <Button
                        key={opt.value}
                        variant={u.role === opt.value ? 'default' : 'outline'}
                        size="sm"
                        className="h-6 px-2 text-[10px]"
                        disabled={u.role === opt.value || (isUpdating && updatingVars?.id === u._id)}
                        onClick={() => updateRole({ id: u._id, role: opt.value })}
                      >
                        {isUpdating && updatingVars?.id === u._id && updatingVars?.role === opt.value ? (
                          <Loader2 className="mr-1 h-2.5 w-2.5 animate-spin" />
                        ) : (
                          <span className="mr-1">{opt.icon}</span>
                        )}
                        {opt.label}
                      </Button>
                    ))}
                  </div>
                )}
              </div>

              {/* Delete button (don't show for self) */}
              {currentUser?._id !== u._id && (
                <Button
                  variant="ghost"
                  size="icon"
                  className="absolute right-2 top-2 h-7 w-7 text-muted-foreground hover:text-destructive"
                  onClick={() => setDeleteTarget(u)}
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </Button>
              )}
            </CardContent>
          </Card>
        ))}
      </div>

      <ConfirmDialog
        open={!!deleteTarget}
        onOpenChange={(open) => !open && setDeleteTarget(null)}
        title={`Delete ${deleteTarget?.name}?`}
        description="This action cannot be undone. All tasks assigned to this user will become unassigned."
        onConfirm={() => deleteTarget && deleteUser(deleteTarget._id)}
        isLoading={isDeleting}
      />
    </>
  );
}

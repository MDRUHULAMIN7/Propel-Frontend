'use client';

import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import { Trash2 } from 'lucide-react';

import { Project } from '@/types/project.types';
import { projectApi } from '@/lib/api/project.api';
import { projectKeys } from '@/lib/query-keys';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { ConfirmDialog } from '@/components/shared/confirm-dialog/confirm-dialog';
import { AddMemberDialog } from './add-member-dialog';
import { useAuthStore } from '@/lib/store/auth.store';

interface ProjectMembersTabProps {
  project: Project;
}

export function ProjectMembersTab({ project }: ProjectMembersTabProps) {
  const router = useRouter();
  const queryClient = useQueryClient();
  const [memberToRemove, setMemberToRemove] = useState<string | null>(null);
  const user = useAuthStore((state) => state.user);
  const canManageMembers = !!user && (user.role === 'admin' || user.role === 'project_manager');

  const { mutate: removeMember, isPending } = useMutation({
    mutationFn: (memberId: string) => projectApi.removeMember(project._id, memberId),
    onSuccess: ({ data }) => {
      toast.success(data.message);
      queryClient.invalidateQueries({ queryKey: projectKeys.all });
      queryClient.invalidateQueries({ queryKey: projectKeys.workload(project._id) });
      router.refresh();
      setMemberToRemove(null);
    },
    onError: (error) => toast.error(error instanceof Error ? error.message : 'Failed to remove member'),
  });

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold">Members</h2>
          <p className="text-sm text-muted-foreground">Manage who has access to this project.</p>
        </div>
        {canManageMembers && (
          <AddMemberDialog
            projectId={project._id}
            onAdded={() => {
              queryClient.invalidateQueries({ queryKey: projectKeys.all });
              queryClient.invalidateQueries({ queryKey: projectKeys.workload(project._id) });
              router.refresh();
            }}
          />
        )}
      </div>

      <div className="space-y-3">
        {project.members.map((member) => (
          <div key={member._id} className="flex items-center justify-between rounded-xl border p-4">
            <div className="flex items-center gap-3">
              <Avatar className="h-10 w-10">
                <AvatarImage src={member.avatar ?? undefined} />
                <AvatarFallback>{member.name.slice(0, 2).toUpperCase()}</AvatarFallback>
              </Avatar>
              <div>
                <p className="font-medium">{member.name}</p>
                <p className="text-sm text-muted-foreground">{member.email}</p>
              </div>
            </div>
            {canManageMembers && member._id !== project.owner._id && (
              <Button variant="outline" size="sm" onClick={() => setMemberToRemove(member._id)}>
                <Trash2 className="mr-2 h-4 w-4" />
                Remove
              </Button>
            )}
          </div>
        ))}
      </div>

      {canManageMembers && (
        <ConfirmDialog
          open={!!memberToRemove}
          onOpenChange={(open) => !open && setMemberToRemove(null)}
          title="Remove member?"
          description="This will remove the member from the project."
          onConfirm={() => memberToRemove && removeMember(memberToRemove)}
          isLoading={isPending}
        />
      )}
    </div>
  );
}

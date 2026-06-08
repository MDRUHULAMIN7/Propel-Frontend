'use client';

import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { CalendarDays, Users, Trash2 } from 'lucide-react';
import { toast } from 'sonner';

import { Project } from '@/types/project.types';
import { projectApi } from '@/lib/api/project.api';
import { projectKeys } from '@/lib/query-keys';
import { ROUTES } from '@/constants/routes';
import { formatDate } from '@/lib/utils/format';
import { ProjectStatusBadge } from '@/components/shared/status-badge/project-status-badge';
import { ConfirmDialog } from '@/components/shared/confirm-dialog/confirm-dialog';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { EditProjectDialog } from './edit-project-dialog';
import { useAuthStore } from '@/lib/store/auth.store';

interface ProjectDetailHeaderProps {
  project: Project;
}

export function ProjectDetailHeader({ project }: ProjectDetailHeaderProps) {
  const router = useRouter();
  const queryClient = useQueryClient();
  const user = useAuthStore((state) => state.user);
  const canManageProject =
    !!user && (user.role === 'admin' || user.role === 'project_manager');
  const { mutate: deleteProject, isPending } = useMutation({
    mutationFn: () => projectApi.delete(project._id),
    onSuccess: ({ data }) => {
      toast.success(data.message);
      queryClient.invalidateQueries({ queryKey: projectKeys.all });
      router.push(ROUTES.PROJECTS);
    },
    onError: (error) => toast.error(error instanceof Error ? error.message : 'Failed to delete project'),
  });

  return (
    <Card>
      <CardContent className="space-y-5 p-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <ProjectStatusBadge status={project.status} />
              <span className="text-sm text-muted-foreground">Project details</span>
            </div>
          <div>
            <h1 className="text-3xl font-bold tracking-tight">{project.name}</h1>
            {project.description && (
              <p className="mt-2 max-w-3xl text-sm text-muted-foreground">{project.description}</p>
            )}
            </div>
          </div>

          {canManageProject && (
            <div className="flex items-center gap-2">
              <EditProjectDialog project={project} />
              <DeleteProjectButton onDelete={() => deleteProject()} isLoading={isPending} />
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          <InfoRow icon={CalendarDays} label="Deadline" value={formatDate(project.deadline)} />
          <InfoRow icon={Users} label="Members" value={`${project.members.length}`} />
          <InfoRow icon={Users} label="Owner" value={project.owner.name} />
        </div>
      </CardContent>
    </Card>
  );
}

function InfoRow({ icon: Icon, label, value }: { icon: React.ElementType; label: string; value: string }) {
  return (
    <div className="rounded-xl border bg-muted/20 p-4">
      <div className="flex items-center gap-2 text-sm text-muted-foreground">
        <Icon className="h-4 w-4" />
        <span>{label}</span>
      </div>
      <p className="mt-2 font-medium">{value}</p>
    </div>
  );
}

function DeleteProjectButton({
  onDelete,
  isLoading,
}: {
  onDelete: () => void;
  isLoading: boolean;
}) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button variant="outline" size="sm" className="text-destructive hover:text-destructive" onClick={() => setOpen(true)}>
        <Trash2 className="mr-2 h-4 w-4" />
        Delete
      </Button>
      <ConfirmDialog
        open={open}
        onOpenChange={setOpen}
        title="Delete project?"
        description="This will remove the project and its tasks permanently."
        onConfirm={onDelete}
        isLoading={isLoading}
      />
    </>
  );
}

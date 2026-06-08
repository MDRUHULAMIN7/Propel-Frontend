'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { Plus } from 'lucide-react';

import { Modal } from '@/components/shared/modal/modal';
import { Button } from '@/components/ui/button';
import { projectApi } from '@/lib/api/project.api';
import { projectKeys } from '@/lib/query-keys';
import { createProjectSchema, CreateProjectFormValues } from '@/lib/validations/project.validation';
import { ProjectFormFields } from './project-form-fields';
import { useAuthStore } from '@/lib/store/auth.store';

export function CreateProjectButton() {
  const [open, setOpen] = useState(false);
  const queryClient = useQueryClient();
  const user = useAuthStore((s) => s.user);

  const form = useForm<CreateProjectFormValues>({
    resolver: zodResolver(createProjectSchema),
    defaultValues: {
      name: '',
      description: '',
      deadline: '',
      status: 'Active',
    },
  });

  const { mutate: createProject, isPending } = useMutation({
    mutationFn: (values: CreateProjectFormValues) => projectApi.create(values),
    onSuccess: ({ data }) => {
      toast.success(data.message);
      queryClient.invalidateQueries({ queryKey: projectKeys.all });
      setOpen(false);
      form.reset();
    },
    onError: (error) => toast.error(error instanceof Error ? error.message : 'Failed to create project'),
  });

  const canCreate = user?.role !== 'team_member';

  if (!canCreate) {
    return null;
  }

  return (
    <>
      <Button onClick={() => setOpen(true)}>
        <Plus className="mr-2 h-4 w-4" />
        New Project
      </Button>

      <Modal
        open={open}
        onOpenChange={setOpen}
        title="Create project"
        description="Add a new project and define its scope."
        footer={(
          <>
            <Button variant="outline" onClick={() => setOpen(false)}>Cancel</Button>
            <Button onClick={form.handleSubmit((values) => createProject(values))} disabled={isPending}>
              {isPending ? 'Creating...' : 'Create project'}
            </Button>
          </>
        )}
      >
        <ProjectFormFields form={form} />
      </Modal>
    </>
  );
}

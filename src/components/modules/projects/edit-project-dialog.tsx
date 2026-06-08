'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { Pencil } from 'lucide-react';
import { toast } from 'sonner';

import { Modal } from '@/components/shared/modal/modal';
import { Button } from '@/components/ui/button';
import { projectApi } from '@/lib/api/project.api';
import { projectKeys } from '@/lib/query-keys';
import { Project } from '@/types/project.types';
import { CreateProjectFormValues, createProjectSchema } from '@/lib/validations/project.validation';
import { ProjectFormFields } from './project-form-fields';

interface EditProjectDialogProps {
  project: Project;
}

export function EditProjectDialog({ project }: EditProjectDialogProps) {
  const [open, setOpen] = useState(false);
  const router = useRouter();
  const queryClient = useQueryClient();

  const form = useForm<CreateProjectFormValues>({
    resolver: zodResolver(createProjectSchema),
    defaultValues: {
      name: project.name,
      description: project.description ?? '',
      deadline: project.deadline.slice(0, 10),
      status: project.status,
    },
  });

  const { mutate: updateProject, isPending } = useMutation({
    mutationFn: (values: CreateProjectFormValues) => projectApi.update(project._id, values),
    onSuccess: ({ data }) => {
      toast.success(data.message);
      queryClient.invalidateQueries({ queryKey: projectKeys.all });
      queryClient.invalidateQueries({ queryKey: projectKeys.detail(project._id) });
      setOpen(false);
      router.refresh();
    },
    onError: (error) => toast.error(error instanceof Error ? error.message : 'Failed to update project'),
  });

  return (
    <>
      <Button variant="outline" size="sm" onClick={() => setOpen(true)}>
        <Pencil className="mr-2 h-4 w-4" />
        Edit
      </Button>

      <Modal
        open={open}
        onOpenChange={setOpen}
        title="Edit project"
        description={project.name}
        footer={(
          <>
            <Button variant="outline" onClick={() => setOpen(false)}>Cancel</Button>
            <Button onClick={form.handleSubmit((values) => updateProject(values))} disabled={isPending}>
              {isPending ? 'Saving...' : 'Save changes'}
            </Button>
          </>
        )}
      >
        <ProjectFormFields form={form} />
      </Modal>
    </>
  );
}

'use client';

import { useEffect, useMemo, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { Plus } from 'lucide-react';
import { toast } from 'sonner';

import { Modal } from '@/components/shared/modal/modal';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { projectApi } from '@/lib/api/project.api';
import { taskApi } from '@/lib/api/task.api';
import { taskKeys, projectKeys } from '@/lib/query-keys';
import { createTaskSchema, CreateTaskFormValues } from '@/lib/validations/task.validation';
import { TASK_PRIORITY } from '@/constants/app.constants';
import { useAuthStore } from '@/lib/store/auth.store';
import { Project } from '@/types/project.types';

export function CreateTaskButton() {
  const user = useAuthStore((s) => s.user);
  const canCreate = user?.role === 'admin' || user?.role === 'project_manager';
  const [open, setOpen] = useState(false);
  const queryClient = useQueryClient();

  const form = useForm<CreateTaskFormValues>({
    resolver: zodResolver(createTaskSchema),
    defaultValues: {
      title: '',
      description: '',
      project: '',
      assignedTo: '',
      dueDate: '',
      priority: TASK_PRIORITY.MEDIUM,
    },
  });

  const projectId = form.watch('project');

  const { data: projects } = useQuery({
    queryKey: projectKeys.list({ limit: 100, scope: 'task-options' }),
    queryFn: () => projectApi.getAll({ limit: 100 }).then((r) => r.data.data ?? []),
  });

  const { data: selectedProject } = useQuery({
    queryKey: projectKeys.detail(projectId || 'none'),
    queryFn: () => projectApi.getById(projectId).then((r) => r.data.data ?? null),
    enabled: !!projectId,
  });

  const members = selectedProject?.members ?? [];

  useEffect(() => {
    form.setValue('assignedTo', '');
  }, [projectId]); // eslint-disable-line react-hooks/exhaustive-deps

  const { mutate: createTask, isPending } = useMutation({
    mutationFn: (values: CreateTaskFormValues) => taskApi.create(values as any),
    onSuccess: ({ data }) => {
      toast.success(data.message);
      queryClient.invalidateQueries({ queryKey: taskKeys.all });
      queryClient.invalidateQueries({ queryKey: projectKeys.all });
      setOpen(false);
      form.reset();
    },
    onError: (error) => toast.error(error instanceof Error ? error.message : 'Failed to create task'),
  });

  if (!canCreate) return null;

  return (
    <>
      <Button onClick={() => setOpen(true)}>
        <Plus className="mr-2 h-4 w-4" />
        New Task
      </Button>

      <Modal
        open={open}
        onOpenChange={setOpen}
        title="Create task"
        description="Add a task to a project and optionally assign it to a member."
        footer={(
          <>
            <Button variant="outline" onClick={() => setOpen(false)}>Cancel</Button>
            <Button onClick={form.handleSubmit((values) => createTask(values))} disabled={isPending}>
              {isPending ? 'Creating...' : 'Create task'}
            </Button>
          </>
        )}
      >
        <div className="space-y-4">
          <Field label="Title">
            <Input {...form.register('title')} placeholder="Setup API" />
          </Field>

          <Field label="Description">
            <textarea
              {...form.register('description')}
              rows={4}
              className="min-h-24 w-full rounded-lg border border-input bg-transparent px-3 py-2 text-sm outline-none"
              placeholder="Task details"
            />
          </Field>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Field label="Project">
              <select {...form.register('project')} className="h-8 w-full rounded-lg border border-input bg-transparent px-3 text-sm outline-none">
                <option value="">Select project</option>
                {projects?.map((project) => (
                  <option key={project._id} value={project._id}>{project.name}</option>
                ))}
              </select>
            </Field>

            <Field label="Priority">
              <select {...form.register('priority')} className="h-8 w-full rounded-lg border border-input bg-transparent px-3 text-sm outline-none">
                <option value={TASK_PRIORITY.HIGH}>High</option>
                <option value={TASK_PRIORITY.MEDIUM}>Medium</option>
                <option value={TASK_PRIORITY.LOW}>Low</option>
              </select>
            </Field>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Field label="Assigned Member">
              <select {...form.register('assignedTo')} className="h-8 w-full rounded-lg border border-input bg-transparent px-3 text-sm outline-none" disabled={!members.length}>
                <option value="">Unassigned</option>
                {members.map((member) => (
                  <option key={member._id} value={member._id}>{member.name}</option>
                ))}
              </select>
            </Field>

            <Field label="Due date">
              <Input type="date" {...form.register('dueDate')} />
            </Field>
          </div>

          {!projectId && (
            <p className="text-xs text-muted-foreground">Select a project first to load assignees.</p>
          )}
        </div>
      </Modal>
    </>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="space-y-1.5">
      <span className="text-sm font-medium">{label}</span>
      {children}
    </label>
  );
}

import { Metadata } from 'next';
import { PageHeader } from '@/components/shared/page-header/page-header';
import { Suspense } from 'react';
import { CardSkeletonGrid } from '@/components/shared/skeletons/card-skeleton';
import { TaskBoard } from '@/components/modules/tasks/task-board';

export const metadata: Metadata = { title: 'My Tasks' };

export default function TasksPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Tasks"
        description="Create, filter, and update tasks across projects."
      />
      <Suspense fallback={<CardSkeletonGrid count={6} />}>
        <TaskBoard />
      </Suspense>
    </div>
  );
}

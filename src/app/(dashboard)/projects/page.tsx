import { Suspense } from 'react';
import { Metadata } from 'next';
import { QueryClient, HydrationBoundary, dehydrate } from '@tanstack/react-query';
import { projectApi } from '@/lib/api/project.api';
import { projectKeys } from '@/lib/query-keys';
import { PageHeader } from '@/components/shared/page-header/page-header';
import { ProjectList } from '@/components/modules/projects/project-list';
import { CardSkeletonGrid } from '@/components/shared/skeletons/card-skeleton';
import { CreateProjectButton } from '@/components/modules/projects/create-project-dialog';

export const metadata: Metadata = { title: 'Projects' };
export const dynamic = 'force-dynamic';

interface ProjectsPageProps {
  searchParams: Promise<Record<string, string>>;
}

export default async function ProjectsPage({ searchParams }: ProjectsPageProps) {
  const params = await searchParams;
  const queryClient = new QueryClient();

  try {
    await queryClient.prefetchQuery({
      queryKey: projectKeys.list(params),
      queryFn: () => projectApi.getAll(params as any).then((r) => r.data),
    });
  } catch (error) {
    const status = (error as { response?: { status?: number } })?.response?.status;
    if (status !== 403) {
      throw error;
    }
  }

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <div className="space-y-6">
        <PageHeader
          title="Projects"
          description="Create, track, and manage your project portfolio."
          actions={<CreateProjectButton />}
        />

        <Suspense fallback={<CardSkeletonGrid count={6} />}>
          <ProjectList />
        </Suspense>
      </div>
    </HydrationBoundary>
  );
}

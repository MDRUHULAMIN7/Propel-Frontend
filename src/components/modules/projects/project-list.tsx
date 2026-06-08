'use client';

import { useQuery } from '@tanstack/react-query';
import { useSearchParams } from 'next/navigation';
import { FolderKanban } from 'lucide-react';

import { projectApi } from '@/lib/api/project.api';
import { projectKeys } from '@/lib/query-keys';
import { ProjectCard } from './project-card';
import { ProjectFilters } from './project-filters';
import { SearchInput } from '@/components/shared/search-input/search-input';
import { Pagination } from '@/components/shared/pagination/pagination';
import { QueryError } from '@/components/shared/error/query-error';
import { EmptyState } from '@/components/shared/empty/empty-state';
import { CardSkeletonGrid } from '@/components/shared/skeletons/card-skeleton';
import { useAuthStore } from '@/lib/store/auth.store';
import { FolderLock } from 'lucide-react';

export function ProjectList() {
  const searchParams = useSearchParams();
  const params = Object.fromEntries(searchParams.entries());
  const user = useAuthStore((state) => state.user);

  const { data, error, isLoading, refetch } = useQuery({
    queryKey: projectKeys.list(params),
    queryFn: () => projectApi.getAll(params as any).then((r) => r.data),
    enabled: user?.role !== 'team_member',
  });

  if (user?.role === 'team_member') {
    return (
      <EmptyState
        icon={FolderLock}
        title="Project access restricted"
        description="Team Members can only update assigned tasks. Project management is available for Admin and Project Manager roles."
      />
    );
  }

  if (isLoading) return <CardSkeletonGrid count={6} />;
  if (error) return <QueryError error={error} onRetry={refetch} />;

  const projects = data?.data ?? [];
  const meta = data?.meta;

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row">
        <SearchInput placeholder="Search projects..." className="sm:w-80" />
        <ProjectFilters />
      </div>

      {projects.length === 0 ? (
        <EmptyState
          icon={FolderKanban}
          title="No projects found"
          description="Create a new project or try adjusting your search."
        />
      ) : (
        <>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
            {projects.map((project) => (
              <ProjectCard key={project._id} project={project} />
            ))}
          </div>
          {meta && <Pagination meta={meta} />}
        </>
      )}
    </div>
  );
}

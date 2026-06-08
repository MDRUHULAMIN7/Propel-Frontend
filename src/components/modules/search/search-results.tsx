'use client';

import { useQuery } from '@tanstack/react-query';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { Search } from 'lucide-react';

import { searchApi } from '@/lib/api/search.api';
import { searchKeys } from '@/lib/query-keys';
import { QueryError } from '@/components/shared/error/query-error';
import { EmptyState } from '@/components/shared/empty/empty-state';
import { SearchInput } from '@/components/shared/search-input/search-input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ROUTES } from '@/constants/routes';

export function SearchResults() {
  const searchParams = useSearchParams();
  const query = searchParams.get('q') ?? '';

  const { data, error, isLoading, refetch } = useQuery({
    queryKey: searchKeys.results(query),
    queryFn: () => searchApi.global(query).then((r) => r.data.data!),
    enabled: query.trim().length >= 2,
  });

  return (
    <div className="space-y-4">
      <SearchInput placeholder="Search everything..." paramKey="q" />

      {error && <QueryError error={error} onRetry={refetch} />}
      {isLoading && <div className="text-sm text-muted-foreground">Searching...</div>}

      {!query && (
        <EmptyState
          icon={Search}
          title="Search across your workspace"
          description="Find projects, tasks, and people from one place."
        />
      )}

      {query && data && (
        <div className="space-y-4">
          <ResultSection title="Projects" count={data.projects.length}>
            {data.projects.map((project) => (
              <Link key={project._id} href={ROUTES.PROJECT_DETAIL(project._id)} className="rounded-xl border p-4 hover:bg-muted/40">
                <p className="font-medium">{project.name}</p>
                <p className="text-sm text-muted-foreground line-clamp-1">{project.description}</p>
              </Link>
            ))}
          </ResultSection>

          <ResultSection title="Tasks" count={data.tasks.length}>
            {data.tasks.map((task) => (
              <div key={task._id} className="rounded-xl border p-4">
                <p className="font-medium">{task.title}</p>
                <p className="text-sm text-muted-foreground">{task.project.name}</p>
              </div>
            ))}
          </ResultSection>

          <ResultSection title="Users" count={data.users.length}>
            {data.users.map((user) => (
              <div key={user._id} className="rounded-xl border p-4">
                <p className="font-medium">{user.name}</p>
                <p className="text-sm text-muted-foreground">{user.email}</p>
              </div>
            ))}
          </ResultSection>
        </div>
      )}
    </div>
  );
}

function ResultSection({
  title,
  count,
  children,
}: {
  title: string;
  count: number;
  children: React.ReactNode;
}) {
  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="text-sm font-medium">
          {title} <span className="text-muted-foreground">({count})</span>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">{children}</CardContent>
    </Card>
  );
}

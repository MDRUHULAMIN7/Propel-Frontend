import { Suspense } from 'react';
import { Metadata } from 'next';
import { PageHeader } from '@/components/shared/page-header/page-header';
import { SearchResults } from '@/components/modules/search/search-results';

export const metadata: Metadata = { title: 'Search' };

export default function SearchPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Search"
        description="Search projects, tasks, and team members across the workspace."
      />
      <Suspense fallback={<div className="text-sm text-muted-foreground">Preparing search...</div>}>
        <SearchResults />
      </Suspense>
    </div>
  );
}

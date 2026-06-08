import { Suspense } from 'react';
import { Metadata } from 'next';
import { QueryClient, HydrationBoundary, dehydrate } from '@tanstack/react-query';

import { dashboardApi } from '@/lib/api/dashboard.api';
import { dashboardKeys } from '@/lib/query-keys';
import { PageHeader } from '@/components/shared/page-header/page-header';
import { StatsCards } from '@/components/modules/dashboard/stats-cards';
import { ChartSection } from '@/components/modules/dashboard/chart-section';
import { CardSkeletonGrid } from '@/components/shared/skeletons/card-skeleton';

export const metadata: Metadata = { title: 'Dashboard' };
export const revalidate = 60;

export default async function DashboardPage() {
  const queryClient = new QueryClient();

  await Promise.allSettled([
    queryClient.prefetchQuery({
      queryKey: dashboardKeys.stats(),
      queryFn: () => dashboardApi.getStats().then((r) => r.data.data),
    }),
    queryClient.prefetchQuery({
      queryKey: dashboardKeys.charts(),
      queryFn: () => dashboardApi.getCharts().then((r) => r.data.data),
    }),
  ]);

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <div className="space-y-6">
        <PageHeader
          title="Dashboard"
          description="Your projects, tasks, and weekly activity at a glance."
        />

        <Suspense fallback={<CardSkeletonGrid count={5} className="grid-cols-2 lg:grid-cols-5" />}>
          <StatsCards />
        </Suspense>

        <ChartSection />
      </div>
    </HydrationBoundary>
  );
}

import { Metadata } from 'next';
import { PageHeader } from '@/components/shared/page-header/page-header';
import { EmptyState } from '@/components/shared/empty/empty-state';
import { Users } from 'lucide-react';

export const metadata: Metadata = { title: 'Team' };

export default function UsersPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Team"
        description="A full team administration screen can be added here later."
      />
      <EmptyState
        icon={Users}
        title="Team management coming soon"
        description="This route exists so the navigation stays complete."
      />
    </div>
  );
}

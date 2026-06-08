import { Metadata } from 'next';
import { PageHeader } from '@/components/shared/page-header/page-header';
import { UserList } from '@/components/modules/users/user-list';

export const metadata: Metadata = { title: 'Team' };

export default function UsersPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Team Management"
        description="View all users, update roles, and manage team members."
      />
      <UserList />
    </div>
  );
}

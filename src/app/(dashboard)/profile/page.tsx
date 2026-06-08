import { Metadata } from 'next';
import { PageHeader } from '@/components/shared/page-header/page-header';
import { ProfileCard } from '@/components/modules/profile/profile-card';

export const metadata: Metadata = { title: 'Profile' };

export default function ProfilePage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Profile"
        description="Your account details and role information."
      />
      <ProfileCard />
    </div>
  );
}

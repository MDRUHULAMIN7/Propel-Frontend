import { Metadata } from 'next';
import { PageHeader } from '@/components/shared/page-header/page-header';
import { NotificationList } from '@/components/modules/notifications/notification-list';

export const metadata: Metadata = { title: 'Notifications' };

export default function NotificationsPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Notifications"
        description="Track mentions, updates, and member changes in one place."
      />
      <NotificationList />
    </div>
  );
}

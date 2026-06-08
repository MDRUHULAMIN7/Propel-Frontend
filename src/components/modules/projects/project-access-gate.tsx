'use client';

import { ReactNode } from 'react';
import { FolderLock } from 'lucide-react';

import { EmptyState } from '@/components/shared/empty/empty-state';
import { useAuthStore } from '@/lib/store/auth.store';

export function ProjectAccessGate({
  children,
  restricted = false,
}: {
  children?: ReactNode;
  restricted?: boolean;
}) {
  const user = useAuthStore((state) => state.user);
  const isRestricted = restricted || user?.role === 'team_member';

  if (isRestricted) {
    return (
      <EmptyState
        icon={FolderLock}
        title="Project access restricted"
        description="Team Members can work on assigned tasks only. Project management pages are available to Admin and Project Manager roles."
      />
    );
  }

  return children;
}

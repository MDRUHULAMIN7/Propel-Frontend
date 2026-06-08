'use client';

import {
  LayoutDashboard,
  FolderKanban,
  CheckSquare,
  Bell,
  Search,
  Users,
} from 'lucide-react';
import { ROUTES } from '@/constants/routes';
import { useAuthStore } from '@/lib/store/auth.store';
import { SidebarNavItem } from './sidebar-nav-item';
import { UserRole } from '@/types/auth.types';

interface NavItem {
  href: string;
  label: string;
  icon: React.ElementType;
  roles?: UserRole[];
}

const NAV_ITEMS: NavItem[] = [
  { href: ROUTES.DASHBOARD, label: 'Dashboard', icon: LayoutDashboard },
  {
    href: ROUTES.PROJECTS,
    label: 'Projects',
    icon: FolderKanban,
    roles: ['admin', 'project_manager'],
  },
  { href: ROUTES.TASKS, label: 'My Tasks', icon: CheckSquare },
  { href: ROUTES.NOTIFICATIONS, label: 'Notifications', icon: Bell },
  { href: ROUTES.SEARCH, label: 'Search', icon: Search },
  {
    href: '/users',
    label: 'Team',
    icon: Users,
    roles: ['admin', 'project_manager'],
  },
];

export function SidebarNav() {
  const user = useAuthStore((s) => s.user);

  const visibleItems = NAV_ITEMS.filter(
    (item) => !item.roles || (user && item.roles.includes(user.role)),
  );

  return (
    <nav className="flex flex-col gap-1 p-3">
      {visibleItems.map((item) => (
        <SidebarNavItem key={item.href} {...item} />
      ))}
    </nav>
  );
}

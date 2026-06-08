import Link from 'next/link';
import { ROUTES } from '@/constants/routes';
import { SidebarNav } from './sidebar-nav';
import { cn } from '@/lib/utils/cn';
import { LogoutButton } from '../header/logout-button';

export function Sidebar({ className }: { className?: string }) {
  return (
    <aside className={cn('hidden lg:flex w-72 flex-col border-r bg-sidebar/60 backdrop-blur', className)}>
      <div className="flex h-full flex-col">
        <Link href={ROUTES.DASHBOARD} className="flex items-center gap-3 px-6 py-5">
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-primary text-primary-foreground shadow-sm">
            <span className="text-lg font-bold">P</span>
          </div>
          <div>
            <p className="text-sm font-semibold leading-none">Propel</p>
            <p className="text-xs text-muted-foreground">Project command center</p>
          </div>
        </Link>

        <SidebarNav />

        <div className="mt-auto border-t p-4">
          <LogoutButton />
        </div>
      </div>
    </aside>
  );
}

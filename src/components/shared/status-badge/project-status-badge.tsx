import { Badge } from '@/components/ui/badge';
import { ProjectStatus } from '@/types/project.types';
import { cn } from '@/lib/utils/cn';

const PROJECT_STATUS_COLORS: Record<ProjectStatus, string> = {
  Active: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400',
  Completed: 'bg-sky-100 text-sky-700 dark:bg-sky-900/30 dark:text-sky-400',
  'On Hold': 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400',
};

export function ProjectStatusBadge({ status }: { status: ProjectStatus }) {
  return (
    <Badge variant="outline" className={cn('font-medium', PROJECT_STATUS_COLORS[status])}>
      {status}
    </Badge>
  );
}

import { Badge } from '@/components/ui/badge';
import { TaskStatus } from '@/types/task.types';
import { TASK_STATUS_COLORS } from '@/constants/app.constants';
import { cn } from '@/lib/utils/cn';

export function TaskStatusBadge({ status }: { status: TaskStatus }) {
  return (
    <Badge variant="outline" className={cn('font-medium', TASK_STATUS_COLORS[status])}>
      {status}
    </Badge>
  );
}

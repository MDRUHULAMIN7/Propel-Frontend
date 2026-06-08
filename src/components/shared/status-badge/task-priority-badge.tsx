import { ArrowDown, ArrowRight, ArrowUp } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { TaskPriority } from '@/types/task.types';
import { TASK_PRIORITY_COLORS } from '@/constants/app.constants';
import { cn } from '@/lib/utils/cn';

const PRIORITY_ICONS = {
  High: <ArrowUp className="h-3 w-3" />,
  Medium: <ArrowRight className="h-3 w-3" />,
  Low: <ArrowDown className="h-3 w-3" />,
} as const;

export function TaskPriorityBadge({ priority }: { priority: TaskPriority }) {
  return (
    <Badge variant="outline" className={cn('gap-1 font-medium', TASK_PRIORITY_COLORS[priority])}>
      {PRIORITY_ICONS[priority]}
      {priority}
    </Badge>
  );
}

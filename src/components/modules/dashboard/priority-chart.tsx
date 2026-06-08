import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { TasksByPriority } from '@/types/dashboard.types';

const COLORS = {
  High: '#ef4444',
  Medium: '#f59e0b',
  Low: '#22c55e',
} as const;

interface PriorityChartProps {
  data: TasksByPriority[];
}

export function PriorityChart({ data }: PriorityChartProps) {
  if (data.length === 0) {
    return (
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-sm font-medium">Tasks by Priority</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">No priority data yet.</p>
        </CardContent>
      </Card>
    );
  }

  const total = data.reduce((sum, item) => sum + item.count, 0) || 1;
  const gradient = data
    .map((item, index) => {
      const start = data
        .slice(0, index)
        .reduce((sum, entry) => sum + (entry.count / total) * 100, 0);
      const end = start + (item.count / total) * 100;
      return `${COLORS[item.priority]} ${start}% ${end}%`;
    })
    .join(', ');

  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="text-sm font-medium">Tasks by Priority</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="mx-auto flex h-44 w-44 items-center justify-center rounded-full border bg-muted/20">
          <div
            className="h-32 w-32 rounded-full"
            style={{ background: `conic-gradient(${gradient})` }}
          />
        </div>
        <div className="space-y-2">
          {data.map((item) => (
            <div key={item.priority} className="flex items-center justify-between text-sm">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: COLORS[item.priority] }} />
                <span>{item.priority}</span>
              </div>
              <span className="text-muted-foreground">{item.count}</span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

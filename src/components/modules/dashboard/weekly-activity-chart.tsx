import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { WeeklyActivity } from '@/types/dashboard.types';
import { format } from 'date-fns';

interface WeeklyActivityChartProps {
  data: WeeklyActivity[];
}

export function WeeklyActivityChart({ data }: WeeklyActivityChartProps) {
  if (data.length === 0) {
    return (
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-sm font-medium">Weekly Activity</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">No activity data yet.</p>
        </CardContent>
      </Card>
    );
  }

  const max = Math.max(...data.map((item) => item.count), 1);

  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="text-sm font-medium">Weekly Activity</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex h-56 items-end gap-2">
          {data.map((item) => (
            <div key={item.date} className="flex flex-1 flex-col items-center gap-2">
              <div className="flex h-44 w-full items-end">
                <div
                  className="w-full rounded-t-lg bg-gradient-to-t from-primary/70 to-primary"
                  style={{ height: `${Math.max((item.count / max) * 100, item.count ? 12 : 4)}%` }}
                />
              </div>
              <div className="text-center text-[11px] text-muted-foreground">
                <div>{format(new Date(item.date), 'EEE')}</div>
                <div>{item.count}</div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

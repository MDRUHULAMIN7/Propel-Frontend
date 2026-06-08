import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ProjectProgressChart } from '@/types/dashboard.types';
import { cn } from '@/lib/utils/cn';

interface ProjectProgressListProps {
  data: ProjectProgressChart[];
}

export function ProjectProgressList({ data }: ProjectProgressListProps) {
  if (data.length === 0) {
    return (
      <Card className="lg:col-span-3">
        <CardHeader className="pb-3">
          <CardTitle className="text-sm font-medium">Project Progress</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">No progress data yet.</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="lg:col-span-3">
      <CardHeader className="pb-3">
        <CardTitle className="text-sm font-medium">Project Progress</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {data.map((project) => (
          <div key={project.name} className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span className="font-medium">{project.name}</span>
              <span className="text-muted-foreground">{project.progress}%</span>
            </div>
            <div className="h-2 overflow-hidden rounded-full bg-muted">
              <div
                className={cn('h-full rounded-full bg-gradient-to-r from-primary to-primary/70')}
                style={{ width: `${project.progress}%` }}
              />
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}

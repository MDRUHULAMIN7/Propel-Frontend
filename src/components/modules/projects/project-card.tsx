import Link from 'next/link';
import { ArrowRight, Calendar, Users } from 'lucide-react';
import { Project } from '@/types/project.types';
import { ROUTES } from '@/constants/routes';
import { formatDate } from '@/lib/utils/format';
import { ProjectStatusBadge } from '@/components/shared/status-badge/project-status-badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <Card className="group flex h-full flex-col transition-shadow hover:shadow-md">
      <CardHeader className="pb-2">
        <div className="flex items-start justify-between gap-2">
          <h3 className="line-clamp-1 font-semibold group-hover:text-primary">{project.name}</h3>
          <ProjectStatusBadge status={project.status} />
        </div>
        {project.description && (
          <p className="line-clamp-2 text-sm text-muted-foreground">{project.description}</p>
        )}
      </CardHeader>

      <CardContent className="flex-1 space-y-4">
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Calendar className="h-3.5 w-3.5" />
          <span>Due {formatDate(project.deadline)}</span>
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs text-muted-foreground">
            <span>Team</span>
            <span>{project.members.length} members</span>
          </div>
          <div className="flex items-center justify-between">
            <div className="flex -space-x-2">
          {project.members.slice(0, 4).map((member) => (
            <Avatar key={member._id} className="h-7 w-7 border-2 border-background">
              <AvatarImage src={member.avatar ?? undefined} />
              <AvatarFallback className="text-[10px]">{member.name.slice(0, 2).toUpperCase()}</AvatarFallback>
            </Avatar>
          ))}
        </div>
            <span className="text-xs font-medium text-muted-foreground">
              {project.members.length} member{project.members.length === 1 ? '' : 's'}
            </span>
          </div>
        </div>
      </CardContent>

      <CardFooter>
        <Link
          href={ROUTES.PROJECT_DETAIL(project._id)}
          className="inline-flex h-8 w-full items-center justify-center rounded-lg border border-border bg-background px-3 text-sm font-medium transition-colors hover:bg-muted"
        >
          View project
          <ArrowRight className="ml-2 h-4 w-4" />
        </Link>
      </CardFooter>
    </Card>
  );
}

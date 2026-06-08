import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { projectApi } from '@/lib/api/project.api';
import { ProjectDetailHeader } from '@/components/modules/projects/project-detail-header';
import { ProjectMembersTab } from '@/components/modules/projects/project-members-tab';
import { ProjectWorkloadTab } from '@/components/modules/projects/project-workload-tab';
import { ProjectProgressCard } from '@/components/modules/projects/project-progress-card';
import { ProjectAccessGate } from '@/components/modules/projects/project-access-gate';

export const revalidate = 60;

interface PageProps {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params;
  try {
    const { data } = await projectApi.getById(id);
    return { title: data.data?.name ?? 'Project' };
  } catch {
    return { title: 'Project' };
  }
}

export default async function ProjectDetailPage({ params }: PageProps) {
  const { id } = await params;

  try {
    const { data } = await projectApi.getById(id);
    const project = data.data;

    if (!project) notFound();

    return (
      <ProjectAccessGate>
        <div className="space-y-6">
          <ProjectDetailHeader project={project} />
          <ProjectProgressCard projectId={id} />

          <div className="space-y-6">
            <ProjectMembersTab project={project} />
            <ProjectWorkloadTab projectId={id} />
          </div>
        </div>
      </ProjectAccessGate>
    );
  } catch (error) {
    const status = (error as { response?: { status?: number } })?.response?.status;

    if (status === 403) {
      return <ProjectAccessGate restricted />;
    }

    notFound();
  }
}

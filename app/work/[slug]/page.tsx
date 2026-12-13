import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { selectedWorks, getProjectBySlug } from '@/data/content';
import CaseStudyView from '@/components/CaseStudyView';

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return selectedWorks.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return { title: 'Project Not Found' };
  }

  return {
    title: project.title,
    description: project.summary,
    openGraph: {
      title: `${project.title} — Case Study`,
      description: project.summary,
      images: [{ url: project.coverImage, alt: project.coverAlt }],
    },
  };
}

export default async function ProjectCaseStudyPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const projectIndex = selectedWorks.findIndex((p) => p.slug === slug);

  if (projectIndex === -1) {
    notFound();
  }

  const project = selectedWorks[projectIndex];
  const nextProject = selectedWorks[(projectIndex + 1) % selectedWorks.length];

  return <CaseStudyView project={project} nextProject={nextProject} />;
}

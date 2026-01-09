import ProjectDetails from '@/components/pages/projects/ProjectDetails';
import React from 'react';

const ProjectDetailsPage = async ({ params }: { params: Promise<{ id: string }> }) => {
  const { id } = await params;

  return <ProjectDetails id={id} />;
};

export default ProjectDetailsPage;

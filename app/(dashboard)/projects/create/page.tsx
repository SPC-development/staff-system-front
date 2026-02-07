import ProjectForm from '@/components/pages/ProjectsPage/ProjectForm';
import RoleGuard from '@/guards/roleGuard';
import React from 'react';

const ProjectCreatePage = () => (
  <RoleGuard allowedRoles={['owner', 'pm']}>
    <ProjectForm />
  </RoleGuard>
);

export default ProjectCreatePage;

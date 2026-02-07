import Projects from '@/components/pages/ProjectsPage';
import RoleGuard from '@/guards/roleGuard';
import React from 'react';

const ProjectsPage = () => (
  <RoleGuard allowedRoles={['owner', 'pm', 'employee']}>
    <Projects />
  </RoleGuard>
);

export default ProjectsPage;

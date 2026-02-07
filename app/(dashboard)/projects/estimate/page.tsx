import EstimateForm from '@/components/pages/ProjectsPage/estimate/Estimate';
import RoleGuard from '@/guards/roleGuard';

const ProjectEstimatePage = () => (
  <RoleGuard allowedRoles={['owner', 'pm']}>
    <EstimateForm />
  </RoleGuard>
);
export default ProjectEstimatePage;

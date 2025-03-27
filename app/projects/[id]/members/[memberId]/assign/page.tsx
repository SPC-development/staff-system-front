import AssignTaskForm from '@/components/pages/projects/assign-tasks/AssignTaskForm';

const AssignTaskPage = async ({ params }: { params: Promise<{ id: string; memberId: string }> }) => {
  const { id, memberId } = await params;
  return <AssignTaskForm projectId={id} employeeId={memberId} />;
};

export default AssignTaskPage;

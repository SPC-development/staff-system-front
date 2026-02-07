import EmployeeDetails from '@/components/pages/EmployeesPage/EmployeeDetails';

export default async function EmployeeDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;

  return <EmployeeDetails employeeId={id} />;
}

'use client';

import { useParams } from 'next/navigation';
import EmployeeDetails from '@/components/pages/employees/EmployeeDetails';

export default function EmployeeDetailPage() {
  const params = useParams();
  const employeeId = params.id as string;

  return <EmployeeDetails employeeId={employeeId} />;
}

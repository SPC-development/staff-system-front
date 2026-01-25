import AttendanceDetailsPage from '@/components/pages/AttendancePage/AttendanceDetailsPage';
import React from 'react';

interface IAttendanceDetailsProps {
  params: Promise<{ id: string }>;
}

const AttendanceDetails = async ({ params }: IAttendanceDetailsProps) => {
  const { id } = await params;
  return <AttendanceDetailsPage id={id} />;
};

export default AttendanceDetails;

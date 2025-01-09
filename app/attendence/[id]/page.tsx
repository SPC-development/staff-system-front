import { useRouter } from 'next/router';

const AttendancePage = () => {
  const router = useRouter();
  const { id } = router.query;

  return (
    <div>
      <h1>Attendance for ID: {id}</h1>
      {/* Component here */}
    </div>
  );
};

export default AttendancePage;
import { useRouter } from 'next/router';
import Attendance from '../../../components/pages/attendanceReportPage';

const AttendancePage = () => {
  const router = useRouter();
  const { id } = router.query;

  const currentDate = new Date(); // Get the current date

  return (
    <div>
      <h1>Attendance for ID: {id}</h1>
      <Attendance title={""} time={0} date={currentDate} />
    </div>
  );
};

export default AttendancePage;

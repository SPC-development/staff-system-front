export interface Attendance {
  id: string;
  name: string;
  photo: string;
  attendanceDays?: number;
  absenceDays?: number;
  userId: string;
  date: string;
  checkInTime: string;
  checkOutTime: string;
}

export default Attendance;

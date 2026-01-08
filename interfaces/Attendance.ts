export interface IAttendance {
  id: string;
  name: string;
  photo: string;
  attendanceDays: number;
  absenceDays: number;
  userId: string;
  date: string;
  checkInTime: string;
  checkOutTime: string;
}
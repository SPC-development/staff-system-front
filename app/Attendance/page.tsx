import Attendance from "@/components/pages/attendanceReportPage";
type title = { title: string };

const AttendancePage: React.FC<title> = ({title}) => {
    return (
        <div>
            <div className="font-bold text-3xl">{"Attendance Report"}</div> {/* title should be insted of Attendance Report, this is for viewing purposes only */}
            <Attendance />
        </div>
    )
}

export default AttendancePage;
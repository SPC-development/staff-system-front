import React from "react";

type TabelContent = {
  date: string;
  AttendanceTime: number;
  AbsenceTime: number;
};

const AttendanceComJSX: React.FC<TabelContent> = ({
  date,
  AttendanceTime,
  AbsenceTime,
}) => {
  return (
    <div className="flex">
      <div>
        <div className="font-medium">Date</div>
        <div>{date}</div>
      </div>
      <div>
        <div className="font-medium">Attendance Time</div>
        <div>{AttendanceTime}</div>
      </div>
      <div>
        <div className="font-medium">Absence Time</div>
        <div>{AbsenceTime}</div>
      </div>
    </div>
  );
};

const Attendance = () => {
  return (
    <>
      <div>
        <AttendanceComJSX
          date="01/05/2024"
          AttendanceTime={0}
          AbsenceTime={0}
        />
        <AttendanceComJSX
          date="01/05/2024"
          AttendanceTime={0}
          AbsenceTime={0}
        />
        <AttendanceComJSX
          date="01/05/2024"
          AttendanceTime={0}
          AbsenceTime={0}
        />
        <AttendanceComJSX
          date="01/05/2024"
          AttendanceTime={0}
          AbsenceTime={0}
        />
        <AttendanceComJSX
          date="01/05/2024"
          AttendanceTime={0}
          AbsenceTime={0}
        />
      </div>
    </>
  );
};

export default Attendance;

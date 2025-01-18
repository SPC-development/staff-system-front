import React from "react";

type TabelContent = {
  date: string;
  AttendanceTime: string;
  AbsenceTime: string;
};

const TabelRow: React.FC<TabelContent> = ({
  date,
  AttendanceTime,
  AbsenceTime,
}) => {
  return (
    <div className="flex w-full justify-between bg-gray-200 text-center px-9 py-4 rounded-xl mb-5">
      <div>
        <div className="font-medium text-sub-c-customGray">Date</div>
        <div>{date}</div>
      </div>
      <div>
        <div className="font-medium text-customGray text-xl">
          Attendance Time
        </div>
        <div>{AttendanceTime}</div>
        <div className="text-lg text-green-base">{`Late (10 Min)`}</div>
      </div>
      <div>
        <div className="font-medium text-customGray">Absence Time</div>
        <div>{AbsenceTime}</div>
        <div className="text-lg text-red-lighter">On Time</div>
      </div>
    </div>
  );
};

export default TabelRow;

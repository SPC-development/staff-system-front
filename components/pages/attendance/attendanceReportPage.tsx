import React from "react";
import TabelRow from "./tabel";
import Image from "next/image";

const MiniNav = () => {
  return (
    <div className="flex justify-between my-3">
      <div>
        <Image src={""} alt="Staff image" />
        <div>Mohammed Eltawil</div>
      </div>
      <div className="flex">
        <button>{`<`}</button>
        <div className="mx-2 text-primary-100">May 2024</div>
        <button>{`>`}</button>
      </div>
    </div>
  );
};

const Attendance = () => {
  return (
    <>
      <div>
        <MiniNav />
        <TabelRow
          date="01/05/2024"
          AttendanceTime="8:10 Am"
          AbsenceTime="3:00 Pm"
        />
        <TabelRow
          date="01/05/2024"
          AttendanceTime="8:10 Am"
          AbsenceTime="3:00 Pm"
        />
        <TabelRow
          date="01/05/2024"
          AttendanceTime="8:10 Am"
          AbsenceTime="3:00 Pm"
        />
        <TabelRow
          date="01/05/2024"
          AttendanceTime="8:10 Am"
          AbsenceTime="3:00 Pm"
        />
        <TabelRow
          date="01/05/2024"
          AttendanceTime="8:10 Am"
          AbsenceTime="3:00 Pm"
        />
      </div>
    </>
  );
};

export default Attendance;

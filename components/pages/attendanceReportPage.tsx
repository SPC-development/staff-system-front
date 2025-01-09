import React from "react";

type TabelContent = {
    title: string,
    date: Date,
    time: number,
}

const Attendance: React.FC<TabelContent> = ({title, date, time}) => {
    return (
        <div> 
            <div></div>
            <div></div>
            <div>
                <div></div>
                <div></div>
                <div></div>
            </div>
        </div>
    )
}

export default Attendance;
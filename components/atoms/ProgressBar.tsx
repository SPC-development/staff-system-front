"use client";
import React from "react";

interface ProgressBarProps {
  title: string;
  percentageLabel: string;
  percentage: string;
  titleColor?: string;
  percentageLabelColor?: string;
  progressBgColor: string;
  progressColor: string;
}

const ProgressBar: React.FC<ProgressBarProps> = ({
  title,
  percentageLabel,
  percentage,
  titleColor = "text-[#212529]",
  percentageLabelColor = "text-[#212529]",
  progressBgColor,
  progressColor,
}) => {
  return (
    <div className="w-full mx-auto mt-3">
      <div className="flex items-center justify-between mb-2">
        <span className={`${titleColor} font-normal text-[14px]`}>{title}</span>
        <span className={`${percentageLabelColor} font-medium text-[14px]`}>
          {percentageLabel}
        </span>
      </div>
      <div className={`w-full ${progressBgColor} rounded-5xl h-2`}>
        <div
          className={`${progressColor} h-2 rounded-5xl`}
          style={{ width: `${percentage}%` }}
        ></div>
      </div>
    </div>
  );
};

export default ProgressBar;

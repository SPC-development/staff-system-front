import React from "react";

type CameCloserProps = {
  title: string;
  value: string;
  colorValue?: string;
  textWeight?: string;
};

const CameCloserProjectsCardItem: React.FC<CameCloserProps> = ({
  title,
  value,
  colorValue = "text-secondary-500",
  textWeight = 'font-medium'
}) => {
  return (
    <div className="flex justify-between">
      <p className="font-inter text-secondary-200 text-medium font-normal leading-normal capital">
        {title}
      </p>

      <p
        className={`font-inter text-medium ${textWeight} leading-[21px] tracking-[-0.01em] ${colorValue}  flex gap-1 items-center`}
      >
        {value}
      </p>
    </div>
  );
};

export default CameCloserProjectsCardItem;

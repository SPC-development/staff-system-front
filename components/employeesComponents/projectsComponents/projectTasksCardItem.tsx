import React from "react";

type PropsItem = {
  title: string;
  value: string;
  colorValue?: string;
};

const projectTasksCardItem: React.FC<PropsItem> = ({
  title,
  value,
  colorValue = "texst-zinc-600",
}) => {
  return (
    <div className="flex justify-between">
      <p className="font-sans text-text-[14px] font-normal leading-[21px] tracking-[-0.01em] text-left text-neutral-400">
        {title}
      </p>
      <p
        className={`font-sans text-[14px] font-medium leading-[21px] tracking-[-0.01em] ${colorValue}`}
      >
        {value}
      </p>
    </div>
  );
};

export default projectTasksCardItem;

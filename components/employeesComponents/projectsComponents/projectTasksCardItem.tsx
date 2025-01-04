import Image, { StaticImageData } from "next/image";
import React from "react";

type PropsItem = {
  title: string;
  value: string;
  colorValue?: string;
  imageSrc?: string | StaticImageData;
};

const ProjectTasksCardItem: React.FC<PropsItem> = ({
  title,
  value,
  colorValue = "texst-zinc-600",
  imageSrc,
}) => {
  return (
    <div className="flex justify-between">
      <p className="font-sans text-text-[14px] font-normal leading-[21px] tracking-[-0.01em] text-left text-neutral-400">
        {title}
      </p>
      <p
        className={`font-sans text-[14px] font-medium leading-[21px] tracking-[-0.01em] ${colorValue} flex gap-1 items-center`}
      >
        {imageSrc && (
          <Image src={imageSrc} alt="Profile Image" width={16} height={16} />
        )}

        {value}
      </p>
    </div>
  );
};

export default ProjectTasksCardItem;

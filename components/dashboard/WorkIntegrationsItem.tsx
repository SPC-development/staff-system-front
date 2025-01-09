import Image, { StaticImageData } from "next/image";
import React from "react";

type WorkIntegrationsItemProps = {
  title: string;
  image: string | StaticImageData;
};

const WorkIntegrationsItem: React.FC<WorkIntegrationsItemProps> = ({title, image}) => {
  return (
    <div className="w-gap-117  bg-sub-sub-muted-200 text-white-100 rounded-lg pt-3 pb-4 flex flex-col items-center justify-center gap-gap-3">
      <Image src={image} alt={`${image}`} width={60} height={60} />
      <p className="font-inter text-[18px] font-medium leading-extra-tight">
        {title}
      </p>
    </div>
  );
};

export default WorkIntegrationsItem;

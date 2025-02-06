import Image, { StaticImageData } from 'next/image';
import React from 'react';

type WorkIntegrationsItemProps = {
  title: string;
  image: string | StaticImageData;
};

const WorkIntegrationsItem: React.FC<WorkIntegrationsItemProps> = ({
  title,
  image,
}) => {
  return (
    <div className="w-11/12 bg-primary-light text-white-default rounded-lg pt-3 pb-4 flex flex-col items-center justify-center gap-2">
      <Image src={image} alt={`${image}`} width={50} height={50} />
      <p className="font-inter text-[18px] font-medium leading-extra-tight">
        {title}
      </p>
    </div>
  );
};

export default WorkIntegrationsItem;

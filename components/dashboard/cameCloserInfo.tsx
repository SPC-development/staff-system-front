import React from "react";
import Image from "next/image";
import InfoIcon from "@/public/images/info-icon.png";

const CameCloserInfo = () => {
  return (
    <div className="w-fit flex items-center gap-2 pb-1">
      <Image src={InfoIcon} alt={"InfoIcon"} />

      <h3 className="font-inter text-2xl font-medium leading-7 tracking-wide">
        Came Closer
      </h3>
    </div>
  );
};

export default CameCloserInfo;

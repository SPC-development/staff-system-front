import React from "react";
type HeaddinProjectsCardProps = {
  title: string;
};

const HeaddinProjectsCard: React.FC<HeaddinProjectsCardProps> = ({title}) => {
  return (
    <h3 className="font-inter text-xl text-secondary-700 font-bold leading-22.4px text-left">
      {title}
    </h3>
  );
};

export default HeaddinProjectsCard;

import React from "react";

type ButtonProjectsCardProps = {
  btnTitle: string;
  btnWidth: string;
  btnBg: string;
  btnTextColor: string;
};

const ButtonProjectsCard: React.FC<ButtonProjectsCardProps> = ({
  btnTitle,
  btnWidth,
  btnBg,
  btnTextColor,
}) => {
  return (
    <button
      className={`mx-auto w-${btnWidth} px-11 py-1 ${btnBg} outline-none text-${btnTextColor} rounded-default`}
    >
      {btnTitle}
    </button>
  );
};

export default ButtonProjectsCard;

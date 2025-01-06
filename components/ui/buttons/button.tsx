import React from "react";

type ButtonProps = {
  btnTitle: string;
  btnWidth: string;
  btnBg: string;
  btnTextColor: string;
};

const button: React.FC<ButtonProps> = ({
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

export default button;

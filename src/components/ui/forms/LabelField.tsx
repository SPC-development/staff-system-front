import React from "react";

type LabelProps = {
  id: string;
  label: string;
};

const LabelField: React.FC<LabelProps> = ({ id, label }) => {
  return (
    <label
      htmlFor={id}
      className="font-inter text-[20px] font-medium leading-[24px] text-left text-custom-gray2"
    >
      {label}
    </label>
  );
};

export default LabelField;

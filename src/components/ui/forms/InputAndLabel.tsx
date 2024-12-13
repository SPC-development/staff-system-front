import React from "react";
import LabelField from "./LabelField";
import InputField from "./InputField";

type InputAndLabelProps = {
  label: string;
  id: string;
  type?: string;
  placeholder: string;
};

const InputLogin: React.FC<InputAndLabelProps> = ({
  label,
  id,
  type = "text",
  placeholder,
}) => {
  return (
    <div className="mb-6">
      <LabelField id={id} label={label} />
      <InputField id={id} placeholder={placeholder} type={type} />
    </div>
  );
};

export default InputLogin;

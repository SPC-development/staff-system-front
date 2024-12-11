import React from "react";

type TextWithLinkProps = {
  questionText: string;
  linkText: string;
  linkClass?: string;
};

const TextWithLink: React.FC<TextWithLinkProps> = ({
  questionText,
  linkText,
  linkClass = "text-custom-sky-blue2",
}) => {
  return (
    <p className="font-inter text-xl font-normal leading-7 text-center">
      {questionText}{" "}
      <span className={linkClass}>{linkText}</span>
    </p>
  );
};

export default TextWithLink;

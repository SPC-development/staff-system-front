import React, { ReactNode } from "react";

interface ContentWrapperProps {
  children: React.ReactNode;
  newClasses: string;
  onClick?: () => void;
}

const ContentWrapper: React.FC<ContentWrapperProps> = ({
  children,
  newClasses,
  onClick,
}) => {
  return (
    <div className={`bg-white-100 rounded-xl ${newClasses}`} onClick={onClick}>
      {children}
    </div>
  );
};

export default ContentWrapper;

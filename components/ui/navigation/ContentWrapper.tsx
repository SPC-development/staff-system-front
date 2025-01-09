import React, { ReactNode } from "react";

interface ContentWrapperProps {
  children: React.ReactNode;
  className: string;
  onClick?: () => void;
}

const ContentWrapper: React.FC<ContentWrapperProps> = ({
  children,
  className,
  onClick,
}) => {
  return (
    <div className={`bg-white-100 rounded-xl ${className}`} onClick={onClick}>
      {children}
    </div>
  );
};

export default ContentWrapper;

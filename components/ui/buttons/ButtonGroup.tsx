import React, { ReactNode } from 'react';

interface ButtonGroupProps {
  children: ReactNode;
}

const ButtonGroup: React.FC<ButtonGroupProps> = ({ children }) => (
  <div className="flex flex-row mt-20 justify-end">{children}</div>
);

export default ButtonGroup;

import React, { ReactNode } from 'react';

interface MessageErrorProps {
  children: ReactNode;
}

const ErrorMessage: React.FC<MessageErrorProps> = ({ children }) => (
  <span className="text-red-default text-medium mt-1">{children}</span>
);

export default ErrorMessage;

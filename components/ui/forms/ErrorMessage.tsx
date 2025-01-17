import React, { ReactNode } from 'react';

interface MessageErrorProps {
  children: ReactNode;
}

const MessageError: React.FC<MessageErrorProps> = ({ children }) => (
  <span className="text-red-default text-sm mt-1">
    {children}
  </span>
);

export default MessageError;


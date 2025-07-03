'use client';

import React, { ReactNode } from 'react';

interface CardDetailsProps {
  children: ReactNode;
  className?: string;
}

const CardDetails: React.FC<CardDetailsProps> = ({ children, className = '' }) => {
  return <div className={`border border-gray-200 rounded-lg p-5 bg-white shadow-md ${className}`}>{children}</div>;
};

export default CardDetails;

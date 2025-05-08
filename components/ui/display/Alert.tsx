'use client';

import { Alert } from '@mui/material';
import React, { useEffect, useState } from 'react';

interface BadgeProps {
    message: string;
    severity?: "success" | "error" | "warning" | "info";
    icon?: React.ReactNode;
}

const AlertComponent: React.FC<BadgeProps> = ({
  message,
  severity ,
  icon ,
}) => {
    const [mounted, setMounted] = useState<boolean>(false);

    useEffect(() => {
      setMounted(true);
    }, []);
  
    if (!mounted) return null;
  
  return (
    <Alert  severity={severity} icon={icon} >
    {message} 
    </Alert>
  );
};

export default AlertComponent;


import React from 'react';


export const Divider = ({ className = '' }: { className?: string }) => (
    <hr className={`border-t border-secondary-200 my-4 ${className}`} />
);
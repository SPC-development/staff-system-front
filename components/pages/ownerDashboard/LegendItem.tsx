'use client';

import React from 'react';
import Text from '@/components/ui/typography/Text';

interface LegendItemProps {
  color: string;
  label: string;
}

export default function LegendItem({ color, label }: LegendItemProps) {
  return (
    <div className="flex items-center gap-4">
      <div className={`w-3.5 h-3.5 rounded-md shadow-sm ${color}`} />
      <Text className="text-[13px] text-secondary-default font-bold tracking-wide">{label}</Text>
    </div>
  );
}

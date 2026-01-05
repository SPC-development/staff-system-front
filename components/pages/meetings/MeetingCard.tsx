'use client';

import React from 'react';

export interface Meeting {
  id: string;
  title: string;
  date: string; // YYYY-MM-DD
  start: string; // HH:mm
  end: string; // HH:mm
  link?: string;
  description?: string;

  // new fields for modal
  reminder?: string; // e.g. "1_hour"
  members?: number[]; // ids: [1,2,3]

  status: 'UPCOMING' | 'COMPLETED';
}

function hashColor(seed: string) {
  // pastel backgrounds + matching border
  const palette = [
    { bg: '#E9F8EE', border: '#27AE60' }, // green
    { bg: '#FCEAD7', border: '#F2994A' }, // orange
    { bg: '#EFE9FF', border: '#7B61FF' }, // purple
    { bg: '#F6DDE4', border: '#D24D57' }, // red/pink
    { bg: '#E7F5FF', border: '#2D9CDB' }, // blue
  ];
  let h = 0;
  for (let i = 0; i < seed.length; i++) h = (h * 31 + seed.charCodeAt(i)) >>> 0;
  return palette[h % palette.length];
}

export default function MeetingCard({
  meeting,
  variant = 'month',
  onClick,
  style,
}: {
  meeting: Meeting;
  variant?: 'month' | 'week';
  onClick: (m: Meeting) => void;
  style?: React.CSSProperties;
}) {
  const { bg, border } = hashColor(meeting.id);

  if (variant === 'month') {
    return (
      <button
        type="button"
        onClick={() => onClick(meeting)}
        className="w-full text-left rounded-md px-2 py-1 mb-1"
        style={{
          background: bg,
          borderLeft: `4px solid ${border}`,
          ...style,
        }}
      >
        <div className="text-[11px] font-semibold text-gray-800 leading-4 truncate">{meeting.title}</div>
        <div className="text-[10px] text-gray-500">
          {meeting.start} - {meeting.end}
        </div>
      </button>
    );
  }

  // week variant (bigger blocks)
  return (
    <button
      type="button"
      onClick={() => onClick(meeting)}
      className="w-full text-left rounded-lg px-3 py-2 shadow-sm"
      style={{
        background: bg,
        borderLeft: `4px solid ${border}`,
        ...style,
      }}
    >
      <div className="text-[12px] font-semibold text-gray-800 truncate">{meeting.title}</div>
      <div className="text-[11px] text-gray-500">
        {meeting.start} - {meeting.end}
      </div>
    </button>
  );
}

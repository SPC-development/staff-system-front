'use client';

import React from 'react';
import Modal from '@/components/ui/display/Modal';
import Button from '@/components/ui/buttons/Button';
import { Divider } from '@mui/material';
import type { Meeting } from './MeetingCard';

interface MeetingModalProps {
  open: boolean;
  onClose: () => void;
  meeting: Meeting | null;
}

const MeetingModal: React.FC<MeetingModalProps> = ({ open, onClose, meeting }) => {
  if (!meeting) return null;

  const isCompleted = meeting.status === 'COMPLETED';

  return (
    <Modal open={open} onClose={onClose} title="Meeting Details" maxWidth="xs">
      <div className="flex flex-col gap-3 p-2">
        {/* Title + status badge */}
        <div className="flex items-start justify-between gap-3">
          <div>
            <h2 className="text-lg font-bold text-gray-800">{meeting.title}</h2>
            <p className="text-sm text-gray-500">
              {meeting.date} • {meeting.start} - {meeting.end}
            </p>
          </div>

          <span
            className={`px-3 py-1 rounded-full text-xs font-bold ${
              isCompleted ? 'bg-gray-200 text-gray-700' : 'bg-green-100 text-green-700'
            }`}
          >
            {isCompleted ? 'COMPLETED' : 'UPCOMING'}
          </span>
        </div>

        {/* Different info based on status */}
        {isCompleted ? (
          <p className="text-sm text-gray-600">This meeting is completed.</p>
        ) : (
          <p className="text-sm text-gray-600">This meeting is upcoming. You can join when it starts.</p>
        )}

        {meeting.description && <p className="text-sm text-gray-600">{meeting.description}</p>}

        {meeting.link && <p className="text-sm text-gray-500 break-all">Link: {meeting.link}</p>}

        <Divider />

        <div className="flex justify-end gap-2">
          <Button onClick={onClose} className="px-6">
            Close
          </Button>

          {/* Upcoming => Join */}
          {!isCompleted && meeting.link && (
            <Button onClick={() => window.open(meeting.link, '_blank')} className="px-6">
              Join
            </Button>
          )}
        </div>
      </div>
    </Modal>
  );
};

export default MeetingModal;

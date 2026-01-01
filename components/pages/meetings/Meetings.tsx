'use client';
import React, { useState } from 'react';
import MeetingCard from '@/components/pages/meetings/MeetingCard';
import BookMeetingForm from '@/components/pages/meetings/BookMeetingForm';
import SetReminderModal from '@/components/pages/meetings/SetReminderModal';

const Meetings = () => {
  const markedTab = 'text-3xl border-b-2 border-b-primary-default font-medium';
  const grayTab = 'text-3xl text-gray-400';
  const MeetingData = [
    {
      project: 'Law Website',
      manager: 'Saba Atallah',
      date: '2 Sep 2024',
      time: '10:00 AM',
    },
    {
      project: 'Law Website',
      manager: 'Saba Atallah',
      date: '2 Sep 2024',
      time: '10:00 AM',
    },
    {
      project: 'Law Website',
      manager: 'Saba Atallah',
      date: '2 Sep 2024',
      time: '10:00 AM',
    },
    {
      project: 'Law Website',
      manager: 'Saba Atallah',
      date: '2 Sep 2024',
      time: '10:00 AM',
    },
  ];
  const [activeTab, setActiveTab] = useState<string>('All Meetings');
  const [isReminderOpen, setIsReminderOpen] = useState(false);
  const [reminders, setReminders] = useState<{ [key: number]: string }>({});
  const [activeMeetingIndex, setActiveMeetingIndex] = useState<number | null>(null);

  const handleOpenReminder = (index: number) => {
    setActiveMeetingIndex(index);
    setIsReminderOpen(true);
  };

  const handleSetReminder = (val: string) => {
    if (activeMeetingIndex !== null) {
      setReminders((prev) => ({ ...prev, [activeMeetingIndex]: val }));
    }
    setIsReminderOpen(false);
    setActiveMeetingIndex(null);
  };

  return (
    <div className="flex flex-col h-full">
      <h1 className="font-bold text-2xl sm:text-3xl text-secondary-dark mt-4">Meetings</h1>
      <div className="flex gap-4 sm:gap-6 mt-6 sm:mt-10 overflow-x-auto">
        <button
          className={activeTab === 'All Meetings' ? markedTab : grayTab}
          onClick={() => setActiveTab('All Meetings')}
        >
          All Meetings
        </button>
        <button
          className={activeTab === 'Book Meeting' ? markedTab : grayTab}
          onClick={() => setActiveTab('Book Meeting')}
        >
          Book Meeting
        </button>
      </div>
      <div className="mt-6 sm:mt-10">
        {activeTab === 'All Meetings' ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
            {MeetingData.map((meeting, index) => (
              <MeetingCard
                key={index}
                project={meeting.project}
                manager={meeting.manager}
                date={meeting.date}
                time={meeting.time}
                reminderTime={reminders[index] || ''}
                onSetReminder={() => handleOpenReminder(index)}
              />
            ))}
          </div>
        ) : (
          <BookMeetingForm />
        )}
      </div>
      <SetReminderModal
        open={isReminderOpen}
        onClose={() => {
          setIsReminderOpen(false);
          setActiveMeetingIndex(null);
        }}
        onSet={handleSetReminder}
      />
    </div>
  );
};

export default Meetings;

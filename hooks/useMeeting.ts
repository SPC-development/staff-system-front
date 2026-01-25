'use client';

import { useEffect, useState } from 'react';
import type { Meeting } from '../components/pages/MeetingsPage/MeetingCard';
import { MeetingsList } from '@/mock/MeetingsList';

// safe local datetime parser (for passed time logic)
export function toLocalDateTime(dateStr: string, timeStr: string) {
  const [y, m, d] = dateStr.split('-').map(Number);
  const [hh, mm] = timeStr.split(':').map(Number);
  return new Date(y, (m ?? 1) - 1, d ?? 1, hh ?? 0, mm ?? 0, 0, 0);
}

export function getStatusFromDateTime(date: string, end: string): 'UPCOMING' | 'COMPLETED' {
  const endDt = toLocalDateTime(date, end);
  return Date.now() >= endDt.getTime() ? 'COMPLETED' : 'UPCOMING';
}

export default function useMeetings() {
  const [loading, setLoading] = useState(true);

  const [meetings, setMeetings] = useState<Meeting[]>(() => [...MeetingsList]);

  const [selectedMeeting, setSelectedMeeting] = useState<Meeting | null>(null);
  const [openDetails, setOpenDetails] = useState(false);

  const [showCreateForm, setShowCreateForm] = useState(false);
  const [openSuccess, setOpenSuccess] = useState(false);

  // optional API load (keep or remove)
  useEffect(() => {
    const load = async () => {
      setLoading(true);
      try {
        const res = await fetch('/api/meetings');
        if (res.ok) {
          const data = (await res.json()) as Meeting[];
          setMeetings(data);
        }
      } catch {
        // no API -> keep external list
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  const openMeeting = (m: Meeting) => {
    setSelectedMeeting(m);
    setOpenDetails(true);
  };

  const closeMeeting = () => {
    setOpenDetails(false);
    setSelectedMeeting(null);
  };

  const createMeeting = (m: Meeting) => {
    setMeetings((prev) => [m, ...prev]);
    setShowCreateForm(false);
    setOpenSuccess(true);
  };

  const updateMeeting = (id: string, patch: Partial<Meeting>) => {
    setMeetings((prev) =>
      prev.map((m) => {
        if (m.id !== id) return m;
        const updated = { ...m, ...patch };
        // keep status correct based on date/time
        updated.status = getStatusFromDateTime(updated.date, updated.end);
        return updated;
      })
    );
  };

  return {
    loading,
    meetings,
    setMeetings,

    selectedMeeting,
    openDetails,
    openMeeting,
    closeMeeting,

    showCreateForm,
    setShowCreateForm,

    openSuccess,
    setOpenSuccess,

    createMeeting,
    updateMeeting,
  };
}

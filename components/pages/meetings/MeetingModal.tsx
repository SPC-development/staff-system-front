'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Modal from '@/components/ui/display/Modal';
import Button from '@/components/ui/buttons/Button';

import { Box, FormControl, InputAdornment, InputLabel, MenuItem, Select, TextField } from '@mui/material';

import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
import LinkIcon from '@mui/icons-material/Link';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import NotificationsNoneIcon from '@mui/icons-material/NotificationsNone';
import GroupIcon from '@mui/icons-material/Group';
import NotesIcon from '@mui/icons-material/Notes';

import type { Meeting } from './MeetingCard';

const MEMBERS = [
  { id: 1, name: 'Ahmed' },
  { id: 2, name: 'Seba' },
  { id: 3, name: 'Mohammed' },
  { id: 4, name: 'Fadi' },
];

const REMINDERS = [
  { value: '10_minutes', label: '10 Minutes Before' },
  { value: '15_minutes', label: '15 Minutes Before' },
  { value: '30_minutes', label: '30 Minutes Before' },
  { value: '1_hour', label: '1 Hour' },
  { value: '1_day', label: '1 Day Before' },
];

interface MeetingModalProps {
  open: boolean;
  onClose: () => void;
  meeting: Meeting | null;

  // ✅ required for Update feature
  onUpdate: (id: string, patch: Partial<Meeting>) => void;
}

const MeetingModal: React.FC<MeetingModalProps> = ({ open, onClose, meeting, onUpdate }) => {
  const isCompleted = meeting?.status === 'COMPLETED';
  // const disabled = !!isCompleted;

  const memberNameById = useMemo(() => {
    const map = new Map<number, string>();
    MEMBERS.forEach((m) => map.set(m.id, m.name));
    return map;
  }, []);

  const [form, setForm] = useState({
    date: '',
    link: '',
    start: '',
    end: '',
    reminder: '1_hour',
    members: [] as number[],
    description: '',
  });

  useEffect(() => {
    if (!meeting) return;
    setForm({
      date: meeting.date || '',
      link: meeting.link || '',
      start: meeting.start || '',
      end: meeting.end || '',
      reminder: meeting.reminder || '1_hour',
      members: meeting.members || [],
      description: meeting.description || '',
    });
  }, [meeting]);

  if (!meeting) return null;

  const toLocalDateTime = (dateStr: string, timeStr: string) => {
    const d = dateStr.slice(0, 10); // in case it contains extra text
    const [y, m, day] = d.split('-').map(Number);
    const [hh, mm] = timeStr.split(':').map(Number);
    return new Date(y, (m ?? 1) - 1, day ?? 1, hh ?? 0, mm ?? 0, 0, 0);
  };

  const now = new Date();
  const meetingEnd = toLocalDateTime(meeting.date, meeting.end);

  // ✅ if now is after end => passed
  const timePassed = now.getTime() >= meetingEnd.getTime();

  const effectiveStatus: 'UPCOMING' | 'COMPLETED' = timePassed ? 'COMPLETED' : meeting.status;
  const disabled = effectiveStatus === 'COMPLETED';

  const handleUpdate = () => {
    if (disabled) return;

    if (!form.date || !form.start || !form.end) {
      alert('Please fill date, start time and end time');
      return;
    }

    onUpdate(meeting.id, {
      date: form.date,
      link: form.link,
      start: form.start,
      end: form.end,
      reminder: form.reminder,
      members: form.members,
      description: form.description,
    });

    onClose();
  };

  return (
    <Modal open={open} onClose={onClose} title={meeting.title} maxWidth="xs">
      <div className="p-2">
        {/* Inputs (same order like image) */}
        <div className="flex flex-col gap-3">
          {/* Date */}
          <TextField
            type="date"
            value={form.date}
            onChange={(e) => setForm((p) => ({ ...p, date: e.target.value }))}
            disabled={disabled}
            fullWidth
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <CalendarMonthIcon fontSize="small" />
                </InputAdornment>
              ),
            }}
          />

          {/* Link */}
          <TextField
            value={form.link}
            onChange={(e) => setForm((p) => ({ ...p, link: e.target.value }))}
            disabled={disabled}
            placeholder="Meeting link"
            fullWidth
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <LinkIcon fontSize="small" />
                </InputAdornment>
              ),
            }}
          />

          {/* Start / End time row */}
          <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 20px 1fr', gap: 1, alignItems: 'center' }}>
            <TextField
              type="time"
              value={form.start}
              onChange={(e) => setForm((p) => ({ ...p, start: e.target.value }))}
              disabled={disabled}
              fullWidth
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <AccessTimeIcon fontSize="small" />
                  </InputAdornment>
                ),
              }}
            />
            <div className="text-center text-green-600 font-bold">—</div>
            <TextField
              type="time"
              value={form.end}
              onChange={(e) => setForm((p) => ({ ...p, end: e.target.value }))}
              disabled={disabled}
              fullWidth
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <AccessTimeIcon fontSize="small" />
                  </InputAdornment>
                ),
              }}
            />
          </Box>

          {/* Reminder */}
          <FormControl fullWidth disabled={disabled}>
            <InputLabel id="reminder-label">Reminder</InputLabel>
            <Select
              labelId="reminder-label"
              label="Reminder"
              value={form.reminder}
              onChange={(e) => setForm((p) => ({ ...p, reminder: e.target.value as string }))}
              startAdornment={
                <InputAdornment position="start" sx={{ ml: 0.5 }}>
                  <NotificationsNoneIcon fontSize="small" />
                </InputAdornment>
              }
            >
              {REMINDERS.map((r) => (
                <MenuItem key={r.value} value={r.value}>
                  {r.label}
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          {/* Members */}
          <FormControl fullWidth disabled={disabled}>
            <InputLabel id="members-label">Members</InputLabel>
            <Select
              labelId="members-label"
              label="Members"
              multiple
              value={form.members}
              onChange={(e) => setForm((p) => ({ ...p, members: e.target.value as number[] }))}
              renderValue={(selected) =>
                (selected as number[]).map((id) => memberNameById.get(id) ?? `#${id}`).join(', ')
              }
              startAdornment={
                <InputAdornment position="start" sx={{ ml: 0.5 }}>
                  <GroupIcon fontSize="small" />
                </InputAdornment>
              }
            >
              {MEMBERS.map((m) => (
                <MenuItem key={m.id} value={m.id}>
                  {m.name}
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          {/* Chips preview like design */}
          <div className="flex flex-wrap gap-2 -mt-1">
            {(form.members || []).map((id) => (
              <div key={id} className="flex items-center gap-2 bg-gray-100 rounded-full px-3 py-1 text-sm">
                <span className="w-2 h-2 rounded-full bg-gray-400" />
                <span className="text-gray-700">{memberNameById.get(id) ?? `#${id}`}</span>
              </div>
            ))}
          </div>

          {/* Description */}
          <TextField
            value={form.description}
            onChange={(e) => setForm((p) => ({ ...p, description: e.target.value }))}
            disabled={disabled}
            fullWidth
            multiline
            rows={3}
            placeholder="Description"
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <NotesIcon fontSize="small" />
                </InputAdornment>
              ),
            }}
          />

          {/* Update button (disabled when completed) */}
          <div className="flex justify-end mt-2">
            <Button onClick={handleUpdate} className="px-10" disabled={disabled}>
              Update
            </Button>
          </div>
        </div>
      </div>
    </Modal>
  );
};

export default MeetingModal;

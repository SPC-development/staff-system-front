// 'use client';

// import React, { useEffect, useMemo, useState } from 'react';
// import {
//   Box,
//   Button,
//   CircularProgress,
//   Paper,
//   Stack,
//   ToggleButton,
//   ToggleButtonGroup,
//   Typography,
// } from '@mui/material';
// import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
// import ChevronRightIcon from '@mui/icons-material/ChevronRight';
// import AddIcon from '@mui/icons-material/Add';

// import MeetingCard, { Meeting } from './MeetingCard';
// import MeetingModal from './MeetingModal';
// import CreateMeetingForm from './NewMeeting/CreateMeetingForm';
// import SuccessModal from './NewMeeting/SuccessModal';
// import { MeetingsList } from '@/mock/MeetingsList';

// /** ---------------- helpers (simple, inside same file) ---------------- */
// function pad(n: number) {
//   return String(n).padStart(2, '0');
// }
// function toYMD(d: Date) {
//   return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
// }
// function formatMonthYear(d: Date) {
//   return d.toLocaleDateString(undefined, { month: 'long', year: 'numeric' });
// }
// function addDays(d: Date, n: number) {
//   const x = new Date(d);
//   x.setDate(x.getDate() + n);
//   return x;
// }
// function startOfWeekMonday(d: Date) {
//   const x = new Date(d);
//   const day = x.getDay(); // 0 Sun..6 Sat
//   const diff = (day === 0 ? -6 : 1) - day; // Monday start
//   x.setDate(x.getDate() + diff);
//   x.setHours(0, 0, 0, 0);
//   return x;
// }
// function startOfMonthGrid(d: Date) {
//   const first = new Date(d.getFullYear(), d.getMonth(), 1);
//   const day = first.getDay(); // 0 Sun..6 Sat
//   const mondayIndex = day === 0 ? 6 : day - 1; // Mon=0..Sun=6
//   return addDays(first, -mondayIndex);
// }
// function timeToMinutes(t: string) {
//   const [hh, mm] = t.split(':').map(Number);
//   return hh * 60 + mm;
// }
// function isSameDay(a: Date, b: Date) {
//   return a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
// }
// function getStatusFromDateTime(date: string, end: string): 'UPCOMING' | 'COMPLETED' {
//   const endDateTime = new Date(`${date}T${end}:00`);
//   return endDateTime.getTime() < Date.now() ? 'COMPLETED' : 'UPCOMING';
// }

// /** ---------------- component ---------------- */
// const Meetings: React.FC = () => {
//   const [view, setView] = useState<'week' | 'month'>('month');

//   // used for month navigation OR week navigation
//   const [cursorDate, setCursorDate] = useState<Date>(new Date());

//   const [meetings, setMeetings] = useState<Meeting[]>(() => [...MeetingsList]);

//   const [loading, setLoading] = useState(true);

//   const [selectedMeeting, setSelectedMeeting] = useState<Meeting | null>(null);
//   const [openDetails, setOpenDetails] = useState(false);

//   const [showCreateForm, setShowCreateForm] = useState(false);
//   const [openSuccess, setOpenSuccess] = useState(false);

//   // ✅ Load meetings (optional API)
//   useEffect(() => {
//     const load = async () => {
//       setLoading(true);
//       try {
//         const res = await fetch('/api/meetings');
//         if (res.ok) {
//           const data = (await res.json()) as Meeting[];
//           setMeetings(data);
//         }
//       } catch {
//         // no API yet -> keep dummy data
//       } finally {
//         setLoading(false);
//       }
//     };
//     load();
//   }, []);

//   const handleUpdateMeeting = (id: string, patch: Partial<Meeting>) => {
//     setMeetings((prev) => prev.map((m) => (m.id === id ? { ...m, ...patch } : m)));
//   };

//   const handleCardClick = (m: Meeting) => {
//     setSelectedMeeting(m);
//     setOpenDetails(true);
//   };

//   const handleCreateMeeting = (data: any) => {
//     const dateObj = data.meetingDate?.toDate?.() ?? data.meetingDate;
//     const startObj = data.meetingStartTime?.toDate?.() ?? data.meetingStartTime;
//     const endObj = data.meetingEndTime?.toDate?.() ?? data.meetingEndTime;

//     if (!dateObj || !startObj || !endObj) return;

//     const date = new Date(dateObj);
//     const start = new Date(startObj);
//     const end = new Date(endObj);

//     const ymd = toYMD(date);
//     const startStr = `${pad(start.getHours())}:${pad(start.getMinutes())}`;
//     const endStr = `${pad(end.getHours())}:${pad(end.getMinutes())}`;

//     const newMeeting: Meeting = {
//       id: String(Date.now()),
//       title: data.meetingTitle,
//       date: ymd,
//       start: startStr,
//       end: endStr,
//       link: data.meetingLink || '',
//       description: data.meetingDescription || '',
//       status: getStatusFromDateTime(ymd, endStr),
//     };

//     setMeetings((prev) => [newMeeting, ...prev]);
//     setShowCreateForm(false);
//     setOpenSuccess(true);
//   };

//   /** ---------------- Month View data ---------------- */
//   const monthGridStart = useMemo(() => startOfMonthGrid(cursorDate), [cursorDate]);
//   const monthDays = useMemo(() => Array.from({ length: 42 }, (_, i) => addDays(monthGridStart, i)), [monthGridStart]);

//   /** ---------------- Week View data ---------------- */
//   const weekStart = useMemo(() => startOfWeekMonday(cursorDate), [cursorDate]);
//   const weekDays = useMemo(() => Array.from({ length: 7 }, (_, i) => addDays(weekStart, i)), [weekStart]);

//   /** Week time range like screenshot */
//   const START_HOUR = 8;
//   const END_HOUR = 20; // 3 PM
//   const HOUR_ROW_H = 70; // px height per hour (nice spacing)

//   function goPrev() {
//     if (view === 'month') setCursorDate(new Date(cursorDate.getFullYear(), cursorDate.getMonth() - 1, 1));
//     else setCursorDate(addDays(cursorDate, -7));
//   }
//   function goNext() {
//     if (view === 'month') setCursorDate(new Date(cursorDate.getFullYear(), cursorDate.getMonth() + 1, 1));
//     else setCursorDate(addDays(cursorDate, 7));
//   }

//   return (
//     <Box sx={{ p: 2 }}>
//       {/* Header */}
//       <Typography variant="h6" sx={{ fontWeight: 800, mb: 2 }}>
//         Meetings
//       </Typography>

//       <Paper sx={{ p: 2, borderRadius: 3 }}>
//         {/* Top Controls (month text + toggle + new meeting) */}
//         <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
//           <Stack direction="row" spacing={1} alignItems="center">
//             <Button variant="text" onClick={goPrev} sx={{ minWidth: 0 }}>
//               <ChevronLeftIcon />
//             </Button>

//             <Typography sx={{ fontWeight: 700, color: '#0E9F6E' }}>
//               {view === 'month' ? formatMonthYear(cursorDate) : formatMonthYear(weekStart)}
//             </Typography>

//             <Button variant="text" onClick={goNext} sx={{ minWidth: 0 }}>
//               <ChevronRightIcon />
//             </Button>
//           </Stack>

//           {!showCreateForm && (
//             <Stack direction="row" spacing={1} alignItems="center">
//               <ToggleButtonGroup
//                 size="small"
//                 exclusive
//                 value={view}
//                 onChange={(_, v) => v && setView(v)}
//                 sx={{ bgcolor: '#F3F4F6', p: 0.5, borderRadius: 2 }}
//               >
//                 <ToggleButton value="week" sx={{ border: 0, borderRadius: 1.5, textTransform: 'none' }}>
//                   Week
//                 </ToggleButton>
//                 <ToggleButton value="month" sx={{ border: 0, borderRadius: 1.5, textTransform: 'none' }}>
//                   Month
//                 </ToggleButton>
//               </ToggleButtonGroup>

//               <Button
//                 variant="contained"
//                 startIcon={<AddIcon />}
//                 sx={{ borderRadius: 2, bgcolor: '#0E9F6E', '&:hover': { bgcolor: '#0b7a54' } }}
//                 onClick={() => setShowCreateForm(true)}
//               >
//                 New Meeting
//               </Button>
//             </Stack>
//           )}
//         </Box>

//         {/* Body */}
//         {showCreateForm ? (
//           <>
//             <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
//               <Typography sx={{ fontWeight: 800 }}>New Meeting</Typography>
//               <Button variant="outlined" onClick={() => setShowCreateForm(false)}>
//                 Back
//               </Button>
//             </Box>
//             <CreateMeetingForm onSubmit={handleCreateMeeting} />
//           </>
//         ) : loading ? (
//           // ✅ calendar appears when meetings are loaded
//           <Box sx={{ py: 10, display: 'flex', justifyContent: 'center' }}>
//             <CircularProgress />
//           </Box>
//         ) : view === 'month' ? (
//           /** ---------------- Month Calendar ---------------- */
//           <Box>
//             {/* Weekday headers */}
//             <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 2, mb: 1, px: 0.5 }}>
//               {['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'].map((d) => (
//                 <Typography key={d} variant="caption" sx={{ color: 'grey.500', fontWeight: 700 }}>
//                   {d}
//                 </Typography>
//               ))}
//             </Box>

//             {/* Grid */}
//             <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 2 }}>
//               {monthDays.map((day) => {
//                 const ymd = toYMD(day);
//                 const inMonth = day.getMonth() === cursorDate.getMonth();
//                 const today = isSameDay(day, new Date());

//                 const dayMeetings = meetings.filter((m) => m.date === ymd).slice(0, 3); // keep it clean (like design)

//                 return (
//                   <Box
//                     key={ymd}
//                     sx={{
//                       minHeight: 120,
//                       borderRadius: 2,
//                       bgcolor: '#F9FAFB',
//                       px: 1,
//                       py: 1,
//                       opacity: inMonth ? 1 : 0.45,
//                       position: 'relative',
//                     }}
//                   >
//                     {/* date number (top-right) */}
//                     <Box sx={{ display: 'flex', justifyContent: 'flex-end' }}>
//                       <Box
//                         sx={{
//                           width: 22,
//                           height: 22,
//                           borderRadius: '999px',
//                           display: 'flex',
//                           alignItems: 'center',
//                           justifyContent: 'center',
//                           bgcolor: today ? '#0E9F6E' : 'transparent',
//                           color: today ? 'white' : 'grey.600',
//                           fontWeight: 700,
//                           fontSize: 12,
//                         }}
//                       >
//                         {day.getDate()}
//                       </Box>
//                     </Box>

//                     {/* meeting chips */}
//                     <Box sx={{ mt: 1 }}>
//                       {dayMeetings.map((m) => (
//                         <MeetingCard key={m.id} meeting={m} variant="month" onClick={handleCardClick} />
//                       ))}
//                     </Box>
//                   </Box>
//                 );
//               })}
//             </Box>
//           </Box>
//         ) : (
//           /** ---------------- Week Calendar (time grid) ---------------- */
//           <Box
//             sx={{
//               // ✅ Week view scrolls inside, not the whole page
//               height: 'calc(100vh - 260px)', // adjust if needed
//               overflow: 'auto',
//               borderRadius: 2,
//             }}
//           >
//             <Box sx={{ overflowX: 'auto' }}>
//               {/* Header row */}
//               <Box
//                 sx={{
//                   display: 'grid',
//                   gridTemplateColumns: '90px repeat(7, minmax(140px, 1fr))',
//                   gap: 2,
//                   mb: 1,
//                   alignItems: 'end',
//                 }}
//               >
//                 <Box />
//                 {weekDays.map((d) => {
//                   const today = isSameDay(d, new Date());
//                   return (
//                     <Box key={toYMD(d)} sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
//                       <Typography variant="caption" sx={{ color: 'grey.500', fontWeight: 700 }}>
//                         {d.toLocaleDateString(undefined, { weekday: 'short' }).toUpperCase()}
//                       </Typography>
//                       <Box
//                         sx={{
//                           width: 22,
//                           height: 22,
//                           borderRadius: '999px',
//                           display: 'flex',
//                           alignItems: 'center',
//                           justifyContent: 'center',
//                           bgcolor: today ? '#0E9F6E' : 'transparent',
//                           color: today ? 'white' : 'grey.700',
//                           fontWeight: 700,
//                           fontSize: 12,
//                         }}
//                       >
//                         {d.getDate()}
//                       </Box>
//                     </Box>
//                   );
//                 })}
//               </Box>

//               {/* Grid */}
//               <Box
//                 sx={{
//                   display: 'grid',
//                   gridTemplateColumns: '90px repeat(7, minmax(140px, 1fr))',
//                   gap: 2,
//                 }}
//               >
//                 {/* time labels */}
//                 <Box>
//                   {Array.from({ length: END_HOUR - START_HOUR + 1 }, (_, i) => START_HOUR + i).map((h) => {
//                     const ampm = h < 12 ? 'AM' : 'PM';
//                     const hr = h <= 12 ? h : h - 12;
//                     return (
//                       <Box key={h} sx={{ height: HOUR_ROW_H, display: 'flex', alignItems: 'flex-start' }}>
//                         <Typography variant="caption" sx={{ color: 'grey.500', mt: 0.5 }}>
//                           {pad(hr)}:00 {ampm}
//                         </Typography>
//                       </Box>
//                     );
//                   })}
//                 </Box>

//                 {/* day columns */}
//                 {weekDays.map((day) => {
//                   const ymd = toYMD(day);
//                   const dayMeetings = meetings.filter((m) => m.date === ymd);

//                   return (
//                     <Box
//                       key={ymd}
//                       sx={{
//                         position: 'relative',
//                         borderRadius: 2,
//                         minHeight: (END_HOUR - START_HOUR + 1) * HOUR_ROW_H,
//                       }}
//                     >
//                       {/* background hour lines */}
//                       {Array.from({ length: END_HOUR - START_HOUR + 1 }, (_, i) => (
//                         <Box
//                           key={i}
//                           sx={{
//                             height: HOUR_ROW_H,
//                             borderTop: '1px solid',
//                             borderColor: 'divider',
//                             opacity: 0.35,
//                           }}
//                         />
//                       ))}

//                       {/* meeting blocks */}
//                       {dayMeetings.map((m) => {
//                         const startMin = timeToMinutes(m.start);
//                         const endMin = timeToMinutes(m.end);

//                         const dayStartMin = START_HOUR * 60;
//                         const dayEndMin = (END_HOUR + 1) * 60;

//                         // clamp to visible window
//                         const s = Math.max(startMin, dayStartMin);
//                         const e = Math.min(endMin, dayEndMin);
//                         const top = ((s - dayStartMin) / 60) * HOUR_ROW_H;
//                         const height = Math.max(52, ((e - s) / 60) * HOUR_ROW_H);

//                         return (
//                           <Box
//                             key={m.id}
//                             sx={{
//                               position: 'absolute',
//                               top: top + 8,
//                               left: 10,
//                               right: 10,
//                             }}
//                           >
//                             <MeetingCard meeting={m} variant="week" onClick={handleCardClick} style={{ height }} />
//                           </Box>
//                         );
//                       })}
//                     </Box>
//                   );
//                 })}
//               </Box>
//             </Box>
//           </Box>
//         )}
//       </Paper>

//       {/* Details modal */}
//       <MeetingModal
//         open={openDetails}
//         onClose={() => setOpenDetails(false)}
//         meeting={selectedMeeting}
//         onUpdate={handleUpdateMeeting}
//       />

//       {/* Success modal */}
//       <SuccessModal open={openSuccess} onClose={() => setOpenSuccess(false)} />
//     </Box>
//   );
// };

// export default Meetings;

'use client';

import React, { useMemo, useState } from 'react';
import {
  Box,
  Button,
  CircularProgress,
  Paper,
  Stack,
  ToggleButton,
  ToggleButtonGroup,
  Typography,
} from '@mui/material';
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import AddIcon from '@mui/icons-material/Add';

import MeetingCard, { Meeting } from './MeetingCard';
import MeetingModal from './MeetingModal';
import CreateMeetingForm from './NewMeeting/CreateMeetingForm';
import SuccessModal from './NewMeeting/SuccessModal';
import useMeetings, { getStatusFromDateTime } from './Hooks/useMeeting';

/** ---------------- small helpers ---------------- */
function pad(n: number) {
  return String(n).padStart(2, '0');
}
function toYMD(d: Date) {
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}
function formatMonthYear(d: Date) {
  return d.toLocaleDateString(undefined, { month: 'long', year: 'numeric' });
}
function addDays(d: Date, n: number) {
  const x = new Date(d);
  x.setDate(x.getDate() + n);
  return x;
}
function startOfWeekMonday(d: Date) {
  const x = new Date(d);
  const day = x.getDay(); // 0 Sun..6 Sat
  const diff = (day === 0 ? -6 : 1) - day; // Monday start
  x.setDate(x.getDate() + diff);
  x.setHours(0, 0, 0, 0);
  return x;
}
function startOfMonthGrid(d: Date) {
  const first = new Date(d.getFullYear(), d.getMonth(), 1);
  const day = first.getDay(); // 0 Sun..6 Sat
  const mondayIndex = day === 0 ? 6 : day - 1; // Mon=0..Sun=6
  return addDays(first, -mondayIndex);
}
function timeToMinutes(t: string) {
  const [hh, mm] = t.split(':').map(Number);
  return hh * 60 + mm;
}
function isSameDay(a: Date, b: Date) {
  return a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
}

const Meetings: React.FC = () => {
  // ✅ meetings logic in hook
  const {
    loading,
    meetings,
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
  } = useMeetings();

  // ✅ UI state stays in component
  const [view, setView] = useState<'week' | 'month'>('month');
  const [cursorDate, setCursorDate] = useState<Date>(new Date());

  /** Month view data */
  const monthGridStart = useMemo(() => startOfMonthGrid(cursorDate), [cursorDate]);
  const monthDays = useMemo(() => Array.from({ length: 42 }, (_, i) => addDays(monthGridStart, i)), [monthGridStart]);

  /** Week view data */
  const weekStart = useMemo(() => startOfWeekMonday(cursorDate), [cursorDate]);
  const weekDays = useMemo(() => Array.from({ length: 7 }, (_, i) => addDays(weekStart, i)), [weekStart]);

  // ✅ Week view time range: 8 AM → 8 PM
  const START_HOUR = 8;
  const END_HOUR = 20;
  const HOUR_ROW_H = 70;

  function goPrev() {
    if (view === 'month') setCursorDate(new Date(cursorDate.getFullYear(), cursorDate.getMonth() - 1, 1));
    else setCursorDate(addDays(cursorDate, -7));
  }
  function goNext() {
    if (view === 'month') setCursorDate(new Date(cursorDate.getFullYear(), cursorDate.getMonth() + 1, 1));
    else setCursorDate(addDays(cursorDate, 7));
  }

  const handleCreateMeeting = (data: any) => {
    const dateObj = data.meetingDate?.toDate?.() ?? data.meetingDate;
    const startObj = data.meetingStartTime?.toDate?.() ?? data.meetingStartTime;
    const endObj = data.meetingEndTime?.toDate?.() ?? data.meetingEndTime;
    if (!dateObj || !startObj || !endObj) return;

    const date = new Date(dateObj);
    const start = new Date(startObj);
    const end = new Date(endObj);

    const ymd = toYMD(date);
    const startStr = `${pad(start.getHours())}:${pad(start.getMinutes())}`;
    const endStr = `${pad(end.getHours())}:${pad(end.getMinutes())}`;

    const newMeeting: Meeting = {
      id: String(Date.now()),
      title: data.meetingTitle,
      date: ymd,
      start: startStr,
      end: endStr,
      link: data.meetingLink || '',
      description: data.meetingDescription || '',
      reminder: data.meetingReminder || '1_hour',
      members: data.members || [],
      status: getStatusFromDateTime(ymd, endStr),
    };

    createMeeting(newMeeting);
  };

  return (
    <Box sx={{ p: 2 }}>
      <Typography variant="h6" sx={{ fontWeight: 800, mb: 2 }}>
        Meetings
      </Typography>

      <Paper sx={{ p: 2, borderRadius: 3 }}>
        {/* Top controls */}
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
          <Stack direction="row" spacing={1} alignItems="center">
            <Button variant="text" onClick={goPrev} sx={{ minWidth: 0 }}>
              <ChevronLeftIcon />
            </Button>

            <Typography sx={{ fontWeight: 700, color: '#0E9F6E' }}>
              {view === 'month' ? formatMonthYear(cursorDate) : formatMonthYear(weekStart)}
            </Typography>

            <Button variant="text" onClick={goNext} sx={{ minWidth: 0 }}>
              <ChevronRightIcon />
            </Button>
          </Stack>

          {!showCreateForm && (
            <Stack direction="row" spacing={1} alignItems="center">
              <ToggleButtonGroup
                size="small"
                exclusive
                value={view}
                onChange={(_, v) => v && setView(v)}
                sx={{ bgcolor: '#F3F4F6', p: 0.5, borderRadius: 2 }}
              >
                <ToggleButton value="week" sx={{ border: 0, borderRadius: 1.5, textTransform: 'none' }}>
                  Week
                </ToggleButton>
                <ToggleButton value="month" sx={{ border: 0, borderRadius: 1.5, textTransform: 'none' }}>
                  Month
                </ToggleButton>
              </ToggleButtonGroup>

              <Button
                variant="contained"
                startIcon={<AddIcon />}
                sx={{ borderRadius: 2, bgcolor: '#0E9F6E', '&:hover': { bgcolor: '#0b7a54' } }}
                onClick={() => setShowCreateForm(true)}
              >
                New Meeting
              </Button>
            </Stack>
          )}
        </Box>

        {/* Body */}
        {showCreateForm ? (
          <>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
              <Typography sx={{ fontWeight: 800 }}>New Meeting</Typography>
              <Button variant="outlined" onClick={() => setShowCreateForm(false)}>
                Back
              </Button>
            </Box>

            <CreateMeetingForm onSubmit={handleCreateMeeting} />
          </>
        ) : loading ? (
          <Box sx={{ py: 10, display: 'flex', justifyContent: 'center' }}>
            <CircularProgress />
          </Box>
        ) : view === 'month' ? (
          /** ---------------- Month view ---------------- */
          <Box>
            <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 2, mb: 1, px: 0.5 }}>
              {['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'].map((d) => (
                <Typography key={d} variant="caption" sx={{ color: 'grey.500', fontWeight: 700 }}>
                  {d}
                </Typography>
              ))}
            </Box>

            <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 2 }}>
              {monthDays.map((day) => {
                const ymd = toYMD(day);
                const inMonth = day.getMonth() === cursorDate.getMonth();
                const today = isSameDay(day, new Date());

                const dayMeetings = meetings.filter((m) => m.date === ymd).slice(0, 3);

                return (
                  <Box
                    key={ymd}
                    sx={{
                      minHeight: 120,
                      borderRadius: 2,
                      bgcolor: '#F9FAFB',
                      px: 1,
                      py: 1,
                      opacity: inMonth ? 1 : 0.45,
                      position: 'relative',
                    }}
                  >
                    <Box sx={{ display: 'flex', justifyContent: 'flex-end' }}>
                      <Box
                        sx={{
                          width: 22,
                          height: 22,
                          borderRadius: '999px',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          bgcolor: today ? '#0E9F6E' : 'transparent',
                          color: today ? 'white' : 'grey.600',
                          fontWeight: 700,
                          fontSize: 12,
                        }}
                      >
                        {day.getDate()}
                      </Box>
                    </Box>

                    <Box sx={{ mt: 1 }}>
                      {dayMeetings.map((m) => (
                        <MeetingCard key={m.id} meeting={m} variant="month" onClick={openMeeting} />
                      ))}
                    </Box>
                  </Box>
                );
              })}
            </Box>
          </Box>
        ) : (
          /** ---------------- Week view (scrollable inside) ---------------- */
          <Box
            sx={{
              height: 'calc(100vh - 260px)',
              overflow: 'auto',
              borderRadius: 2,
            }}
          >
            <Box sx={{ minWidth: 1100 }}>
              {/* Header row */}
              <Box
                sx={{
                  display: 'grid',
                  gridTemplateColumns: '90px repeat(7, minmax(140px, 1fr))',
                  gap: 2,
                  mb: 1,
                  alignItems: 'end',
                  position: 'sticky',
                  top: 0,
                  bgcolor: 'white',
                  zIndex: 5,
                  pt: 1,
                }}
              >
                <Box />
                {weekDays.map((d) => {
                  const today = isSameDay(d, new Date());
                  return (
                    <Box key={toYMD(d)} sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <Typography variant="caption" sx={{ color: 'grey.500', fontWeight: 700 }}>
                        {d.toLocaleDateString(undefined, { weekday: 'short' }).toUpperCase()}
                      </Typography>
                      <Box
                        sx={{
                          width: 22,
                          height: 22,
                          borderRadius: '999px',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          bgcolor: today ? '#0E9F6E' : 'transparent',
                          color: today ? 'white' : 'grey.700',
                          fontWeight: 700,
                          fontSize: 12,
                        }}
                      >
                        {d.getDate()}
                      </Box>
                    </Box>
                  );
                })}
              </Box>

              {/* Grid */}
              <Box sx={{ display: 'grid', gridTemplateColumns: '90px repeat(7, minmax(140px, 1fr))', gap: 2 }}>
                {/* time labels */}
                <Box>
                  {Array.from({ length: END_HOUR - START_HOUR + 1 }, (_, i) => START_HOUR + i).map((h) => {
                    const ampm = h < 12 ? 'AM' : 'PM';
                    const hr = h <= 12 ? h : h - 12;
                    return (
                      <Box key={h} sx={{ height: HOUR_ROW_H, display: 'flex', alignItems: 'flex-start' }}>
                        <Typography variant="caption" sx={{ color: 'grey.500', mt: 0.5 }}>
                          {pad(hr)}:00 {ampm}
                        </Typography>
                      </Box>
                    );
                  })}
                </Box>

                {/* day columns */}
                {weekDays.map((day) => {
                  const ymd = toYMD(day);
                  const dayMeetings = meetings.filter((m) => m.date === ymd);

                  return (
                    <Box
                      key={ymd}
                      sx={{
                        position: 'relative',
                        borderRadius: 2,
                        minHeight: (END_HOUR - START_HOUR + 1) * HOUR_ROW_H,
                      }}
                    >
                      {Array.from({ length: END_HOUR - START_HOUR + 1 }, (_, i) => (
                        <Box
                          key={i}
                          sx={{
                            height: HOUR_ROW_H,
                            borderTop: '1px solid',
                            borderColor: 'divider',
                            opacity: 0.35,
                          }}
                        />
                      ))}

                      {dayMeetings.map((m) => {
                        const startMin = timeToMinutes(m.start);
                        const endMin = timeToMinutes(m.end);

                        const dayStartMin = START_HOUR * 60;
                        const dayEndMin = (END_HOUR + 1) * 60;

                        const s = Math.max(startMin, dayStartMin);
                        const e = Math.min(endMin, dayEndMin);

                        const top = ((s - dayStartMin) / 60) * HOUR_ROW_H;
                        const height = Math.max(52, ((e - s) / 60) * HOUR_ROW_H);

                        return (
                          <Box
                            key={m.id}
                            sx={{
                              position: 'absolute',
                              top: top + 8,
                              left: 10,
                              right: 10,
                            }}
                          >
                            <MeetingCard meeting={m} variant="week" onClick={openMeeting} style={{ height }} />
                          </Box>
                        );
                      })}
                    </Box>
                  );
                })}
              </Box>
            </Box>
          </Box>
        )}
      </Paper>

      {/* Details modal */}
      <MeetingModal open={openDetails} onClose={closeMeeting} meeting={selectedMeeting} onUpdate={updateMeeting} />

      {/* Success modal */}
      <SuccessModal open={openSuccess} onClose={() => setOpenSuccess(false)} />
    </Box>
  );
};

export default Meetings;

'use client';

import React, { Fragment, useState } from 'react';
import { Calendar as MyCalendar, momentLocalizer, Views } from 'react-big-calendar';
import moment from 'moment';
import 'react-big-calendar/lib/css/react-big-calendar.css';
import CalendarToolbar from './CalendarToulBar';
import Meeting from '@/interfaces/Meeting';
import MeetingModal from './MeetingModal';

const localizer = momentLocalizer(moment); // or globalizeLocalizer
interface Event {
  id: string;
  title: string;
  start: Date;
  end: Date;
}

interface CalendarProps {
  events: Event[];
}

const CustomWeekHeader = ({ date }: { date: Date }) => {
  const isToday = moment().isSame(date, 'day');
  const dayName = moment(date).format('ddd');
  const dayNumber = moment(date).format('DD');

  return (
    <div className="p-2 flex items-center space-x-2">
      <span className="font-light uppercase">{dayName}</span>
      <span
        className={`w-8 h-8 flex items-center justify-center font-light ${
          isToday ? 'bg-primary-default font-light rounded-full' : ''
        }`}
      >
        {dayNumber}
      </span>
    </div>
  );
};
const MonthHeader = ({ label }: { label: string }) => {
  // Display uppercase day names in headers
  return <div className="font-light uppercase">{label}</div>;
};
const handleSave = (updatedMeeting: Meeting) => {
  // const updatedMeetings = events.map((event) => (event.id === updatedEvent.id ? updatedEvent : event));
  // setEvents(updatedEvents);
};
const Calendar: React.FC<CalendarProps> = ({ events }) => {
  const [selectedMeeting, setSelectedMeeting] = useState<Event | null>(null);
  const [open, setOpen] = useState(false);
  const [expandedEvents, setExpandedEvents] = useState<Record<string, boolean>>({});
  const handleSelectEvent = (meeting: Event) => {
    setSelectedMeeting(meeting);
    setOpen(true);
  };

  // Close modal
  const handleClose = () => {
    setOpen(false);
    setSelectedMeeting(null);
  };
  // Toggle the "Show More" event for a specific day
  const handleShowMoreClick = (date: string) => {
    setExpandedEvents((prev: any) => ({
      ...prev,
      [date]: !prev[date], // Toggle visibility
    }));
  };

  // Custom rendering for month view events
  const EventRenderer = (events: Event[], date: string) => {
    const visibleEvents = events.slice(0, 1); // Display only 1 events by default
    const showMore = events.length > 1;

    return (
      <div>
        {visibleEvents.map((event, idx) => (
          <div key={idx} className="rbc-event">
            {event.title}
          </div>
        ))}
        {showMore && !expandedEvents[date] && (
          <button className="show-more-btn" onClick={() => handleShowMoreClick(date)}>
            Show More
          </button>
        )}
        {expandedEvents[date] && (
          <Fragment>
            {events.slice(2).map((event, idx) => (
              <div key={idx} className="rbc-event">
                {event.title}
              </div>
            ))}
            <button className="show-more-btn" onClick={() => handleShowMoreClick(date)}>
              Show Less
            </button>
          </Fragment>
        )}
      </div>
    );
  };
  const currentYear = new Date().getFullYear();
  const eventStyleGetter = () => {
    return {
      style: {
        backgroundColor: '#2fb896', // green color for all events
        borderRadius: '4px',
        color: '#495057',
        padding: '4px',
        border: 'none',
      },
    };
  };

  return (
    <div className="myCustomHeight">
      <MyCalendar
        localizer={localizer}
        events={events}
        eventPropGetter={eventStyleGetter}
        startAccessor="start"
        endAccessor="end"
        min={new Date(currentYear, 0, 1, 8, 0)}
        max={new Date(currentYear, 0, 1, 16, 0)}
        style={{ height: 500 }}
        views={['week', 'month']} // Limit views to week and month
        defaultView={Views.WEEK}
        components={{
          toolbar: CalendarToolbar,
          week: {
            header: ({ date }: { date: Date }) => <CustomWeekHeader date={date} />,
          },
          month: {
            header: MonthHeader,
            dateCellWrapper: ({ children, value }: { children: React.ReactNode; value: Date }) => {
              const dateStr = moment(value).format('YYYY-MM-DD');
              const eventsForThisDay = events.filter((event) => moment(event.start).isSame(value, 'day'));

              return (
                <div className="custom-date-cell">
                  {children}
                  {EventRenderer(eventsForThisDay, dateStr)}
                </div>
              );
            },
          },
        }}
        onSelectEvent={handleSelectEvent} // Open modal on click
      />
      {/* Meeting Details Modal */}
      <MeetingModal open={open} onClose={handleClose} event={selectedMeeting} onSave={handleSave} />
    </div>
  );
};
export default Calendar;

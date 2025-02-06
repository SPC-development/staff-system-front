'use client';

import React, { useState } from 'react';
import { Calendar, momentLocalizer, Views } from 'react-big-calendar';
import moment from 'moment';
import 'react-big-calendar/lib/css/react-big-calendar.css';
import CustomToolbar from './CalendarCustomToolBar';

// Setup the localizer by providing the moment (or globalize, or Luxon) Object
// to the correct localizer.
const localizer = momentLocalizer(moment); // or globalizeLocalizer
interface Event {
  title: string;
  start: Date;
  end: Date;
}

interface MyCalendarProps {
  myEventsList: Event[];
}

const CustomWeekHeader = ({ date }: { label: string; date: Date }) => {
  const isToday = moment().isSame(date, 'day');
  const dayName = moment(date).format('ddd');
  const dayNumber = moment(date).format('DD');

  return (
    <div className="p-2 flex items-center space-x-2">
      <span className="font-light uppercase ">{dayName}</span>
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
const CustomMonthHeader = ({ label }: { label: string }) => {
  // Display uppercase day names in headers
  return <div className="font-light uppercase">{label}</div>;
};

const MyCalendar: React.FC<MyCalendarProps> = ({ myEventsList }) => {
  const [expandedEvents, setExpandedEvents] = useState<Record<string, boolean>>({});
  console.log(expandedEvents);
  // Toggle the "Show More" event for a specific day
  const handleShowMoreClick = (date: string) => {
    setExpandedEvents((prev: any) => ({
      ...prev,
      [date]: !prev[date], // Toggle visibility
    }));
  };

  // Custom rendering for month view events
  const customEventRenderer = (events: Event[], date: string) => {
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
          <>
            {events.slice(2).map((event, idx) => (
              <div key={idx} className="rbc-event">
                {event.title}
              </div>
            ))}
            <button className="show-more-btn" onClick={() => handleShowMoreClick(date)}>
              Show Less
            </button>
          </>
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
      <Calendar
        localizer={localizer}
        events={myEventsList}
        eventPropGetter={eventStyleGetter}
        startAccessor="start"
        endAccessor="end"
        min={new Date(currentYear, 0, 1, 8, 0)}
        max={new Date(currentYear, 0, 1, 16, 0)}
        style={{ height: 500 }}
        views={['week', 'month']} // Limit views to week and month
        defaultView={Views.WEEK}
        components={{
          toolbar: CustomToolbar,
          week: {
            header: (props: { label: string; date: Date }) => (
              <CustomWeekHeader label={props.label} date={props.date} />
            ),
          },
          month: {
            header: CustomMonthHeader,
            dateCellWrapper: ({ children, value }: { children: React.ReactNode; value: Date }) => {
              const dateStr = moment(value).format('YYYY-MM-DD');
              const eventsForThisDay = myEventsList.filter((event) => moment(event.start).isSame(value, 'day'));

              return (
                <div className="custom-date-cell">
                  {children}
                  {customEventRenderer(eventsForThisDay, dateStr)}
                </div>
              );
            },
          },
        }}
      />
    </div>
  );
};
export default MyCalendar;

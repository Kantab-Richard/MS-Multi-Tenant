
import React from 'react';
import { Calendar, momentLocalizer } from 'react-big-calendar';
import moment from 'moment';
import 'react-big-calendar/lib/css/react-big-calendar.css';
import './SchoolCalendar.css';

const localizer = momentLocalizer(moment);

const events = [
  {
    title: 'Meeting',
    start: new Date(2024, 4, 20, 10, 0),
    end: new Date(2024, 4, 20, 11, 0),
  },
  {
    title: 'Exam',
    start: new Date(2024, 4, 22, 9, 0),
    end: new Date(2024, 4, 22, 12, 0),
  },
];

const SchoolCalendar = () => (
  <div className="calendar-container">
    <Calendar
      localizer={localizer}
      events={events}
      startAccessor="start"
      endAccessor="end"
      style={{ height: 500 }}
    />
  </div>
);

export default SchoolCalendar;

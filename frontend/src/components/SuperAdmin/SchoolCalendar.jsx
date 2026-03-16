import React from 'react';
import Calendar from 'react-calendar';
import 'react-calendar/dist/Calendar.css';

const SchoolCalendar = () => {
  return (
    <div className="bg-white p-6 rounded-md shadow-md">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold">School Events Calendar</h3>
        <div className="flex items-center">
          <button className="px-4 py-2 text-sm font-medium text-gray-600 bg-gray-200 rounded-l-md hover:bg-gray-300">
            Month
          </button>
          <button className="px-4 py-2 text-sm font-medium text-gray-600 bg-gray-200 hover:bg-gray-300">
            Week
          </button>
          <button className="px-4 py-2 text-sm font-medium text-gray-600 bg-gray-200 rounded-r-md hover:bg-gray-300">
            Day
          </button>
        </div>
      </div>
      <Calendar />
    </div>
  );
};

export default SchoolCalendar;

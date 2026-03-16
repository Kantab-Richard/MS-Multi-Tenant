import React from 'react';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
import { Doughnut } from 'react-chartjs-2';

ChartJS.register(ArcElement, Tooltip, Legend);

const TotalSubjectInEachCourses = () => {
  const data = {
    labels: ['IT', 'Computer', 'EnTC', 'Instrumentation', 'Mechanical'],
    datasets: [
      {
        label: 'Total Subject in Each Courses',
        data: [1, 2, 3, 4, 5],
        backgroundColor: [
          '#FF6384',
          '#36A2EB',
          '#FFCE56',
          '#4BC0C0',
          '#9966FF',
        ],
        hoverBackgroundColor: [
          '#FF6384',
          '#36A2EB',
          '#FFCE56',
          '#4BC0C0',
          '#9966FF',
        ],
      },
    ],
  };

  return (
    <div className="bg-white p-6 rounded-md shadow-md">
      <h3 className="text-lg font-semibold mb-4">Total Subject in Each Courses</h3>
      <Doughnut data={data} />
    </div>
  );
};

export default TotalSubjectInEachCourses;

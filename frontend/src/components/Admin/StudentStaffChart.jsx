import React from 'react';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
import { Pie } from 'react-chartjs-2';

ChartJS.register(ArcElement, Tooltip, Legend);

const StudentStaffChart = () => {
  const data = {
    labels: ['Students', 'Staffs'],
    datasets: [
      {
        label: 'Student and Staff Chart',
        data: [3, 4],
        backgroundColor: ['#FF6384', '#36A2EB'],
        hoverBackgroundColor: ['#FF6384', '#36A2EB'],
      },
    ],
  };

  return (
    <div className="bg-white p-6 rounded-md shadow-md">
      <h3 className="text-lg font-semibold mb-4">Student and Staff Chart</h3>
      <Pie data={data} />
    </div>
  );
};

export default StudentStaffChart;

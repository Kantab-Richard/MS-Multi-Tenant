import React from 'react';
import SummaryCards from '../../components/Admin/SummaryCards';
import StudentStaffChart from '../../components/Admin/StudentStaffChart';
import TotalSubjectInEachCourses from '../../components/Admin/TotalSubjectInEachCourses';

const Dashboard = () => {
  return (
    <div>
      <SummaryCards />
      <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-8">
        <StudentStaffChart />
        <TotalSubjectInEachCourses />
      </div>
    </div>
  );
};

export default Dashboard;

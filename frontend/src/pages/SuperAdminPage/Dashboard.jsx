import React, { useState } from 'react';
import Sidebar from '../../components/SuperAdmin/Sidebar';
import Navbar from '../../components/SuperAdmin/Navbar';
import SummaryCards from '../../components/SuperAdmin/SummaryCards';
import SchoolCalendar from '../../components/SuperAdmin/SchoolCalendar';

const Dashboard = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="flex h-screen bg-gray-100">
      <Sidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />
      <div className="flex-1 flex flex-col overflow-hidden lg:ml-64">
        <Navbar setSidebarOpen={setSidebarOpen} />
        <main className="flex-1 overflow-x-hidden overflow-y-auto bg-gray-200 p-6">
          <SummaryCards />
          <div className="mt-8">
            <SchoolCalendar />
          </div>
        </main>
      </div>
    </div>
  );
};

export default Dashboard;

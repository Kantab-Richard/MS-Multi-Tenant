import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from '../../components/SuperAdmin/Sidebar';
import Navbar from '../../components/SuperAdmin/Navbar';

const SuperAdminLayout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="flex h-screen bg-gray-100 font-poppins">
      <Sidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Navbar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />
        <main className="flex-1 overflow-x-hidden overflow-y-auto bg-gray-200 p-6">
            <Outlet />
        </main>
      </div>
    </div>
  );
};

export default SuperAdminLayout;

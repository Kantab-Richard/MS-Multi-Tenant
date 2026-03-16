import React from 'react';

const Navbar = ({ sidebarOpen, setSidebarOpen }) => {
  return (
    <header className="flex items-center justify-between p-4 bg-white border-b z-10">
      <div className="flex items-center">
        <button onClick={() => setSidebarOpen(!sidebarOpen)} className="text-gray-500 focus:outline-none md:hidden">
          <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M4 6h16M4 12h16M4 18h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>
        <h1 className="text-xl font-bold text-gray-800 md:ml-4">Dashboard</h1>
      </div>
      <div className="flex items-center">
        {/* Add navbar items here */}
      </div>
    </header>
  );
};

export default Navbar;

import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";

import {
  FaTachometerAlt,
  FaSchool,
  FaUsers,
  FaGraduationCap,
  FaBook,
  FaLayerGroup,
  FaChalkboard,
  FaPencilAlt,
  FaDatabase,
  FaPaperPlane,
  FaChartBar,
  FaBell,
  FaCog,
  FaCreditCard,
  FaChevronDown,
  FaChevronRight
} from "react-icons/fa";

const Sidebar = ({ sidebarOpen, setSidebarOpen }) => {

  const location = useLocation();
  const [openMenu, setOpenMenu] = useState(null);

  const toggleMenu = (menu) => {
    setOpenMenu(openMenu === menu ? null : menu);
  };

  const active = (path) =>
    location.pathname === path
      ? "bg-gray-700 text-white"
      : "text-gray-400 hover:bg-gray-700 hover:text-white";

  return (
    <>
      {/* Mobile overlay */}
      <div
        className={`fixed inset-0 bg-black bg-opacity-50 z-20 lg:hidden ${
          sidebarOpen ? "block" : "hidden"
        }`}
        onClick={() => setSidebarOpen(false)}
      ></div>

      <div
        className={`fixed inset-y-0 left-0 w-64 bg-gray-800 transform lg:translate-x-0 z-30 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >

        {/* Logo */}
        <div className="flex items-center justify-center h-16 border-b border-gray-700">
          <h1 className="text-white text-xl font-bold">Exam System</h1>
        </div>

        <nav className="p-4 space-y-2">

          {/* Dashboard */}
          <Link
            to="/dashboard"
            className={`flex items-center p-2 rounded ${active("/dashboard")}`}
          >
            <FaTachometerAlt />
            <span className="ml-3">Dashboard</span>
          </Link>

          {/* TENANTS */}
          <p className="text-gray-500 text-xs uppercase mt-6">Tenants</p>

          <Link
            to="/tenants"
            className={`flex items-center p-2 rounded ${active("/tenants")}`}
          >
            <FaSchool />
            <span className="ml-3">Tenant Schools</span>
          </Link>

          <Link
            to="/users"
            className={`flex items-center p-2 rounded ${active("/users")}`}
          >
            <FaUsers />
            <span className="ml-3">Users</span>
          </Link>

          {/* ACADEMICS */}
          <button
            onClick={() => toggleMenu("academics")}
            className="flex items-center justify-between w-full p-2 text-gray-300 hover:bg-gray-700 rounded mt-4"
          >
            <div className="flex items-center">
              <FaGraduationCap />
              <span className="ml-3">Academics</span>
            </div>

            {openMenu === "academics" ? <FaChevronDown /> : <FaChevronRight />}
          </button>

          <div
            className={`ml-6 space-y-1 overflow-hidden transition-all duration-300 ${
              openMenu === "academics" ? "max-h-40" : "max-h-0"
            }`}
          >
            <Link to="/classes" className={`flex items-center p-2 rounded ${active("/classes")}`}>
              <FaChalkboard />
              <span className="ml-2">Classes</span>
            </Link>

            <Link to="/sections" className={`flex items-center p-2 rounded ${active("/sections")}`}>
              <FaLayerGroup />
              <span className="ml-2">Sections</span>
            </Link>

            <Link to="/subjects" className={`flex items-center p-2 rounded ${active("/subjects")}`}>
              <FaBook />
              <span className="ml-2">Subjects</span>
            </Link>
          </div>

          {/* EXAMS */}
          <button
            onClick={() => toggleMenu("exams")}
            className="flex items-center justify-between w-full p-2 text-gray-300 hover:bg-gray-700 rounded"
          >
            <div className="flex items-center">
              <FaPencilAlt />
              <span className="ml-3">Exams</span>
            </div>

            {openMenu === "exams" ? <FaChevronDown /> : <FaChevronRight />}
          </button>

          <div
            className={`ml-6 space-y-1 overflow-hidden transition-all duration-300 ${
              openMenu === "exams" ? "max-h-60" : "max-h-0"
            }`}
          >
            <Link to="/exams" className={`flex items-center p-2 rounded ${active("/exams")}`}>
              <FaPencilAlt />
              <span className="ml-2">Exams</span>
            </Link>

            <Link to="/question-bank" className={`flex items-center p-2 rounded ${active("/question-bank")}`}>
              <FaDatabase />
              <span className="ml-2">Question Bank</span>
            </Link>

            <Link to="/push-exams" className={`flex items-center p-2 rounded ${active("/push-exams")}`}>
              <FaPaperPlane />
              <span className="ml-2">Push Exams</span>
            </Link>

            <Link to="/results" className={`flex items-center p-2 rounded ${active("/results")}`}>
              <FaChartBar />
              <span className="ml-2">Results</span>
            </Link>
          </div>

          {/* SYSTEM */}
          <p className="text-gray-500 text-xs uppercase mt-6">System</p>

          <Link
            to="/notifications"
            className={`flex items-center p-2 rounded ${active("/notifications")}`}
          >
            <FaBell />
            <span className="ml-3">Notifications</span>
          </Link>
          
          <Link
            to="/payment-methods"
            className={`flex items-center p-2 rounded ${active("/payment-methods")}`}
          >
            <FaCreditCard />
            <span className="ml-3">Payment Methods</span>
          </Link>

          <Link
            to="/settings"
            className={`flex items-center p-2 rounded ${active("/settings")}`}
          >
            <FaCog />
            <span className="ml-3">Settings</span>
          </Link>

        </nav>
      </div>
    </>
  );
};

export default Sidebar;

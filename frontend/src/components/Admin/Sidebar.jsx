import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  FiHome,
  FiUser,
  FiFileText,
  FiMessageCircle,
  FiBell,
  FiSettings,
  FiMenu,
  FiChevronLeft,
  FiChevronRight,
  FiCreditCard
} from "react-icons/fi";

const Sidebar = () => {
  const location = useLocation();
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const menu = [
    { section: null, items: [{ name: "Dashboard", path: "/dashboard", icon: <FiHome /> }] },
    { section: "ACADEMICS", items: [{ name: "Students", path: "/students", icon: <FiUser /> }, { name: "Teachers", path: "/teachers", icon: <FiUser /> }] },
    { section: "EXAMS", items: [{ name: "Exams", path: "/exams", icon: <FiFileText /> }, { name: "Results", path: "/results", icon: <FiFileText /> }] },
    { section: "COMMUNICATION", items: [{ name: "Chat", path: "/chat", icon: <FiMessageCircle /> }, { name: "Announcements", path: "/announcements", icon: <FiMessageCircle /> }, { name: "Notifications", path: "/notifications", icon: <FiBell /> }] },
    { section: "SETTINGS", items: [{ name: "Settings", path: "/settings", icon: <FiSettings /> }, { name: "Payment", path: "/payment", icon: <FiCreditCard /> }] },
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <>
      {/* Mobile Top Bar */}
      <div className="lg:hidden flex items-center justify-between bg-gray-900 text-white p-4">
        <h1 className="font-bold">Admin</h1>
        <button onClick={() => setMobileOpen(!mobileOpen)}><FiMenu /></button>
      </div>

      {/* Desktop + Mobile Sidebar */}
      <div
        className={`
          fixed lg:relative top-0 left-0 h-full bg-gray-900 text-white z-50
          transition-all duration-300
          ${collapsed ? "w-20" : "w-64"}
          ${mobileOpen ? "translate-x-0" : "-translate-x-full"} lg:translate-x-0
        `}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-gray-700">
          {!collapsed && <h2 className="font-bold text-lg">Admin Panel</h2>}
          <button
            className="hidden lg:block text-gray-400 hover:text-white"
            onClick={() => setCollapsed(!collapsed)}
          >
            {collapsed ? <FiChevronRight /> : <FiChevronLeft />}
          </button>
        </div>

        {/* Menu */}
        <div className="overflow-y-auto h-full pb-20">
          {menu.map((group, idx) => (
            <div key={idx} className="mt-4">
              {!collapsed && group.section && (
                <p className="px-4 text-xs text-gray-400 mb-2">{group.section}</p>
              )}

              {group.items.map((item, i) => (
                <Link
                  key={i}
                  to={item.path}
                  className={`
                    flex items-center gap-3 px-4 py-3 transition
                    ${isActive(item.path) ? "bg-blue-700 text-white" : "hover:bg-gray-800"}
                  `}
                >
                  <span className="text-lg">{item.icon}</span>
                  {!collapsed && <span className="text-sm">{item.name}</span>}
                  {item.name === "Chat" && !collapsed && (
                    <span className="ml-auto w-3 h-3 bg-green-500 rounded-full"></span>
                  )}
                </Link>
              ))}
            </div>
          ))}
        </div>

        {/* Mobile overlay */}
        {mobileOpen && (
          <div
            className="fixed inset-0 bg-black opacity-40 lg:hidden"
            onClick={() => setMobileOpen(false)}
          />
        )}
      </div>
    </>
  );
};

export default Sidebar;

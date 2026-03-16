
import React from 'react';
import './Dashboard.css';
import SchoolCalendar from '../SchoolCalendar/SchoolCalendar';

const Dashboard = () => {
  return (
    <div className="dashboard">
      <div className="sidebar">
        <div className="sidebar-header">
          <h3>CJ Inspired</h3>
          <p>Super Admin</p>
        </div>
        <ul className="sidebar-menu">
          <li className="active"><a href="#!">Dashboard</a></li>
          <li><a href="#!">Academics</a></li>
          <li><a href="#!">Administrative</a></li>
          <li><a href="#!">Students</a></li>
          <li><a href="#!">Users</a></li>
          <li><a href="#!">Classes</a></li>
          <li><a href="#!">Dormitories</a></li>
          <li><a href="#!">Sections</a></li>
          <li><a href="#!">Subjects</a></li>
          <li><a href="#!">Exams</a></li>
          <li><a href="#!">Settings</a></li>
        </ul>
      </div>
      <div className="main-content">
        <div className="header">
          <h1>My Dashboard</h1>
          <div className="session">
            Current Session: 2018-2019
          </div>
        </div>
        <div className="summary-boxes">
          <div className="box students">
            <h2>15</h2>
            <p>TOTAL STUDENTS</p>
          </div>
          <div className="box teachers">
            <h2>11</h2>
            <p>TOTAL TEACHERS</p>
          </div>
          <div className="box administrators">
            <h2>2</h2>
            <p>TOTAL ADMINISTRATORS</p>
          </div>
          <div className="box parents">
            <h2>2</h2>
            <p>TOTAL PARENTS</p>
          </div>
        </div>
        <div className="calendar">
          <h3>School Events Calendar</h3>
          <SchoolCalendar />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;

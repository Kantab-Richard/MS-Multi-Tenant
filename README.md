# School Management System - Multi-Tenant

This is a multi-tenant school management system with separate interfaces for Super Admins and Admins.

## Project Structure

```
School-Management-System-Multi-Tenant-
├── backend
│   ├── config
│   │   └── db.config.js
│   ├── models
│   │   ├── index.js
│   │   └── tutorial.model.js
│   ├── index.js
│   ├── package-lock.json
│   ├── package.json
│   └── server.js
└── frontend
    ├── public
    │   ├── favicon.ico
    │   ├── index.html
    │   ├── logo192.png
    │   ├── logo512.png
    │   ├── manifest.json
    │   └── robots.txt
    ├── src
    │   ├── components
    │   │   ├── Admin
    │   │   │   ├── Navbar.jsx
    │   │   │   ├── RecentFeeCollection.jsx
    │   │   │   ├── Sidebar.jsx
    │   │   │   ├── StudentStaffChart.jsx
    │   │   │   ├── SummaryCards.jsx
    │   │   │   └── TotalSubjectInEachCourses.jsx
    │   │   ├── Dashboard
    │   │   │   └── Dashboard.jsx
    │   │   ├── SchoolCalendar
    │   │   │   └── SchoolCalendar.jsx
    │   │   └── SuperAdmin
    │   │       ├── Navbar.jsx
    │   │       ├── SchoolCalendar.jsx
    │   │       ├── Sidebar.jsx
    │   │       └── SummaryCards.jsx
    │   ├── pages
    │   │   ├── Admin
    │   │   │   ├── AdminLayout.jsx
    │   │   │   ├── Dashboard.jsx
    │   │   │   └── index.js
    │   │   └── SuperAdminPage
    │   │       ├── CreateExam.jsx
    │   │       ├── Dashboard.jsx
    │   │       ├── Exams.tsx
    │   │       ├── PushExamGranular.jsx
    │   │       ├── PushExams.jsx
    │   │       ├── QuestionBank.jsx
    │   │       └── SuperAdminLayout.jsx
    │   ├── App.jsx
    │   ├── App.test.js
    │   ├── AppRoutes.jsx
    │   ├── index.css
    │   ├── index.jsx
    │   ├── logo.svg
    │   ├── reportWebVitals.js
    │   └── setupTests.js
    ├── README.md
    ├── package-lock.json
    ├── package.json
    ├── postcss.config.js
    └── tailwind.config.js
```

## UI Components

### Admin

*   **AdminLayout:** The main layout for the admin section, including the sidebar and navbar.
*   **Dashboard:** The admin dashboard, which displays summary cards, charts, and recent activity.
*   **Navbar:** The top navigation bar for the admin section.
*   **Sidebar:** The side navigation bar for the admin section.
*   **SummaryCards:** Cards that display key metrics for the admin.
*   **StudentStaffChart:** A chart that displays the ratio of students to staff.
*   **TotalSubjectInEachCourses:** A chart that displays the number of subjects in each course.
*   **RecentFeeCollection:** A table that displays recent fee collections.

### Super Admin

*   **SuperAdminLayout:** The main layout for the super admin section, including the sidebar and navbar.
*   **Dashboard:** The super admin dashboard.
*   **Navbar:** The top navigation bar for the super admin section.
*   **Sidebar:** The side navigation bar for the super admin section.
*   **SummaryCards:** Cards that display key metrics for the super admin.
*   **SchoolCalendar:** A calendar that displays school events.
*   **CreateExam:** A form for creating new exams.
*   **Exams:** A page that lists all exams.
*   **PushExamGranular:** A component for pushing exams to specific users.
*   **PushExams:** A component for pushing exams to all users.
*   **QuestionBank:** A page for managing the question bank.

## Connections

The frontend and backend are connected via a REST API. The backend is built with Node.js and Express, and it uses a MySQL database. The frontend is built with React and uses `axios` to make API requests.

## Running the Project

### Backend

1.  Navigate to the `backend` directory.
2.  Run `npm install` to install the dependencies.
3.  Run `npm start` to start the server.

### Frontend

1.  Navigate to the `frontend` directory.
2.  Run `npm install` to install the dependencies.
3.  Run `npm start` to start the application.

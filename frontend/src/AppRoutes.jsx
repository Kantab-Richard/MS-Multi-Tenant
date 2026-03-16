import React from 'react';
import { Route, Routes } from 'react-router-dom';
import SuperAdminLayout from './pages/SuperAdminPage/SuperAdminLayout';
import SuperAdminDashboard from './pages/SuperAdminPage/Dashboard';
import AdminLayout from './pages/Admin/AdminLayout';
import AdminDashboard from './pages/Admin/Dashboard';
import Exams from './pages/SuperAdminPage/Exams.tsx';
import CreateExam from './pages/SuperAdminPage/CreateExam';
import PushExams from './pages/SuperAdminPage/PushExams';
import PushExamGranular from './pages/SuperAdminPage/PushExamGranular';
import QuestionBank from './pages/SuperAdminPage/QuestionBank';

const AppRoutes = () => {
  return (
    <Routes>
      <Route element={<SuperAdminLayout />}>
        <Route path="/" element={<SuperAdminDashboard />} />
        <Route path="/exams" element={<Exams />} />
        <Route path="/create-exam" element={<CreateExam />} />
        <Route path="/push-exams" element={<PushExams />} />
        <Route path="/push-exam-granular" element={<PushExamGranular />} />
        <Route path="/question-bank" element={<QuestionBank />} />
      </Route>
      <Route element={<AdminLayout />}>
        <Route path="/admin" element={<AdminDashboard />} />
      </Route>
    </Routes>
  );
};

export default AppRoutes;

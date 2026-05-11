import React from 'react';
import { useAuth } from '../context/AuthContext';
import Dashboard from './Dashboard';
import TeacherDashboard from './TeacherDashboard';
import AdminDashboard from './AdminDashboard';

const MainDashboard = () => {
  const { currentUser } = useAuth();

  if (!currentUser) return null;

  switch (currentUser.role) {
    case 'teacher':
      return <TeacherDashboard />;
    case 'admin':
      return <AdminDashboard />;
    case 'student':
    default:
      return <Dashboard />;
  }
};

export default MainDashboard;

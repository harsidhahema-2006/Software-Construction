import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import LandingPage from './pages/LandingPage';
import MainDashboard from './pages/MainDashboard';
import MockInterview from './pages/MockInterview';
import FeedbackScreen from './pages/FeedbackScreen';
import SkillGapAnalysis from './pages/SkillGapAnalysis';
import ProgressRoadmap from './pages/ProgressRoadmap';
import Login from './pages/Login';
import ProtectedRoute from './components/ProtectedRoute';
import { AuthProvider } from './context/AuthContext';
import { AppProvider } from './context/AppContext';
import './App.css';

function App() {
  return (
    <AuthProvider>
      <AppProvider>
        <Router>
          <Routes>
            <Route path="/" element={<Layout />}>
              {/* Public Routes */}
              <Route index element={<LandingPage />} />
              <Route path="login" element={<Login />} />
              
              {/* Protected Routes */}
              <Route path="dashboard" element={
                <ProtectedRoute>
                  <MainDashboard />
                </ProtectedRoute>
              } />
              <Route path="interview" element={
                <ProtectedRoute allowedRoles={['student', 'admin']}>
                  <MockInterview />
                </ProtectedRoute>
              } />
              <Route path="feedback" element={
                <ProtectedRoute allowedRoles={['student', 'admin']}>
                  <FeedbackScreen />
                </ProtectedRoute>
              } />
              <Route path="analysis" element={
                <ProtectedRoute allowedRoles={['student', 'admin']}>
                  <SkillGapAnalysis />
                </ProtectedRoute>
              } />
              <Route path="roadmap" element={
                <ProtectedRoute allowedRoles={['student', 'admin']}>
                  <ProgressRoadmap />
                </ProtectedRoute>
              } />
              <Route path="progress" element={
                <ProtectedRoute allowedRoles={['student', 'admin']}>
                  <ProgressRoadmap />
                </ProtectedRoute>
              } />
            </Route>
          </Routes>
        </Router>
      </AppProvider>
    </AuthProvider>
  );
}

export default App;

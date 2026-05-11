import React from 'react';
import { Users, TrendingUp, BookOpen, AlertCircle } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import './TeacherDashboard.css';

const TeacherDashboard = () => {
  const { currentUser } = useAuth();

  // Mock data for teacher
  const stats = [
    { label: 'Total Students', value: '45', icon: <Users /> },
    { label: 'Avg Class Score', value: '78%', icon: <TrendingUp /> },
    { label: 'Tests Taken', value: '112', icon: <BookOpen /> },
    { label: 'At Risk Students', value: '3', icon: <AlertCircle color="#ff4d4f" /> }
  ];

  const recentActivity = [
    { id: 1, student: 'Jane Doe', test: 'React Basics', score: 85, time: '2 mins ago' },
    { id: 2, student: 'John Smith', test: 'Advanced Algorithms', score: 92, time: '1 hour ago' },
    { id: 3, student: 'Alex Johnson', test: 'System Design', score: 64, time: '3 hours ago' },
  ];

  return (
    <div className="teacher-dashboard container">
      <div className="dashboard-header">
        <h1>Teacher Overview</h1>
        <p>Welcome back, {currentUser?.name}. Here's how your students are performing.</p>
      </div>

      <div className="stats-grid">
        {stats.map((stat, i) => (
          <div key={i} className="stat-card card">
            <div className="stat-icon">{stat.icon}</div>
            <div className="stat-info">
              <h3>{stat.value}</h3>
              <p>{stat.label}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="dashboard-content grid grid-cols-2">
        <div className="card glass">
          <div className="card-header">
            <h3>Recent Student Activity</h3>
            <button className="btn btn-outline" style={{padding: '0.2rem 0.5rem', fontSize: '0.8rem'}}>View All</button>
          </div>
          <div className="activity-list">
            {recentActivity.map(act => (
              <div key={act.id} className="activity-item">
                <div className="activity-main">
                  <strong>{act.student}</strong> completed <span>{act.test}</span>
                </div>
                <div className="activity-meta">
                  <span className={`badge ${act.score >= 80 ? 'badge-success' : act.score >= 70 ? 'badge-warning' : 'badge-danger'}`}>
                    {act.score}%
                  </span>
                  <span className="time">{act.time}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="card glass">
          <div className="card-header">
            <h3>Class Performance Trend</h3>
          </div>
          <div className="chart-placeholder">
            {/* Visual placeholder for a real chart */}
            <div className="bar-chart-mock">
               <div className="bar" style={{height: '40%'}}></div>
               <div className="bar" style={{height: '60%'}}></div>
               <div className="bar" style={{height: '55%'}}></div>
               <div className="bar" style={{height: '80%'}}></div>
               <div className="bar" style={{height: '78%'}}></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TeacherDashboard;

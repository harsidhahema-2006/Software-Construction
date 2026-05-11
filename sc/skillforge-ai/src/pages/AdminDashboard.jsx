import React from 'react';
import { Database, Shield, Users, Activity, BarChart2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import './AdminDashboard.css';

const AdminDashboard = () => {
  const { currentUser } = useAuth();

  const systemStats = [
    { label: 'Total Users', value: '1,245', icon: <Users /> },
    { label: 'Active Teachers', value: '34', icon: <Shield /> },
    { label: 'Interviews Conducted', value: '8,432', icon: <Activity /> },
    { label: 'System Health', value: '99.9%', icon: <Database color="#00e676" /> }
  ];

  const recentSignups = [
    { id: 1, email: 'alex@student.com', role: 'Student', date: 'Today, 10:30 AM' },
    { id: 2, email: 'prof.smith@teacher.com', role: 'Teacher', date: 'Today, 09:15 AM' },
    { id: 3, email: 'maria@student.com', role: 'Student', date: 'Yesterday' },
    { id: 4, email: 'tech_admin@admin.com', role: 'Admin', date: 'Yesterday' },
  ];

  return (
    <div className="admin-dashboard container">
      <div className="dashboard-header">
        <h1>Admin Control Panel</h1>
        <p>System overview and management dashboard. Logged in as {currentUser?.name}.</p>
      </div>

      <div className="stats-grid">
        {systemStats.map((stat, i) => (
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
            <h3>Recent Users</h3>
            <button className="btn btn-outline" style={{padding: '0.2rem 0.5rem', fontSize: '0.8rem'}}>Manage Users</button>
          </div>
          <div className="table-responsive">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Email</th>
                  <th>Role</th>
                  <th>Joined</th>
                </tr>
              </thead>
              <tbody>
                {recentSignups.map(user => (
                  <tr key={user.id}>
                    <td>{user.email}</td>
                    <td>
                      <span className={`badge ${user.role === 'Admin' ? 'badge-danger' : user.role === 'Teacher' ? 'badge-warning' : 'badge-info'}`}>
                        {user.role}
                      </span>
                    </td>
                    <td>{user.date}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="card glass">
          <div className="card-header">
            <h3>Platform Usage Analytics</h3>
            <BarChart2 color="var(--primary)" />
          </div>
          <div className="chart-placeholder">
            <div className="admin-chart-mock">
               <div className="line-mock" style={{height: '30%', left: '10%'}}></div>
               <div className="line-mock" style={{height: '50%', left: '30%'}}></div>
               <div className="line-mock" style={{height: '40%', left: '50%'}}></div>
               <div className="line-mock" style={{height: '70%', left: '70%'}}></div>
               <div className="line-mock" style={{height: '90%', left: '90%'}}></div>
               <svg className="connection-lines" viewBox="0 0 100 100" preserveAspectRatio="none">
                 <path d="M 10 70 L 30 50 L 50 60 L 70 30 L 90 10" fill="none" stroke="var(--primary)" strokeWidth="2" />
               </svg>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;

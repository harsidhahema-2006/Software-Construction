import { Link } from 'react-router-dom';
import { 
  CheckCircle, AlertTriangle, Target, Activity,
  Briefcase, TrendingUp
} from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { useAppContext } from '../context/AppContext';
import './Dashboard.css';

const Dashboard = () => {
  const { interviewHistory, currentAverageScore, completedTests, skillGapCount } = useAppContext();
  
  // Calculate trend
  const previousScore = interviewHistory.length > 1 ? interviewHistory[interviewHistory.length - 2].score : 0;
  const trend = previousScore > 0 ? ((currentAverageScore - previousScore) / previousScore * 100).toFixed(1) : 0;
  
  return (
    <div className="dashboard-container container">
      <div className="dashboard-header">
        <h1>Your Career Dashboard</h1>
        <p>Software Engineer Role</p>
      </div>

      <div className="stats-indicator-grid">
        <div className="stat-card card primary-grad">
          <div className="stat-title">Interview Score</div>
          <div className="stat-value">{currentAverageScore} <span>/ 100</span></div>
          <div className="stat-trend">
            <TrendingUp size={16} /> {trend > 0 ? '+' : ''}{trend}% this month
          </div>
        </div>
        
        <div className="stat-card card warning-grad">
          <div className="stat-title">Skill Gap Level</div>
          <div className="stat-value">{skillGapCount > 0 ? 'Moderate' : 'Low'}</div>
          <div className="stat-desc">{skillGapCount} critical skills missing</div>
        </div>

        <div className="stat-card card success-grad">
          <div className="stat-title">Job Readiness</div>
          <div className="stat-value"><CheckCircle size={28} /> {skillGapCount === 0 && currentAverageScore >= 80 ? 'Highly Ready' : 'Ready'}</div>
          <div className="stat-desc">Completed {completedTests} tests</div>
        </div>
      </div>

      <div className="dashboard-main-grid">
        <div className="chart-section card">
          <h3><Activity size={20} /> Progress Over Time</h3>
          <div className="chart-container">
             <ResponsiveContainer width="100%" height="100%">
              <LineChart data={interviewHistory}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} />
                <YAxis axisLine={false} tickLine={false} />
                <Tooltip />
                <Line type="monotone" dataKey="score" stroke="var(--primary)" strokeWidth={3} dot={{r: 4}} activeDot={{r: 6}} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="action-sidebar">
          <div className="card roadmap-summary">
            <h3><Target size={20} /> Current Roadmap</h3>
            <div className="roadmap-tasks">
              <label className="task-item completed">
                 <input type="checkbox" checked readOnly/>
                 <span>Week 1: RESTful APIs Basics</span>
              </label>
              <label className={`task-item ${skillGapCount < 3 ? 'completed' : 'active'}`}>
                 <input type="checkbox" checked={skillGapCount < 3} readOnly />
                 <span>Week 2: AWS Essentials</span>
              </label>
              <label className={`task-item ${skillGapCount < 2 ? 'active' : 'pending'}`}>
                 <input type="checkbox" disabled={skillGapCount >= 2} />
                 <span>Week 3: System Design Patterns</span>
              </label>
            </div>
            <Link to="/roadmap" className="btn btn-outline full-width mt-1">View Full Roadmap</Link>
          </div>

          <div className="card quick-actions">
            <h3><Briefcase size={20} /> Quick Actions</h3>
            <Link to="/interview" className="btn btn-primary full-width mb-1">Start New Interview</Link>
            <Link to="/analysis" className="btn btn-outline full-width">View Skill Gaps</Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;

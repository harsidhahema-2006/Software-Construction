import React, { useState } from 'react';
import { BookOpen, Video, Code, CheckSquare, X } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { useAppContext } from '../context/AppContext';
import './ProgressRoadmap.css';

const ProgressRoadmap = () => {
  const { currentAverageScore } = useAppContext();
  const [isVideoModalOpen, setIsVideoModalOpen] = useState(false);

  const skillProgressData = [
    { name: 'Python', user: 85, required: 80 },
    { name: 'SQL', user: 75, required: 70 },
    { name: 'REST APIs', user: currentAverageScore, required: 85 }, // Tied to interview context
    { name: 'Microservices', user: 30, required: 75 },
    { name: 'AWS', user: 40, required: 80 },
  ];
  return (
    <div className="roadmap-container container">
      <div className="roadmap-header">
        <h2>Your Personalized Roadmap & Progress</h2>
        <p>A structured week-by-week plan to bridge your skill gaps.</p>
      </div>

      <div className="roadmap-grid">
        <div className="learning-plan section">
          <h3 className="section-title">Weekly Action Plan</h3>

          <div className="week-card card active-week">
             <div className="week-header">
               <h4>Week 1: Mastering RESTful APIs</h4>
               <span className="badge badge-warning">In Progress</span>
             </div>
             <p className="week-desc">Focus on statelessness, authentication, and HTTP constraints.</p>
             
             <div className="task-list">
               <div className="r-task">
                 <div className="r-task-icon video"><Video size={18}/></div>
                 <div className="r-task-details">
                   <div className="r-task-title">Watch: API Design Standards</div>
                   <div className="r-task-meta">45 mins • Highly Recommended</div>
                 </div>
                 <button className="btn btn-outline btn-sm" onClick={() => setIsVideoModalOpen(true)}>Start</button>
               </div>

               <div className="r-task">
                 <div className="r-task-icon read"><BookOpen size={18}/></div>
                 <div className="r-task-details">
                   <div className="r-task-title">Read: Statelessness & Scaling</div>
                   <div className="r-task-meta">20 mins</div>
                 </div>
                 <button className="btn btn-outline btn-sm">Start</button>
               </div>
               
               <div className="r-task completed">
                 <div className="r-task-icon code"><Code size={18}/></div>
                 <div className="r-task-details">
                   <div className="r-task-title">Practice: Build a simple Auth API</div>
                   <div className="r-task-meta">Completed yesterday</div>
                 </div>
                 <CheckSquare size={24} color="var(--secondary)" />
               </div>
             </div>
          </div>

          <div className="week-card card upcoming-week">
             <div className="week-header">
               <h4>Week 2: AWS Fundamentals</h4>
               <span className="badge badge-info">Upcoming</span>
             </div>
             <p className="week-desc">Introduction to EC2, S3, and Serverless deployment.</p>
          </div>
          
          <div className="week-card card upcoming-week">
             <div className="week-header">
               <h4>Week 3: Microservices Architecture</h4>
               <span className="badge badge-info">Upcoming</span>
             </div>
             <p className="week-desc">Understanding service discovery, communication, and resilience.</p>
          </div>
        </div>

        <div className="analytics-sidebar section">
           <h3 className="section-title">Skill Progress vs Requirements</h3>
           <div className="chart-wrapper card">
             <ResponsiveContainer width="100%" height={350}>
                <BarChart data={skillProgressData} layout="vertical" margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" horizontal={false} />
                  <XAxis type="number" domain={[0, 100]} />
                  <YAxis dataKey="name" type="category" width={100} axisLine={false} tickLine={false} />
                  <Tooltip cursor={{fill: 'transparent'}} />
                  <Legend />
                  <Bar dataKey="user" fill="var(--primary)" name="Your Skill Level" barSize={15} radius={[0,4,4,0]} />
                  <Bar dataKey="required" fill="var(--warning)" name="Required Level" barSize={15} radius={[0,4,4,0]} />
                </BarChart>
             </ResponsiveContainer>
           </div>
        </div>
      </div>

      {isVideoModalOpen && (
        <div className="video-modal-overlay" onClick={() => setIsVideoModalOpen(false)}>
          <div className="video-modal-content card" onClick={(e) => e.stopPropagation()}>
            <div className="video-modal-header">
              <h3>API Design Standards</h3>
              <button className="close-modal-btn" onClick={() => setIsVideoModalOpen(false)}><X size={24} /></button>
            </div>
            <div className="video-wrapper">
              <iframe 
                width="100%" 
                height="450" 
                src="https://www.youtube.com/embed/lsMQRaeKNDk" 
                title="REST API Concepts and Examples" 
                frameBorder="0" 
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                allowFullScreen
              ></iframe>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProgressRoadmap;

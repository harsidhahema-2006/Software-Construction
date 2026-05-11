import React from 'react';
import './SkillGapAnalysis.css';

const SkillGapAnalysis = () => {
  return (
    <div className="analysis-container container">
      <div className="analysis-header">
        <h2>Skill Gap Analysis for Backend Developer</h2>
        <p>Compare your current proficiency against market requirements.</p>
      </div>

      <div className="analysis-grid">
        <div className="skills-comparison card">
          <div className="comparison-columns">
             <div className="column">
                <h3>Your Skills</h3>
                <ul className="skill-box-list">
                  <li><span className="dot dot-blue"></span> Python</li>
                  <li><span className="dot dot-blue"></span> SQL</li>
                  <li><span className="dot dot-blue"></span> Data Structures</li>
                  <li><span className="dot dot-gray"></span> REST APIs</li>
                  <li><span className="dot dot-gray"></span> Microservices</li>
                  <li><span className="dot dot-gray"></span> AWS</li>
                </ul>
             </div>
             
             <div className="column">
                <h3>Required Skills</h3>
                <ul className="skill-box-list">
                  <li className="missing-lvl1"><span className="dot dot-green"></span> REST APIs</li>
                  <li className="missing-lvl2"><span className="dot dot-yellow"></span> Microservices</li>
                  <li className="missing-lvl3"><span className="dot dot-red"></span> System Design</li>
                  <li className="missing-lvl2"><span className="dot dot-yellow"></span> AWS</li>
                </ul>
             </div>
          </div>
        </div>

        <div className="heatmap-section card">
          <h3>Skill Proficiency Matrix</h3>
          <div className="heatmap-legend">
            <span className="legend-item"><div className="hq-box green"></div> Strong</span>
            <span className="legend-item"><div className="hq-box yellow"></div> Moderate</span>
            <span className="legend-item"><div className="hq-box red"></div> Needs Improvement</span>
          </div>
          
          <div className="heatmap-grid">
            <div className="hm-row">
              <div className="hm-label">Core Logic</div>
              <div className="hm-boxes">
                <div className="box green tooltip" data-tip="Python"></div>
                <div className="box green tooltip" data-tip="Data Structures"></div>
                <div className="box yellow tooltip" data-tip="Algorithms"></div>
              </div>
            </div>
            <div className="hm-row">
              <div className="hm-label">Architecture</div>
              <div className="hm-boxes">
                <div className="box yellow tooltip" data-tip="REST APIs"></div>
                <div className="box red tooltip" data-tip="Microservices"></div>
                <div className="box red tooltip" data-tip="System Design"></div>
              </div>
            </div>
            <div className="hm-row">
              <div className="hm-label">DevOps / Cloud</div>
              <div className="hm-boxes">
                <div className="box yellow tooltip" data-tip="Linux"></div>
                <div className="box red tooltip" data-tip="AWS"></div>
                <div className="box red tooltip" data-tip="Docker"></div>
              </div>
            </div>
          </div>

          <div className="missing-skills-focus mt-lg">
             <h3>Priority Missing Skills</h3>
             <ul className="missing-list">
               <li><span className="badge badge-warning">Microservices Architecture</span> - Frequently asked in Mid-level roles</li>
               <li><span className="badge badge-danger">AWS Fundamentals</span> - Critical for modern backend deployments</li>
               <li><span className="badge badge-warning">System Design</span> - Highest weightage in technical rounds</li>
             </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SkillGapAnalysis;

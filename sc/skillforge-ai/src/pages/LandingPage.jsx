import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Play, LineChart, Code2 } from 'lucide-react';
import './LandingPage.css';

const LandingPage = () => {
  return (
    <div className="landing-page">
      <section className="hero container">
        <div className="hero-content">
          <h1>Master Your Interviews &amp; Bridge Your Skill Gaps</h1>
          <p className="subtitle">
            SkillForge AI uses advanced AI to simulate real interviews, score your technical answers, 
            and guide you with a personalized learning roadmap.
          </p>
          <div className="cta-group">
            <Link to="/interview" className="btn btn-primary btn-lg">
              <Play size={20} />
              Start Mock Interview
            </Link>
            <Link to="/analysis" className="btn btn-outline btn-lg">
              <LineChart size={20} />
              Analyze My Skills
            </Link>
          </div>
        </div>
        
        <div className="hero-image glass">
          <div className="mock-window">
            <div className="mock-header">
              <div className="circle red"></div>
              <div className="circle yellow"></div>
              <div className="circle green"></div>
            </div>
            <div className="mock-body">
              <div className="mock-code-block">
                <Code2 size={40} className="code-icon" />
                <div className="code-lines">
                  <div className="line l1"></div>
                  <div className="line l2"></div>
                  <div className="line l3"></div>
                  <div className="line l4"></div>
                </div>
              </div>
              <div className="mock-score-card card">
                <div className="score-header">AI Rating</div>
                <div className="score-value">8.5/10</div>
                <div className="badge badge-success">Job Ready</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="features container">
        <h2>How It Works</h2>
        <div className="feature-grid">
          <div className="feature-card card">
            <div className="icon-wrapper"><Play className="feature-icon" /></div>
            <h3>1. AI Mock Interviews</h3>
            <p>Practice with real-time technical and HR questions formatted exactly like top tier company interviews.</p>
          </div>
          <div className="feature-card card">
            <div className="icon-wrapper"><LineChart className="feature-icon" /></div>
            <h3>2. Skill Gap Analysis</h3>
            <p>Our AI compares your skills against job requirements and highlights exactly what you're missing.</p>
          </div>
          <div className="feature-card card">
            <div className="icon-wrapper"><ArrowRight className="feature-icon" /></div>
            <h3>3. Personalized Path</h3>
            <p>Receive a custom week-by-week roadmap with curated tasks to become completely interview ready.</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default LandingPage;

import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle, AlertTriangle, Lightbulb, ArrowRight } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import './FeedbackScreen.css';

const FeedbackScreen = () => {
  const { currentQuestion, recentFeedback } = useAppContext();
  
  if (!recentFeedback) {
    return (
      <div className="feedback-container container">
         <h2>No recent feedback available.</h2>
         <Link to="/interview" className="btn btn-primary">Take an Interview</Link>
      </div>
    );
  }

  const { score, strengths, weaknesses } = recentFeedback;

  return (
    <div className="feedback-container container">
      <div className="feedback-header">
        <h2>AI Evaluation Result</h2>
        <p>Question: {currentQuestion}</p>
      </div>

      <div className="feedback-layout">
        <div className="score-panel card">
          <div className="score-circle">
            <span className="score-num">{score}</span>
            <span className="score-max">/10</span>
          </div>
          <h3>Evaluation Summary</h3>
          <p className="score-summary">
            Based on your response, here is a detailed breakdown of your performance from our AI model evaluator.
          </p>
          <div className="metrics-grid">
             {/* Abstract metrics linked roughly to score */}
            <div className="metric">
              <span className="m-label">Concept Clarity</span>
              <div className="m-bar"><div className="m-fill" style={{width: `${Math.min(score * 10 + 10, 100)}%`}}></div></div>
            </div>
            <div className="metric">
              <span className="m-label">Technical Accuracy</span>
              <div className="m-bar"><div className="m-fill" style={{width: `${Math.min(score * 10, 100)}%`}}></div></div>
            </div>
          </div>
        </div>

        <div className="details-panel card">
          <div className="feedback-section strengths">
            <h3><CheckCircle size={20} className="icon-success" /> Strengths</h3>
            <ul>
              {strengths.map((s, i) => <li key={i}>{s}</li>)}
            </ul>
          </div>
          
          <div className="feedback-section weaknesses">
            <h3><AlertTriangle size={20} className="icon-warning" /> Weaknesses</h3>
            <ul>
              {weaknesses.map((w, i) => <li key={i}>{w}</li>)}
            </ul>
          </div>
        </div>
      </div>

      <div className="feedback-actions">
        <Link to="/analysis" className="btn btn-outline">View Overall Skill Gap Analysis</Link>
        <Link to="/interview" className="btn btn-primary">Next Question <ArrowRight size={18}/></Link>
      </div>
    </div>
  );
};

export default FeedbackScreen;

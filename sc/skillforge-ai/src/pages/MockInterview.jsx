import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Bot, Clock, Mic, Send, Loader2, Video, VideoOff, AlertTriangle } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import { evaluateInterviewAnswer } from '../services/aiService';
import './MockInterview.css';

const MockInterview = () => {
  const navigate = useNavigate();
  const { currentQuestion, addInterviewScore, startNewInterviewConfig, interviewDomain, interviewFormat } = useAppContext();
  
  const [hasStarted, setHasStarted] = useState(false);
  const [setupDomain, setSetupDomain] = useState('Backend');
  const [setupFormat, setSetupFormat] = useState('Conceptual');

  const [timeLeft, setTimeLeft] = useState(120);
  const [answer, setAnswer] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [streamActive, setStreamActive] = useState(false);
  const [plagiarismWarnings, setPlagiarismWarnings] = useState(0);

  const videoRef = useRef(null);

  // Plagiarism / Tabout detection
  useEffect(() => {
    if (!hasStarted) return;
    const handleBlur = () => {
      setPlagiarismWarnings(prev => prev + 1);
    };
    window.addEventListener('blur', handleBlur);
    return () => window.removeEventListener('blur', handleBlur);
  }, [hasStarted]);

  // Camera initialization
  useEffect(() => {
    if (!hasStarted) return;
    let stream = null;
    const startVideo = async () => {
      try {
        stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: false });
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
        setStreamActive(true);
      } catch (err) {
        console.error("Error accessing webcam:", err);
      }
    };
    startVideo();

    return () => {
      if (stream) {
        stream.getTracks().forEach(track => track.stop());
      }
    };
  }, [hasStarted]);

  // Interview Timer
  useEffect(() => {
    if (!hasStarted) return;
    const timer = setInterval(() => {
      setTimeLeft(prev => prev > 0 && !isAnalyzing ? prev - 1 : prev);
    }, 1000);
    return () => clearInterval(timer);
  }, [isAnalyzing, hasStarted]);

  const handleStart = () => {
    startNewInterviewConfig(setupDomain, setupFormat);
    setHasStarted(true);
  };

  const handleMicClick = () => {
    if (isRecording) return;
    setIsRecording(true);

    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (SpeechRecognition) {
      const recognition = new SpeechRecognition();
      recognition.continuous = false;
      recognition.interimResults = false;
      recognition.lang = 'en-US';

      recognition.onresult = (event) => {
        const transcript = event.results[0][0].transcript;
        setAnswer(prev => prev ? prev + ' ' + transcript : transcript);
      };

      recognition.onerror = (event) => {
        console.error("Speech recognition error", event.error);
        setIsRecording(false);
      };

      recognition.onend = () => {
        setIsRecording(false);
      };

      recognition.start();
    } else {
      // Fallback UI Simulation
      setTimeout(() => {
        setAnswer(prev => prev ? prev + ' [Simulated transcription from microphone]' : '[Simulated transcription from microphone]');
        setIsRecording(false);
      }, 3000);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if(answer.trim() !== '') {
      setIsAnalyzing(true);
      const feedback = await evaluateInterviewAnswer(currentQuestion, answer);
      await addInterviewScore(feedback.score, feedback);
      setIsAnalyzing(false);
      navigate('/feedback');
    }
  };

  const formatTime = (seconds) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  if (!hasStarted) {
    return (
      <div className="interview-container container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '60vh' }}>
        <div className="card glass" style={{ maxWidth: '500px', width: '100%', padding: '2rem' }}>
          <h2 style={{ textAlign: 'center', marginBottom: '1.5rem' }}>Interview Setup</h2>
          
          <div className="form-group" style={{ marginBottom: '1.5rem' }}>
            <label>Select Domain</label>
            <select value={setupDomain} onChange={(e) => setSetupDomain(e.target.value)} style={{ width: '100%', padding: '0.8rem', borderRadius: '8px', background: 'rgba(0,0,0,0.2)', color: 'white', border: '1px solid rgba(255,255,255,0.1)'}}>
              <option value="Backend">Backend Engineering</option>
              <option value="Frontend">Frontend Engineering</option>
              <option value="AI/Data">AI / Data Science</option>
            </select>
          </div>

          <div className="form-group" style={{ marginBottom: '2rem' }}>
            <label>Question Type</label>
            <select value={setupFormat} onChange={(e) => setSetupFormat(e.target.value)} style={{ width: '100%', padding: '0.8rem', borderRadius: '8px', background: 'rgba(0,0,0,0.2)', color: 'white', border: '1px solid rgba(255,255,255,0.1)'}}>
              <option value="Conceptual">Conceptual Knowledge</option>
              <option value="System Design">System Design</option>
            </select>
          </div>

          <button className="btn btn-primary btn-block" onClick={handleStart} style={{ width: '100%' }}>
            Start Mock Interview
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="interview-container container">
      {plagiarismWarnings > 0 && (
        <div style={{ background: 'rgba(255, 77, 79, 0.2)', border: '1px solid #ff4d4f', color: '#ff4d4f', padding: '1rem', borderRadius: '8px', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <AlertTriangle size={20} />
          <span><strong>Plagiarism Monitor Warning:</strong> You navigated away from the interview tab {plagiarismWarnings} time(s). This is being recorded.</span>
        </div>
      )}
      
      <div className="interview-header">
        <div className="interview-role">
          <h2>Live Mock Interview <span className="badge badge-warning" style={{marginLeft: '0.5rem', fontSize: '0.7rem'}}>Proctor: Active</span></h2>
          <span className="badge badge-info">{interviewDomain} - {interviewFormat}</span>
        </div>
        <div className={`timer-badge ${timeLeft < 30 ? 'danger' : ''}`}>
          <Clock size={18} />
          <span>{formatTime(timeLeft)}</span>
        </div>
      </div>

      <div className="interview-layout">
        <div className="question-panel card">
          <div className="q-label">Question 1 of 1</div>
          <h3 className="question-text">
            {currentQuestion}
          </h3>
          
          <form className="answer-section" onSubmit={handleSubmit}>
            <label htmlFor="answer-input">Your Answer</label>
            <textarea 
              id="answer-input"
              className="answer-textarea"
              placeholder="Type your answer here or click 'Record Voice'..."
              value={answer}
              onChange={(e) => setAnswer(e.target.value)}
              required
            ></textarea>
            
            <div className="answer-actions">
              <button 
                type="button" 
                className="btn btn-outline" 
                onClick={handleMicClick}
                disabled={isRecording || isAnalyzing}
                style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', borderColor: isRecording ? '#ff4d4f' : '', color: isRecording ? '#ff4d4f' : '' }}
              >
                {isRecording ? <Loader2 className="animate-spin" size={18} /> : <Mic size={18} />}
                {isRecording ? 'Listening...' : 'Record Voice'}
              </button>
              
              <button type="submit" className="btn btn-primary" disabled={isAnalyzing || isRecording}>
                {isAnalyzing ? (
                  <><Loader2 className="animate-spin" size={18} /> Analyzing AI...</>
                ) : (
                  <>Submit Answer <Send size={18} /></>
                )}
              </button>
            </div>
          </form>
        </div>
        
        <div className="ai-panel">
           <div className="user-camera-card card" style={{ padding: '0.5rem', marginBottom: '1rem', background: '#000', overflow: 'hidden' }}>
             <video 
                ref={videoRef} 
                autoPlay 
                playsInline 
                muted 
                style={{ width: '100%', height: '180px', objectFit: 'cover', borderRadius: '8px', transform: 'scaleX(-1)' }}
             ></video>
             <div style={{ position: 'absolute', bottom: '1rem', left: '1rem', background: 'rgba(0,0,0,0.6)', padding: '0.2rem 0.5rem', borderRadius: '4px', fontSize: '0.8rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
               You {streamActive ? <Video size={14} color="#00e676" /> : <VideoOff size={14} color="#ff4d4f" />}
             </div>
           </div>

           <div className="ai-avatar-card card">
             <div className={`ai-avatar ${isRecording || isAnalyzing ? 'pulse-animation' : ''}`}>
               <Bot size={48} color="white" />
             </div>
             <h4>SkillForge AI</h4>
             <p className="ai-status" style={{ color: isRecording ? '#00e676' : '' }}>
               {isAnalyzing ? "Processing cognitive analysis..." : isRecording ? "I'm listening..." : "Ready."}
             </p>
             {(isRecording || isAnalyzing) && (
               <div className="voice-waves">
                  <span></span><span></span><span></span><span></span>
               </div>
             )}
           </div>
        </div>
      </div>
    </div>
  );
};

export default MockInterview;

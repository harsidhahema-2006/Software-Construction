import React, { createContext, useContext, useState, useEffect } from 'react';
import { supabase } from '../services/supabase';

const AppContext = createContext();

export const useAppContext = () => useContext(AppContext);

const QUESTION_BANK = {
  'Backend': {
    'Conceptual': [
      "Explain the concept of RESTful APIs. How is statelessness achieved in REST, and why is it important for scalability?",
      "What is Dependency Injection, and what problem does it solve in backend architecture?"
    ],
    'System Design': [
      "Design a URL shortening service like Bitly. What database and caching layer would you choose?",
      "How would you architect a high-throughput real-time chat application?"
    ]
  },
  'Frontend': {
    'Conceptual': [
      "Explain the Virtual DOM in React. How does it improve performance compared to the traditional DOM?",
      "What is closure in JavaScript and what are some practical use cases?"
    ],
    'System Design': [
      "How would you build a responsive, lazily loaded infinite-scrolling image gallery using React?",
      "Design a scalable state management architecture for a large e-commerce SPA."
    ]
  },
  'AI/Data': {
    'Conceptual': [
      "What is the difference between supervised and unsupervised learning? Give an example of algorithms for each.",
      "Explain the vanishing gradient problem and how LSTMs or Transformers attempt to solve it."
    ],
    'System Design': [
      "Design a scalable machine learning inference pipeline for a recommendation engine.",
      "How would you handle a continuous data feed system that requires both batch and real-time stream processing?"
    ]
  }
};

export const AppProvider = ({ children }) => {
  // Try to load from local storage
  const loadState = (key, defaultVal) => {
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : defaultVal;
  };

  const [interviewHistory, setInterviewHistory] = useState(
    loadState('interviewHistory', [
      { id: 1, name: 'Aug', score: 62 },
      { id: 2, name: 'Sep', score: 68 },
      { id: 3, name: 'Oct', score: 71 },
      { id: 4, name: 'Nov', score: 74 }
    ])
  );

  const [recentFeedback, setRecentFeedback] = useState(
    loadState('recentFeedback', null)
  );

  const [completedTests, setCompletedTests] = useState(
    loadState('completedTests', 24)
  );

  const [skillGapCount, setSkillGapCount] = useState(
    loadState('skillGapCount', 3)
  );

  const [interviewDomain, setInterviewDomain] = useState('Backend');
  const [interviewFormat, setInterviewFormat] = useState('Conceptual');
  const [currentQuestion, setCurrentQuestion] = useState(
    "Explain the concept of RESTful APIs. How is statelessness achieved in REST, and why is it important for scalability?"
  );

  // Sync to local storage
  useEffect(() => {
    localStorage.setItem('interviewHistory', JSON.stringify(interviewHistory));
    localStorage.setItem('recentFeedback', JSON.stringify(recentFeedback));
    localStorage.setItem('completedTests', JSON.stringify(completedTests));
    localStorage.setItem('skillGapCount', JSON.stringify(skillGapCount));
  }, [interviewHistory, recentFeedback, completedTests, skillGapCount]);

  // Actions
  const startNewInterviewConfig = (domain, format) => {
    setInterviewDomain(domain);
    setInterviewFormat(format);
    
    // Pick a random question from the bank
    const questions = QUESTION_BANK[domain]?.[format] || QUESTION_BANK['Backend']['Conceptual'];
    const randomQ = questions[Math.floor(Math.random() * questions.length)];
    setCurrentQuestion(randomQ);
  };

  const addInterviewScore = async (scoreLevel, feedbackData) => {
    setRecentFeedback(feedbackData);
    setCompletedTests(prev => prev + 1);

    if (parseFloat(scoreLevel) >= 8) {
      setSkillGapCount(prev => Math.max(0, prev - 1));
    }

    const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    const d = new Date();
    const currMonth = monthNames[d.getMonth()];
    
    setInterviewHistory(prev => {
      const newEntry = { id: Date.now(), name: currMonth, score: parseFloat(scoreLevel) * 10 };
      const updated = [...prev, newEntry];
      if (updated.length > 5) return updated.slice(updated.length - 5);
      return updated;
    });

    try {
      if (supabase) {
        await supabase.from('interview_scores').insert([
          { score: scoreLevel, feedback: feedbackData, created_at: new Date() }
        ]).catch(err => console.log('Supabase check: no DB connection enabled for this frontend prototype.'));
      }
    } catch (e) {
      // Ignore errors if table not set up
    }
  };

  const currentAverageScore = interviewHistory.length > 0 
    ? Math.round(interviewHistory[interviewHistory.length - 1].score)
    : 0;

  return (
    <AppContext.Provider value={{ 
      interviewHistory, 
      recentFeedback, 
      currentQuestion,
      interviewDomain,
      interviewFormat,
      currentAverageScore,
      completedTests,
      skillGapCount,
      addInterviewScore,
      startNewInterviewConfig
    }}>
      {children}
    </AppContext.Provider>
  );
};

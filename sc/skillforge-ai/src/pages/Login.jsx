import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { BrainCircuit, LogIn, UserPlus } from 'lucide-react';
import './Login.css';

const Login = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleDemoFill = (type) => {
    setIsLogin(true);
    switch (type) {
      case 'student':
        setEmail('jane@student.com');
        break;
      case 'teacher':
        setEmail('mr.smith@teacher.com');
        break;
      case 'admin':
        setEmail('super@admin.com');
        break;
      default:
        break;
    }
    setPassword('password123');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email) return;
    if (!isLogin && !name) return;
    
    setIsSubmitting(true);
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 800));
    
    // In our mock auth, login() handles creating and logging in
    login(email, password, !isLogin ? name : '');
    setIsSubmitting(false);
    navigate('/dashboard');
  };

  return (
    <div className="login-page">
      <div className="login-container glass">
        <div className="login-header">
          <BrainCircuit size={48} color="var(--primary)" className="login-logo" />
          <h2>{isLogin ? 'Welcome Back' : 'Create an Account'}</h2>
          <p>{isLogin ? 'Login to your SkillForge AI account' : 'Start mastering your technical interviews'}</p>
        </div>

        <div className="auth-toggle">
          <button className={`toggle-btn ${isLogin ? 'active' : ''}`} onClick={() => setIsLogin(true)}>Login</button>
          <button className={`toggle-btn ${!isLogin ? 'active' : ''}`} onClick={() => setIsLogin(false)}>Sign Up</button>
        </div>

        <form className="login-form" onSubmit={handleSubmit}>
          {!isLogin && (
            <div className="form-group">
              <label htmlFor="name">Full Name</label>
              <input
                type="text"
                id="name"
                placeholder="Enter your full name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required={!isLogin}
              />
            </div>
          )}

          <div className="form-group">
            <label htmlFor="email">Email Address</label>
            <input
              type="email"
              id="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          <button type="submit" className="btn btn-primary btn-block" disabled={isSubmitting}>
            {isSubmitting ? 'Authenticating...' : (
              isLogin ? <><LogIn size={18} /> Sign In</> : <><UserPlus size={18} /> Sign Up</>
            )}
          </button>
        </form>

        <div className="demo-credentials">
          <p className="demo-title">Simulate Roles (Click to fill):</p>
          <div className="demo-buttons">
            <button className="badge badge-info" onClick={() => handleDemoFill('student')}>@student.com</button>
            <button className="badge badge-warning" onClick={() => handleDemoFill('teacher')}>@teacher.com</button>
            <button className="badge badge-danger" onClick={() => handleDemoFill('admin')}>@admin.com</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;

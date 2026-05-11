import React, { useState } from 'react';
import { Outlet, Link, useLocation, useNavigate } from 'react-router-dom';
import { BrainCircuit, User, LogOut } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import './Layout.css';

const Layout = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { currentUser, logout } = useAuth();
  const [showDropdown, setShowDropdown] = useState(false);

  const handleLogout = () => {
    logout();
    setShowDropdown(false);
    navigate('/');
  };

  return (
    <div className="app-container">
      <header className="top-navbar glass">
        <div className="container navbar-content">
          <Link to="/" className="brand">
            <BrainCircuit size={28} color="var(--primary)" />
            <span className="brand-name">SkillForge AI</span>
          </Link>
          
          <nav className="nav-links">
            {currentUser && <Link to="/dashboard" className={location.pathname === '/dashboard' ? 'active' : ''}>Dashboard</Link>}
            
            {(currentUser?.role === 'student' || currentUser?.role === 'admin') && (
              <>
                <Link to="/interview" className={location.pathname === '/interview' ? 'active' : ''}>Mock Interview</Link>
                <Link to="/analysis" className={location.pathname === '/analysis' ? 'active' : ''}>Skill Analysis</Link>
                <Link to="/roadmap" className={location.pathname === '/roadmap' || location.pathname === '/progress' ? 'active' : ''}>My Progress</Link>
              </>
            )}
            {!currentUser && (
               <Link to="/login" className="btn btn-outline" style={{padding: '0.4rem 1rem'}}>Login / Sign Up</Link>
            )}
          </nav>

          {currentUser && (
            <div className="user-profile" style={{position: 'relative'}}>
              <div 
                className="avatar" 
                onClick={() => setShowDropdown(!showDropdown)}
                style={{cursor: 'pointer'}}
              >
                <User size={20} />
              </div>
              
              {showDropdown && (
                <div className="user-dropdown card" style={{
                  position: 'absolute', 
                  top: '100%', 
                  right: 0, 
                  marginTop: '0.5rem',
                  padding: '1rem',
                  minWidth: '200px',
                  zIndex: 50
                }}>
                  <div style={{marginBottom: '1rem', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '0.5rem'}}>
                    <strong style={{display: 'block'}}>{currentUser.name}</strong>
                    <span style={{fontSize: '0.8rem', color: 'var(--text-muted)'}}>{currentUser.role}</span>
                  </div>
                  <button 
                    onClick={handleLogout}
                    className="btn btn-outline" 
                    style={{width: '100%', display: 'flex', justifyContent: 'center', gap: '0.5rem'}}
                  >
                    <LogOut size={16} /> Sign Out
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </header>

      <main className="main-content">
        <Outlet />
      </main>
      
      <footer className="footer">
        <div className="container">
          <p>&copy; {new Date().getFullYear()} SkillForge AI. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default Layout;

import React from 'react';
import './NavBar.css';

const NavBar = ({ currentView, setCurrentView }) => {
  return (
    <nav className="navbar">
      <div className="container nav-container">
        <div className="nav-logo" onClick={() => setCurrentView('home')}>
          <span className="logo-icon">A</span>
          <span className="logo-text">Anfield Real Estate</span>
        </div>
        
        <div className="nav-links">
          <button 
            className={`nav-link ${currentView === 'home' ? 'active' : ''}`}
            onClick={() => setCurrentView('home')}
          >
            Browse
          </button>
          <button className="nav-link">
            List Property
          </button>
        </div>
        
        <div className="nav-actions">
          <button 
            className="btn btn-outline"
            onClick={() => setCurrentView('auth')}
          >
            Login
          </button>
        </div>
      </div>
    </nav>
  );
};

export default NavBar;

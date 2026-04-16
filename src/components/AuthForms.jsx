import React, { useState } from 'react';
import './AuthForms.css';

const AuthForms = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [userType, setUserType] = useState('tenant'); // 'tenant' or 'landlord'

  const toggleAuthMode = () => setIsLogin(!isLogin);

  return (
    <div className="auth-wrapper">
      <div className="auth-container">
        <div className="auth-header">
          <h2>{isLogin ? 'Welcome Back' : 'Create an Account'}</h2>
          <p>
            {isLogin 
              ? 'Enter your details to access your account' 
              : 'Join Anfield Real Estate today'}
          </p>
        </div>

        <div className="auth-toggle">
          <div 
            className="toggle-bg" 
            style={{ transform: `translateX(${userType === 'tenant' ? '0' : '100%'})` }}
          />
          <button 
            className={`toggle-btn ${userType === 'tenant' ? 'active' : ''}`}
            onClick={() => setUserType('tenant')}
          >
            Tenant
          </button>
          <button 
            className={`toggle-btn ${userType === 'landlord' ? 'active' : ''}`}
            onClick={() => setUserType('landlord')}
          >
            Landlord
          </button>
        </div>

        <form className="auth-form" onSubmit={(e) => e.preventDefault()}>
          {!isLogin && (
            <div className="form-group">
              <label htmlFor="name">Full Name</label>
              <input type="text" id="name" placeholder="JOSEPH NJILO" required />
            </div>
          )}

          <div className="form-group">
            <label htmlFor="email">Email Address</label>
            <input type="email" id="email" placeholder="anfield@example.com" required />
          </div>

          <div className="form-group">
            <div className="password-header">
              <label htmlFor="password">Password</label>
              {isLogin && <a href="#" className="forgot-link">Forgot?</a>}
            </div>
            <input type="password" id="password" placeholder="••••••••" required />
          </div>

          <button className="btn btn-primary btn-block auth-submit">
            {isLogin ? 'Sign In' : 'Sign Up'} as {userType === 'tenant' ? 'Tenant' : 'Landlord'}
          </button>
        </form>

        <div className="auth-footer">
          <p>
            {isLogin ? "Don't have an account? " : "Already have an account? "}
            <button className="switch-mode-btn" onClick={toggleAuthMode}>
              {isLogin ? 'Sign Up' : 'Log In'}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};

export default AuthForms;

import React, { useState } from 'react';
import NavBar from './components/NavBar';
import Hero from './components/Hero';
import PropertyFeed from './components/PropertyFeed';
import AuthForms from './components/AuthForms';
import Footer from './components/Footer';

function App() {
  // Simple state-based routing: 'home' or 'auth'
  const [currentView, setCurrentView] = useState('home');

  return (
    <div className="app-container">
      <NavBar currentView={currentView} setCurrentView={setCurrentView} />
      
      <main className="main-content">
        {currentView === 'home' ? (
          <>
            <Hero />
            <PropertyFeed />
          </>
        ) : (
          <AuthForms />
        )}
      </main>

      <Footer />
    </div>
  );
}

export default App;

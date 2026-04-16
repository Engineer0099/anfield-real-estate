import React from 'react';
import './Hero.css';

const Hero = () => {
  return (
    <section className="hero">
      <div className="hero-overlay"></div>
      <div className="container hero-content">
        <h1 className="hero-title">
          Find Your Perfect Home with <span className="hero-highlight">Anfield</span>
        </h1>
        <p className="hero-subtitle">
          The premium marketplace connecting landlords and tenants. Discover exclusive properties or list yours to thousands of verified renters today.
        </p>
        <div className="hero-actions">
          <button className="btn btn-primary btn-lg">Find a Rental</button>
          <button className="btn btn-outline btn-lg hero-btn-alt">Post a Listing</button>
        </div>
      </div>
    </section>
  );
};

export default Hero;

import React, { useState } from 'react';
import './PropertyCard.css';

const PropertyCard = ({ property }) => {
  const [isUnlocked, setIsUnlocked] = useState(false);

  const handleUnlock = () => {
    // In a real app, this would trigger a payment flow
    setIsUnlocked(true);
  };

  return (
    <div className="property-card">
      <div className="property-media">
        <img src={property.imageUrl} alt={property.title} className="property-image" />
        <div className="property-badges">
          <span className="badge badge-type">{property.type}</span>
        </div>
      </div>
      
      <div className="property-content">
        <div className="property-header">
          <h3 className="property-title">{property.title}</h3>
          <p className="property-price">
            <span className="price-value">{property.price.toLocaleString()} TZS</span>
            <span className="price-period">/ month</span>
          </p>
        </div>
        
        <p className="property-location">
          <svg className="icon-location" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
            <circle cx="12" cy="10" r="3" />
          </svg>
          {property.location}
        </p>
        
        <p className="property-description">
          {property.description}
        </p>
        
        <div className="property-contact-wrapper">
          {isUnlocked ? (
            <div className="contact-details unlocked">
              <div className="contact-info">
                <span className="contact-label">Landlord:</span>
                <span className="contact-value">{property.landlordName}</span>
              </div>
              <div className="contact-info">
                <span className="contact-label">Phone:</span>
                <a href={`tel:${property.phone}`} className="contact-value contact-link">
                  {property.phone}
                </a>
              </div>
            </div>
          ) : (
            <div className="contact-overlay">
              <div className="blurred-content">
                <div className="mock-text m-long"></div>
                <div className="mock-text m-short"></div>
              </div>
              <div className="overlay-content">
                <button className="btn btn-primary btn-unlock" onClick={handleUnlock}>
                  <svg className="icon-lock" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                    <path d="M7 11V7a5 5 0 0110 0v4" />
                  </svg>
                  Pay 15% Fee to Unlock Contact
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default PropertyCard;

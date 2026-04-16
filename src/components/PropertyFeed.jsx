import React from 'react';
import PropertyCard from './PropertyCard';
import './PropertyFeed.css';

const MOCK_PROPERTIES = [
  {
    id: 1,
    type: 'Apartment',
    title: 'Modern 2BHK in Masaki',
    price: 1500000,
    location: 'Masaki, Dar es Salaam',
    description: 'Beautiful, fully-furnished 2 bedroom apartment with ocean view, swimming pool, and 24/7 security. Perfect for expats or small families.',
    imageUrl: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
    landlordName: 'JOSEPH NJILO',
    phone: '+255 712 345 678'
  },
  {
    id: 2,
    type: 'House',
    title: 'Spacious Family Home',
    price: 2500000,
    location: 'Oysterbay, Dar es Salaam',
    description: 'A luxurious 4-bedroom standalone house with a large compound, servant quarters, and mature garden. Close to top international schools.',
    imageUrl: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
    landlordName: 'JOSEPH NJILO',
    phone: '+255 789 123 456'
  },
  {
    id: 3,
    type: 'Apartment',
    title: 'Studio near City Center',
    price: 800000,
    location: 'Upanga, Dar es Salaam',
    description: 'Cozy, modern studio apartment ideal for a young professional. Walking distance to CBD and major hospitals.',
    imageUrl: 'https://images.unsplash.com/photo-1502672260266-1c1e52db06ac?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
    landlordName: 'ALLEN LOPA',
    phone: '+255 654 321 098'
  },
  {
    id: 4,
    type: 'Land',
    title: 'Prime Commercial Plot',
    price: 5000000,
    location: 'Mikocheni, Dar es Salaam',
    description: '1000 sqm plot suitable for commercial development or residential flats. Prime location near main road.',
    imageUrl: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
    landlordName: 'STANLEY MDENDEMI',
    phone: '+255 733 445 566'
  }
];

const PropertyFeed = () => {
  return (
    <section className="property-feed section-padding">
      <div className="container">
        <div className="feed-header">
          <h2 className="section-title">Latest Listings</h2>
          <div className="feed-filters">
            <button className="filter-btn active">All</button>
            <button className="filter-btn">Houses</button>
            <button className="filter-btn">Apartments</button>
            <button className="filter-btn">Land</button>
          </div>
        </div>
        
        <div className="feed-grid">
          {MOCK_PROPERTIES.map(property => (
            <PropertyCard key={property.id} property={property} />
          ))}
        </div>
        
        <div className="feed-footer">
          <button className="btn btn-outline btn-lg">Load More Properties</button>
        </div>
      </div>
    </section>
  );
};

export default PropertyFeed;

import React from 'react';
import './Solution.css';

import impactImage1 from '../../images/image5.jpg'; 
import impactImage2 from '../../images/image6.jpg'; 

const Impact = () => {
  return (
    <section className="impact-section">
      <div className="impact-container">

        <div className="impact-header">
          <h2 className="impact-title">Impact for Algeria</h2>
          <p className="impact-subtitle">
            Our system automatically identifies optimization opportunities. For example: Dam X could receive 80% more water if connected to River C.
             The platform analyzes flow patterns, predicts shortages, and recommends the best possible connections.
          </p>
        </div>

        <div className="impact-content">

          <div className="impact-image-left">
            <div className="image-container">
              <img 
                src={impactImage1} 
                alt="Water infrastructure modernization in Algeria" 
                className="impact-image"
              />
              <div className="image-overlay">
                <h3 className="image-title">Modern Infrastructure</h3>
                <p className="image-description">
                  Upgrading water systems across 48 provinces with smart technology
                </p>
              </div>
            </div>
          </div>

          <div className="impact-image-right">
            <div className="image-container">
              <img 
                src={impactImage2} 
                alt="Agricultural development through water management" 
                className="impact-image"
              />
              <div className="image-overlay">
                <h3 className="image-title">Sustainable Agriculture</h3>
                <p className="image-description">
                  Supporting 2M+ farmers with efficient irrigation and water distribution
                </p>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};

export default Impact;
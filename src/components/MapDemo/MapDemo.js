import React from 'react';
import './MapDemo.css';

const MapDemo = () => {
  return (
    <section className="map-demo-section">
      <div className="map-demo-container">

        <div className="map-header">
          <h2 className="map-title">Interactive Map of Water in Algeria</h2>
        </div>

        <div className="map-container">
          <div className="map-frame">
            <iframe
              src="https://power.larc.nasa.gov/data-access-viewer/"
              title="NASA POWER Data Viewer - Algeria Water Resources"
              className="embedded-map"
              allowFullScreen
            />

            <div className="map-overlay">
                      <div className="map-legend">
          <div className="legend-title">Map Legend</div>
          <div className="legend-items">
            <div className="legend-item">
              <div className="legend-color river-color"></div>
              <span>Rivers & Wadis</span>
            </div>
            <div className="legend-item">
              <div className="legend-color dam-color"></div>
              <span>Active Dams</span>
            </div>
            <div className="legend-item">
              <div className="legend-color reservoir-color"></div>
              <span>Reservoirs</span>
            </div>
            <div className="legend-item">
              <div className="legend-color agriculture-color"></div>
              <span>Agricultural Zones</span>
            </div>
          </div>
        </div>
            </div>
          </div>
        </div>

<div className="two-columns-section">

  <div className="column-left">
    <div className="importance-section">
      <h3 className="importance-title">Why It Matters for Algeria</h3>
      <div className="importance-content">
        <p>
          This platform helps government agencies modernize water infrastructure, 
          improve farming sustainability, and manage dams and river networks intelligently.
        </p>
        <p>
          With climate change affecting rainfall patterns, smart water management 
          is crucial for Algeria's agricultural future and water security.
        </p>
      </div>
      <div className="importance-points">
        <div className="point">
          <div className="point-icon">🏗️</div>
          <span>Modern Infrastructure</span>
        </div>
        <div className="point">
          <div className="point-icon">🌾</div>
          <span>Sustainable Agriculture</span>
        </div>
        <div className="point">
          <div className="point-icon">💧</div>
          <span>Water Security</span>
        </div>
      </div>
    </div>
  </div>

  <div className="column-right">
    <div className="demo-request">
      <h3 className="demo-title">Request a Live Demo</h3>
      <p className="demo-text">
        See how our platform can transform water management in your region.
      </p>
      
      <form className="demo-form">
        <div className="form-group">
          <input
            type="text"
            placeholder="Your Name"
            className="form-input"
          />
        </div>
        
        <div className="form-group">
          <input
            type="email"
            placeholder="Your Email Address"
            className="form-input"
          />
        </div>
        
        <div className="form-group">
          <select className="form-select">
            <option value="">Select Organization Type</option>
            <option value="government">Government Agency</option>
            <option value="agriculture">Agricultural Cooperative</option>
            <option value="research">Research Institution</option>
            <option value="other">Other</option>
          </select>
        </div>
        
        <div className="form-group">
          <button type="submit" className="submit-btn">
            Request Demo
          </button>
        </div>
        
        <p className="form-note">
          Get a personalized walkthrough of all features. We respond within 24 hours.
        </p>
      </form>
    </div>
  </div>

</div>

      </div>
    </section>
  );
};

export default MapDemo;
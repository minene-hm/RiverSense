import React from 'react';
import './Hero.css';
import image1 from '../../images/image1.jpg';
import image2 from '../../images/image2.jpg';
import image3 from '../../images/image3.jpg';
import image4 from '../../images/image4.jpg';

const Hero = () => {
  return (
    <section className="hero-section">
      <div className="hero-container">

        <div className="hero-left">
          <div className="hero-label">
            <span className="accent-line"></span>
            <span className="label-text">LET'S MAKE IT HAPPEN</span>
          </div>

          <h1 className="hero-title">
            <span className="title-line dark">Smart Water Logistics</span>
            <span className="title-line dark">for a </span>
            <span className="title-line accent">Blue Algeria</span>
          </h1>

          <p className="hero-description">
            A smart platform to map rivers, connect dams, and improve 
            water management across Algeria's 48 provinces. Transform 
            water distribution with data-driven insights.
          </p>

          <div className="hero-buttons">
            <button className="btn-primary">
              Explore Platform
            </button>
            <button className="btn-secondary">
              <span className="btn-icon">▶</span>
              Watch Demo
            </button>
          </div>

        </div>

        <div className="hero-right">
          <div className="image-grid">

            <div className="grid-row">
              <div className="image-card">
                <img src={image1} alt="Water map visualization" className="grid-image" />
                <div className="image-overlay">
                  <span className="overlay-text">River Network</span>
                </div>
              </div>
              <div className="image-card">
                <img src={image2} alt="Dam infrastructure" className="grid-image" />
                <div className="image-overlay">
                  <span className="overlay-text">Active Dams</span>
                </div>
              </div>
            </div>

            <div className="grid-row">
              <div className="image-card">
                <img src={image3} alt="Water distribution system" className="grid-image" />
                <div className="image-overlay">
                  <span className="overlay-text">Distribution</span>
                </div>
              </div>
              <div className="image-card">
                <img src={image4} alt="Agricultural irrigation" className="grid-image" />
                <div className="image-overlay">
                  <span className="overlay-text">Agriculture</span>
                </div>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};

export default Hero;
import React from 'react';
import './Problem.css';
import { FaWater, FaMapMarkedAlt, FaTint } from 'react-icons/fa';
const Problem = () => {
  return (
    <section className="problem-section">
      <div className="problem-container">
        <div className="problem-header">
          <h2 className="problem-title">The Water Challenge in Algeria</h2>
          <p className="problem-subtitle">
            Understanding the critical issues in our water management system
          </p>
        </div>

        <div className="problem-content">
          <div className="problem-map">
            <div className="map-visual">

              <div className="river-line">
                <div className="river-segment"></div>
                <div className="river-segment"></div>
                <div className="river-segment"></div>
              </div>

              <div className="map-icon icon-drop">
                <FaTint className="icon" />
                <div className="icon-label">Water Sources</div>
              </div>
              
              <div className="map-icon icon-river">
                <FaWater className="icon" />
                <div className="icon-label">Rivers</div>
              </div>
              
              <div className="map-icon icon-dam">
                <FaMapMarkedAlt className="icon" />
                <div className="icon-label">Dams</div>
              </div>

              <div className="problem-point point-1"></div>
              <div className="problem-point point-2"></div>
              <div className="problem-point point-3"></div>
            </div>
          </div>

          <div className="problem-list">
            <div className="problem-item">
              <div className="problem-icon">
                <FaWater />
              </div>
              <div className="problem-text">
                <h3>Rivers are not centralized in a single reservoir</h3>
                <p>
                  Multiple water sources scattered across regions without 
                  proper collection infrastructure, leading to inefficient 
                  distribution and management.
                </p>
              </div>
            </div>

            <div className="problem-item">
              <div className="problem-icon">
                <FaMapMarkedAlt />
              </div>
              <div className="problem-text">
                <h3>Dams are poorly connected</h3>
                <p>
                  Lack of integrated network between existing dams prevents 
                  optimal water transfer and sharing between regions.
                </p>
              </div>
            </div>

            <div className="problem-item">
              <div className="problem-icon">
                <FaTint />
              </div>
              <div className="problem-text">
                <h3>A lot of water is lost before it reaches agriculture</h3>
                <p>
                  Significant water loss due to evaporation, leaks in 
                  distribution systems, and inefficient irrigation methods.
                </p>
              </div>
            </div>
          </div>
        </div>

       
      </div>
    </section>
  );
};

export default Problem;
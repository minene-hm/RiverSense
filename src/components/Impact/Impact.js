import React from 'react';
import './Impact.css';
import { FaCity, FaWater, FaUserFriends, FaChartLine } from 'react-icons/fa';

const Impact = () => {
  return (
    <section className="impact-section">
      <div className="impact-container">

        <div className="impact-header">
          <h2 className="impact-title">Impact for Algeria</h2>
          <p className="impact-subtitle">
            Concrete results measured at the national scale
          </p>
        </div>

        <div className="metrics-grid">

          <div className="metric-item">
            <div className="metric-icon-wrapper">
              <FaCity className="metric-icon" />
            </div>
            <div className="metric-content">
              <div className="metric-number">48</div>
              <div className="metric-label">Impacted Provinces</div>
            </div>
          </div>

          <div className="metric-item">
            <div className="metric-icon-wrapper">
              <FaWater className="metric-icon" />
            </div>
            <div className="metric-content">
              <div className="metric-number">80+</div>
              <div className="metric-label">Optimized Dams</div>
            </div>
          </div>

          <div className="metric-item">
            <div className="metric-icon-wrapper">
              <FaUserFriends className="metric-icon" />
            </div>
            <div className="metric-content">
              <div className="metric-number">2M+</div>
              <div className="metric-label">Beneficiary Farmers</div>
            </div>
          </div>

          <div className="metric-item">
            <div className="metric-icon-wrapper">
              <FaChartLine className="metric-icon" />
            </div>
            <div className="metric-content">
              <div className="metric-number">30%</div>
              <div className="metric-label">Reduced Water Loss</div>
            </div>
          </div>

        </div>

        <div className="impact-description">
          <p>
            Our platform directly contributes to Algeria's water security, 
            supporting the country's agricultural and economic development.
          </p>
        </div>

      </div>
    </section>
  );
};

export default Impact;
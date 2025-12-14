import React from 'react';
import './Contact.css';
import { FaEnvelope, FaPhone, FaMapMarkerAlt, FaLinkedin, FaTwitter } from 'react-icons/fa';

const Contact = () => {
  return (
    <section className="contact-section">
      <div className="contact-container">

        <div className="contact-header">
          <h2 className="contact-title">Contacte Us</h2>
          <p className="contact-subtitle">
            Prêt à transformer la gestion de l'eau en Algérie ? Parlons-en.
          </p>
        </div>

        <div className="contact-content">

          <div className="contact-info">

            <div className="contact-logo">
              
              <div className="logo-text">
                <span className="logo-main">RiverSense</span>
                <span className="logo-sub">Algérie</span>
              </div>
            </div>

            <div className="contact-details">
              <div className="contact-item">
                <FaEnvelope className="contact-icon" />
                <div className="contact-text">
                  <span className="contact-label">Email</span>
                  <span className="contact-value">contact@RiverSense.dz</span>
                </div>
              </div>

              <div className="contact-item">
                <FaPhone className="contact-icon" />
                <div className="contact-text">
                  <span className="contact-label">Phone</span>
                  <span className="contact-value">+213 22 16 66 23</span>
                </div>
              </div>

              <div className="contact-item">
                <FaMapMarkerAlt className="contact-icon" />
                <div className="contact-text">
                  <span className="contact-label">Adresse</span>
                  <span className="contact-value">Algiers, Algeria</span>
                </div>
              </div>
            </div>

            <div className="social-media">
              <h4 className="social-title"> Follow Us</h4>
              <div className="social-icons">
                <a href="#" className="social-icon">
                  <FaLinkedin />
                </a>
                <a href="#" className="social-icon">
                  <FaTwitter />
                </a>
                <a href="#" className="social-icon">
                  <FaEnvelope />
                </a>
              </div>
            </div>

          </div>

          <div className="contact-form">
            <h3 className="form-title">Send Us A Message</h3>
            
            <form className="form">
              <div className="form-group">
                <input
                  type="text"
                  placeholder="Your Name"
                  className="form-input"
                  required
                />
              </div>

              <div className="form-group">
                <input
                  type="email"
                  placeholder="Your email"
                  className="form-input"
                  required
                />
              </div>

              <div className="form-group">
                <select className="form-select">
                  <option value="">Concept</option>
                  <option value="demo">Demande de démonstration</option>
                  <option value="partnership">Partenariat</option>
                  <option value="support">Support technique</option>
                  <option value="other">Autre</option>
                </select>
              </div>

              <div className="form-group">
                <textarea
                  placeholder="Votre message"
                  className="form-textarea"
                  rows="4"
                  required
                ></textarea>
              </div>

              <div className="form-group">
                <button type="submit" className="submit-btn">
                 Your Message
                </button>
              </div>

              <p className="form-note">
                We Will Answer In Max 24 hours .
              </p>
            </form>
          </div>

        </div>

        <div className="contact-footer">
          <p className="footer-text">
            © 2024 WaterLogistics Algérie. Tous droits réservés.
          </p>
          <div className="footer-links">
            <a href="#" className="footer-link">Politique de confidentialité</a>
            <a href="#" className="footer-link">Conditions d'utilisation</a>
            <a href="#" className="footer-link">Mentions légales</a>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Contact;
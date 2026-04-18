import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="footer" id="contact">
      <div className="footer-container">
        <div className="footer-grid">
          <div className="footer-section">
            <h3 className="footer-title">RHU Connect HUB</h3>
            <p className="footer-text">
              Your trusted Rural Health Unit digital platform. Making healthcare accessible and convenient for everyone in our community.
            </p>
          </div>

          <div className="footer-section">
            <h4 className="footer-subtitle">Quick Links</h4>
            <ul className="footer-links">
              <li><Link to="/">Home</Link></li>
              <li><a href="/#services">Services</a></li>
              <li><Link to="/login">Book Appointment</Link></li>
              <li><a href="#contact">Contact Us</a></li>
            </ul>
          </div>

          <div className="footer-section">
            <h4 className="footer-subtitle">Contact Information</h4>
            <ul className="footer-contact">
              <li>
                <span className="contact-icon">📍</span>
                <span>Rural Health Unit, Municipal Hall Compound</span>
              </li>
              <li>
                <span className="contact-icon">📞</span>
                <span>(048) 123-4567</span>
              </li>
              <li>
                <span className="contact-icon">✉️</span>
                <span>rhu.connect@health.gov.ph</span>
              </li>
              <li>
                <span className="contact-icon">🕐</span>
                <span>Mon - Fri: 8:00 AM - 5:00 PM</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} RHU Connect HUB. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

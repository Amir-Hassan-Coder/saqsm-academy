import { Link } from 'react-router-dom'
import './Footer.css'

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">

        {/* Brand */}
        <div className="footer-brand">
          <div className="footer-logo">
            <span className="footer-logo-icon">⚛</span>
            <div>
              <span className="footer-logo-main">SAQSM</span>
              <span className="footer-logo-sub">Academy</span>
            </div>
          </div>
          <p className="footer-tagline">
            Advancing computational materials science through DFT, MD simulations, and cutting-edge research training.
          </p>
          <div className="footer-socials">
            <a href="https://wa.me/923700186755" target="_blank" rel="noreferrer" className="social-btn whatsapp">
              💬 WhatsApp
            </a>
            <a href="mailto:zeeshankhattak4u@gmail.com" className="social-btn email">
              ✉️ Email
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div className="footer-col">
          <h4>Quick Links</h4>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/about">About</Link></li>
            <li><Link to="/academics">Academics</Link></li>
            <li><Link to="/learning-hub">Learning Hub</Link></li>
          </ul>
        </div>

        {/* More Links */}
        <div className="footer-col">
          <h4>Explore</h4>
          <ul>
            <li><Link to="/research">Research</Link></li>
            <li><Link to="/our-team">Our Team</Link></li>
            <li><Link to="/news">News</Link></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>
        </div>

        {/* Contact */}
        <div className="footer-col">
          <h4>Contact Us</h4>
          <ul className="footer-contact">
            <li>📧 zeeshankhattak4u@gmail.com</li>
            <li>📱 +92 370 0186755</li>
            <li>🏛 KUST, Pakistan</li>
          </ul>
        </div>

      </div>

      {/* Bottom Bar */}
      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} SAQSM Academy. All rights reserved.</p>
        <p>Built with ⚛ React | Powered by Computational Science</p>
      </div>
    </footer>
  )
}

export default Footer
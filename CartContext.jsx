import React from 'react';
import { Link } from 'react-router-dom';
import { Globe, Share2, Mail, MapPin, Phone, Heart } from 'lucide-react';
import styles from './Footer.module.css';

const Footer = () => {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.grid}`}>
        <div className={styles.brand}>
          <h2 className={styles.logo}>Med<span>Care</span></h2>
          <p className={styles.tagline}>
            Advanced Healthcare, Compassionate Experts, Your Wellness Partner. We are committed to providing the highest quality medical care.
          </p>
          <div className={styles.socials}>
            <a href="#" className={styles.socialIcon}><Globe size={20} /></a>
            <a href="#" className={styles.socialIcon}><Share2 size={20} /></a>
            <a href="#" className={styles.socialIcon}><Mail size={20} /></a>
          </div>
        </div>

        <div className={styles.links}>
          <h3>Quick Links</h3>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/services">Medical Services</Link></li>
            <li><Link to="/about">Our Mission</Link></li>
            <li><Link to="/contact">Contact Support</Link></li>
          </ul>
        </div>

        <div className={styles.contact}>
          <h3>Emergency Contact</h3>
          <ul>
            <li><MapPin size={18} /> 123 Health Ave, Medical City</li>
            <li><Phone size={18} /> (24/7) +1 (800) MED-HELP</li>
            <li><Mail size={18} /> emergency@medcare.com</li>
          </ul>
        </div>

        <div className={styles.hours}>
          <h3>Service Hours</h3>
          <ul>
            <li><span>Emergency:</span> 24 Hours / 7 Days</li>
            <li><span>Consultation:</span> 8:00 AM - 8:00 PM</li>
            <li><span>Laboratory:</span> 24 Hours / 7 Days</li>
          </ul>
        </div>
      </div>
      <div className={styles.bottom}>
        <div className="container">
          <p>&copy; {new Date().getFullYear()} MedCare. Built with <Heart size={14} fill="currentColor" /> for your health.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

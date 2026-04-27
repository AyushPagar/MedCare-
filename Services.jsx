import React, { useState } from 'react';
import { MapPin, Phone, Mail, Send, Clock, ShieldCheck } from 'lucide-react';
import styles from './Contact.module.css';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [status, setStatus] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('Sending...');
    try {
      const response = await fetch('http://localhost:5000/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });
      
      if (response.ok) {
        setStatus('Message sent successfully! Our team will contact you shortly.');
        setFormData({ name: '', email: '', message: '' });
      } else {
        setStatus('Failed to send message.');
      }
    } catch (error) {
      console.error(error);
      setStatus('An error occurred.');
    }
  };

  return (
    <div className={styles.contactPage}>
      <div className="container">
        <div className="section-title">
          <span className="badge">Contact Us</span>
          <h2>Health Support & Inquiries</h2>
          <p>Have questions about our services or need to reach a specialist? We're here for you.</p>
        </div>

        <div className={styles.contactContainer}>
          <div className={styles.contactInfo}>
            <h3>Direct Contact</h3>
            <p className={styles.subtitle}>Our medical support team is available around the clock for urgent matters.</p>
            
            <div className={styles.infoList}>
              <div className={styles.infoItem}>
                <div className={styles.iconWrapper}><Phone size={20} /></div>
                <div>
                  <h4>Emergency Hotline</h4>
                  <p>+1 (800) MED-HELP</p>
                </div>
              </div>
              <div className={styles.infoItem}>
                <div className={styles.iconWrapper}><Mail size={20} /></div>
                <div>
                  <h4>Email Support</h4>
                  <p>support@medcare.com</p>
                </div>
              </div>
              <div className={styles.infoItem}>
                <div className={styles.iconWrapper}><MapPin size={20} /></div>
                <div>
                  <h4>Medical Plaza</h4>
                  <p>123 Health Ave, Medical City, MC 56789</p>
                </div>
              </div>
            </div>
            
            <div className={styles.extraInfo}>
              <div className={styles.badgeItem}>
                <Clock size={16} /> <span>24/7 Emergency Care</span>
              </div>
              <div className={styles.badgeItem}>
                <ShieldCheck size={16} /> <span>HIPAA Compliant</span>
              </div>
            </div>
          </div>

          <div className={styles.formContainer}>
            <form onSubmit={handleSubmit} className={styles.form}>
              <div className={styles.formGroup}>
                <label htmlFor="name">Patient / Guardian Name</label>
                <input 
                  type="text" 
                  id="name" 
                  name="name" 
                  value={formData.name} 
                  onChange={handleChange} 
                  required 
                  placeholder="Enter your name"
                />
              </div>
              
              <div className={styles.formGroup}>
                <label htmlFor="email">Contact Email</label>
                <input 
                  type="email" 
                  id="email" 
                  name="email" 
                  value={formData.email} 
                  onChange={handleChange} 
                  required 
                  placeholder="email@example.com"
                />
              </div>
              
              <div className={styles.formGroup}>
                <label htmlFor="message">How can we help?</label>
                <textarea 
                  id="message" 
                  name="message" 
                  rows="5" 
                  value={formData.message} 
                  onChange={handleChange} 
                  required
                  placeholder="Describe your inquiry or symptoms..."
                ></textarea>
              </div>

              <button type="submit" className={`btn btn-primary ${styles.submitBtn}`}>
                Submit Inquiry <Send size={18} />
              </button>
              
              {status && (
                <p className={`${styles.statusMessage} ${status.includes('successfully') ? styles.success : styles.error}`}>
                  {status}
                </p>
              )}
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;

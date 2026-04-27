import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { Calendar, User, Phone, MapPin, CreditCard, CheckCircle, ArrowLeft } from 'lucide-react';
import { useNavigate, Link } from 'react-router-dom';
import styles from './Booking.module.css';

const Booking = () => {
  const { cartItems, cartTotal, clearCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [booked, setBooked] = useState(false);
  const [formData, setFormData] = useState({
    patientName: user?.name || '',
    phone: '',
    address: '',
    date: '',
    time: '',
    paymentMethod: 'credit_card'
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch('http://localhost:5000/api/appointments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          customerName: formData.patientName,
          items: cartItems,
          totalPrice: cartTotal,
          appointmentDate: `${formData.date} at ${formData.time}`,
          contact: formData.phone
        })
      });

      if (response.ok) {
        setBooked(true);
        clearCart();
      }
    } catch (error) {
      console.error('Booking error:', error);
    }
  };

  if (booked) {
    return (
      <div className={styles.successContainer}>
        <div className={styles.successCard}>
          <div className={styles.successIcon}>
            <CheckCircle size={80} color="#10B981" />
          </div>
          <h1>Appointment Confirmed!</h1>
          <p>Thank you for choosing MedCare. Your appointment has been scheduled successfully.</p>
          <div className={styles.bookingDetails}>
            <p><strong>Patient:</strong> {formData.patientName}</p>
            <p><strong>Scheduled for:</strong> {formData.date} at {formData.time}</p>
          </div>
          <Link to="/dashboard" className="btn btn-primary">Go to Dashboard</Link>
        </div>
      </div>
    );
  }

  if (cartItems.length === 0) {
    return (
      <div className={styles.emptyBooking}>
        <h2>No Services Selected</h2>
        <p>Please select medical services before proceeding to booking.</p>
        <Link to="/services" className="btn btn-primary">View Services</Link>
      </div>
    );
  }

  return (
    <div className={styles.bookingPage}>
      <div className="container">
        <button onClick={() => navigate(-1)} className={styles.backBtn}>
          <ArrowLeft size={20} /> Back
        </button>
        
        <div className={styles.layout}>
          <div className={styles.formSection}>
            <div className={styles.sectionHeader}>
              <Calendar size={24} color="#0EA5E9" />
              <h2>Patient & Schedule Information</h2>
            </div>
            
            <form onSubmit={handleSubmit} className={styles.form}>
              <div className={styles.formGroup}>
                <label><User size={18} /> Full Name</label>
                <input 
                  type="text" 
                  name="patientName" 
                  value={formData.patientName} 
                  onChange={handleChange} 
                  required 
                  placeholder="Enter full name"
                />
              </div>
              
              <div className={styles.row}>
                <div className={styles.formGroup}>
                  <label><Phone size={18} /> Phone Number</label>
                  <input 
                    type="tel" 
                    name="phone" 
                    value={formData.phone} 
                    onChange={handleChange} 
                    required 
                    placeholder="+1 (555) 000-0000"
                  />
                </div>
                <div className={styles.formGroup}>
                  <label><Calendar size={18} /> Preferred Date</label>
                  <input 
                    type="date" 
                    name="date" 
                    value={formData.date} 
                    onChange={handleChange} 
                    required 
                  />
                </div>
              </div>

              <div className={styles.formGroup}>
                <label><MapPin size={18} /> Address (Optional for Home Visit)</label>
                <textarea 
                  name="address" 
                  value={formData.address} 
                  onChange={handleChange} 
                  placeholder="Enter your address"
                />
              </div>

              <div className={styles.paymentSection}>
                <h3><CreditCard size={20} /> Payment Method</h3>
                <div className={styles.paymentOptions}>
                  <label className={formData.paymentMethod === 'credit_card' ? styles.active : ''}>
                    <input 
                      type="radio" 
                      name="paymentMethod" 
                      value="credit_card" 
                      checked={formData.paymentMethod === 'credit_card'}
                      onChange={handleChange}
                    />
                    Credit/Debit Card
                  </label>
                  <label className={formData.paymentMethod === 'insurance' ? styles.active : ''}>
                    <input 
                      type="radio" 
                      name="paymentMethod" 
                      value="insurance" 
                      checked={formData.paymentMethod === 'insurance'}
                      onChange={handleChange}
                    />
                    Health Insurance
                  </label>
                </div>
              </div>

              <button type="submit" className="btn btn-primary btn-block">
                Confirm Appointment & Pay
              </button>
            </form>
          </div>

          <div className={styles.summarySection}>
            <div className={styles.summaryCard}>
              <h3>Consultation Summary</h3>
              <div className={styles.itemsList}>
                {cartItems.map(item => (
                  <div key={item._id} className={styles.summaryItem}>
                    <span>{item.name} x {item.quantity}</span>
                    <span>₹{item.price * item.quantity}</span>
                  </div>
                ))}
              </div>
              <div className={styles.divider}></div>
              <div className={styles.summaryTotal}>
                <span>Total Amount</span>
                <span>₹{cartTotal}</span>
              </div>
              <p className={styles.note}>
                * Prices include basic consultation and registration fees.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Booking;
